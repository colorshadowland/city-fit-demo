import { cityFitElementOrder, priorityElements } from '@/data/elements'
import type {
  CityMatchResult,
  HiddenRisk,
  HiddenRiskUserState,
  ScenarioWarning,
} from '@/types/matching'
import type { CityFitElement } from '@/types/questionnaire'
import { getElementCopy, getJobCopy } from '@/i18n/domain'
import type { Translator } from '@/i18n/translations'

type RiskCandidate = {
  risk: HiddenRisk
  group: number
  order: number
}

function getElementOrder(element: CityFitElement) {
  return cityFitElementOrder.indexOf(element)
}

function getElementLabel(element: CityFitElement) {
  return (
    priorityElements.find((definition) => definition.id === element)
      ?.displayName ?? element
  )
}

function createQuestionFourRisk(
  result: CityMatchResult,
  userState: HiddenRiskUserState,
): HiddenRisk {
  const scenario = result.bestScenario
  const { riskElement, riskTreatment } = userState

  if (riskElement === 'housing') {
    const exceedsLimit =
      scenario.rentBurdenPercent > userState.maxRentBurdenPercent

    return {
      id: 'housing-threshold',
      element: 'housing',
      title: exceedsLimit
        ? 'Rent is above your preferred limit'
        : 'Housing budget margin',
      description: exceedsLimit
        ? `${riskTreatment === 'warn' ? 'WARN keeps this scenario available for comparison. ' : ''}Rent uses ${scenario.rentBurdenPercent}% of estimated monthly take-home pay, above your ${userState.maxRentBurdenPercent}% limit.`
        : `Rent uses ${scenario.rentBurdenPercent}% of estimated monthly take-home pay and remains within your ${userState.maxRentBurdenPercent}% limit. A higher-priced home would reduce that margin.`,
      severity: exceedsLimit ? 'high' : 'low',
      reasonType: 'question4_risk',
      treatmentLabel:
        exceedsLimit && riskTreatment === 'warn'
          ? 'Priority warning'
          : exceedsLimit
            ? 'Outside your preferred limit'
            : 'Within limit',
      value: `${scenario.rentBurdenPercent}% rent burden`,
      preferredLimit: `${userState.maxRentBurdenPercent}% maximum`,
    }
  }

  if (riskElement === 'mobility') {
    const commuteMinutes = scenario.livingScenario.commuteMinutes
    const exceedsLimit = commuteMinutes > userState.maxCommuteMinutes

    return {
      id: 'mobility-threshold',
      element: 'mobility',
      title: exceedsLimit
        ? 'Commute is above your preferred limit'
        : 'Commute-time margin',
      description: exceedsLimit
        ? `${riskTreatment === 'warn' ? 'WARN keeps this scenario available for comparison. ' : ''}The modeled commute is ${commuteMinutes} minutes each way, above your ${userState.maxCommuteMinutes}-minute limit.`
        : `The modeled commute is ${commuteMinutes} minutes each way and remains within your ${userState.maxCommuteMinutes}-minute limit.`,
      severity: exceedsLimit ? 'high' : 'low',
      reasonType: 'question4_risk',
      treatmentLabel:
        exceedsLimit && riskTreatment === 'warn'
          ? 'Priority warning'
          : exceedsLimit
            ? 'Outside your preferred limit'
            : 'Within limit',
      value: `${commuteMinutes} minutes one way`,
      preferredLimit: `${userState.maxCommuteMinutes} minutes maximum`,
    }
  }

  if (riskElement === 'socialFit') {
    const concern = scenario.livingScenario.socialSafetyRisk
    const hasHighConcern = concern === 'high'

    return {
      id: 'social-fit-threshold',
      element: 'socialFit',
      title: hasHighConcern
        ? 'Higher social-fit or safety concern'
        : 'Social-fit adjustment',
      description: hasHighConcern
        ? `${riskTreatment === 'warn' ? 'WARN keeps this scenario available for comparison. ' : ''}The stored demo concern level is high, with a Social Fit score of ${scenario.scenarioElementScores.socialFit}/100.`
        : `The stored demo concern level is ${concern}, with a Social Fit score of ${scenario.scenarioElementScores.socialFit}/100. Newcomer comfort can still vary by neighborhood and routine.`,
      severity: hasHighConcern ? 'high' : 'low',
      reasonType: 'question4_risk',
      treatmentLabel:
        hasHighConcern && riskTreatment === 'warn'
          ? 'Priority warning'
          : hasHighConcern
            ? 'Trade-off'
            : 'Within limit',
      value: `${concern} stored concern`,
    }
  }

  const score = scenario.scenarioElementScores[riskElement]

  return {
    id: `${riskElement}-threshold`,
    element: riskElement,
    title: `${getElementLabel(riskElement)} needs review`,
    description: `This scenario scores ${score}/100 for ${getElementLabel(riskElement)}.`,
    severity: score < 70 ? 'high' : score < 85 ? 'medium' : 'low',
    reasonType: 'question4_risk',
    treatmentLabel: 'Trade-off',
    value: `${score}/100`,
  }
}

function createExplicitRisk(
  result: CityMatchResult,
  userState: HiddenRiskUserState,
  warning: ScenarioWarning,
): HiddenRisk {
  const scenario = result.bestScenario
  const element = warning.element ?? 'mobility'
  const isViolation = warning.severity === 'violation'
  const treatmentLabel =
    warning.source === 'risk_treatment'
      ? 'Priority warning'
      : isViolation
        ? 'Outside your preferred limit'
        : 'Trade-off'

  if (warning.code === 'rent_limit') {
    return {
      id: 'housing-threshold',
      element: 'housing',
      title: 'Rent is above your preferred limit',
      description: `Rent uses ${scenario.rentBurdenPercent}% of estimated monthly take-home pay, exceeding your ${userState.maxRentBurdenPercent}% limit.`,
      severity: isViolation ? 'high' : 'medium',
      reasonType: 'constraint',
      treatmentLabel,
      value: `${scenario.rentBurdenPercent}% rent burden`,
      preferredLimit: `${userState.maxRentBurdenPercent}% maximum`,
    }
  }

  if (warning.code === 'commute_limit') {
    return {
      id: 'mobility-threshold',
      element: 'mobility',
      title: 'Commute is above your preferred limit',
      description: `The modeled commute is ${scenario.livingScenario.commuteMinutes} minutes each way, exceeding your ${userState.maxCommuteMinutes}-minute limit.`,
      severity: isViolation ? 'high' : 'medium',
      reasonType: 'constraint',
      treatmentLabel,
      value: `${scenario.livingScenario.commuteMinutes} minutes one way`,
      preferredLimit: `${userState.maxCommuteMinutes} minutes maximum`,
    }
  }

  if (warning.code === 'transportation_dependence') {
    const preferenceMessage =
      userState.travelPreference === 'public_transport_preferred'
        ? 'This conflicts with your preference for public-transport-based daily travel.'
        : 'This may require more car use than your selected preference.'

    return {
      id: 'transportation-dependence',
      element: 'mobility',
      title: 'Everyday travel may require a car',
      description: `Transportation dependence is ${scenario.livingScenario.transportationDependence}. ${preferenceMessage}`,
      severity: isViolation ? 'high' : 'medium',
      reasonType: 'constraint',
      treatmentLabel,
      value: `${scenario.livingScenario.transportationDependence} car dependence`,
    }
  }

  return {
    id: 'social-fit-threshold',
    element,
    title: 'Higher social-fit or safety concern',
    description: `The stored demo concern level is ${scenario.livingScenario.socialSafetyRisk}, with a Social Fit score of ${scenario.scenarioElementScores.socialFit}/100.`,
    severity: isViolation ? 'high' : 'medium',
    reasonType: 'constraint',
    treatmentLabel,
    value: `${scenario.livingScenario.socialSafetyRisk} stored concern`,
  }
}

function createPriorityRisk(
  result: CityMatchResult,
  element: CityFitElement,
): HiddenRisk {
  const scenario = result.bestScenario
  const score = scenario.scenarioElementScores[element]
  const label = getElementLabel(element)
  const detailByElement: Record<CityFitElement, string> = {
    housing: `Housing scores ${score}/100 after applying the modeled ${scenario.rentBurdenPercent}% rent burden.`,
    mobility: `Mobility scores ${score}/100 with a ${scenario.livingScenario.commuteMinutes}-minute one-way commute.`,
    career: `Career flexibility scores ${score}/100 around the selected ${scenario.jobContext.roleTitle} opportunity.`,
    dailyLife: `Daily Life scores ${score}/100 for modeled services and everyday convenience.`,
    socialFit: `Social Fit scores ${score}/100 with a ${scenario.livingScenario.socialSafetyRisk} stored concern level.`,
    resilience: `Family and Resilience scores ${score}/100 for modeled support and service continuity.`,
  }

  return {
    id: `priority-${element}`,
    element,
    title: `${label} has less headroom`,
    description: `${detailByElement[element]} It is one of this scenario’s weaker confirmed-priority contributions.`,
    severity: score < 70 ? 'high' : score < 85 ? 'medium' : 'low',
    reasonType: 'priority',
    treatmentLabel: score < 75 ? 'Priority warning' : 'Trade-off',
    value: `${score}/100`,
  }
}

function createNearLimitRisk(
  result: CityMatchResult,
  userState: HiddenRiskUserState,
  element: 'housing' | 'mobility',
): HiddenRisk {
  const scenario = result.bestScenario

  if (element === 'housing') {
    return {
      id: 'housing-near-limit',
      element,
      title: 'Rent is close to your preferred limit',
      description: `Rent uses ${scenario.rentBurdenPercent}% of estimated monthly take-home pay, leaving limited room below your ${userState.maxRentBurdenPercent}% threshold.`,
      severity: 'medium',
      reasonType: 'constraint',
      treatmentLabel: 'Trade-off',
      value: `${scenario.rentBurdenPercent}% rent burden`,
      preferredLimit: `${userState.maxRentBurdenPercent}% maximum`,
    }
  }

  return {
    id: 'mobility-near-limit',
    element,
    title: 'Commute is close to your preferred limit',
    description: `The ${scenario.livingScenario.commuteMinutes}-minute one-way commute leaves limited room below your ${userState.maxCommuteMinutes}-minute threshold.`,
    severity: 'medium',
    reasonType: 'constraint',
    treatmentLabel: 'Trade-off',
    value: `${scenario.livingScenario.commuteMinutes} minutes one way`,
    preferredLimit: `${userState.maxCommuteMinutes} minutes maximum`,
  }
}

function createTransportationTradeOff(
  result: CityMatchResult,
): HiddenRisk {
  const dependence =
    result.bestScenario.livingScenario.transportationDependence

  return {
    id: 'transportation-trade-off',
    element: 'mobility',
    title: 'Daily travel may involve car use',
    description: `This scenario has ${dependence} transportation dependence, so some everyday trips may be less convenient without a car.`,
    severity: dependence === 'high' ? 'high' : 'medium',
    reasonType: 'trade_off',
    treatmentLabel: 'Trade-off',
    value: `${dependence} car dependence`,
  }
}

function createSocialTradeOff(result: CityMatchResult): HiddenRisk {
  const concern = result.bestScenario.livingScenario.socialSafetyRisk

  return {
    id: 'social-fit-trade-off',
    element: 'socialFit',
    title: 'Newcomer comfort needs consideration',
    description: `The stored social-fit or safety concern is ${concern}, with a Social Fit score of ${result.bestScenario.scenarioElementScores.socialFit}/100.`,
    severity: concern === 'high' ? 'high' : 'medium',
    reasonType: 'trade_off',
    treatmentLabel: 'Trade-off',
    value: `${concern} stored concern`,
  }
}

function createOtherTradeOff(
  result: CityMatchResult,
  element: CityFitElement,
): HiddenRisk {
  const score = result.bestScenario.scenarioElementScores[element]
  const label = getElementLabel(element)

  return {
    id: `trade-off-${element}`,
    element,
    title: `${label} is a lower-scoring factor`,
    description: `This scenario scores ${score}/100 for ${label}, so it contributes less strongly than its higher-scoring factors.`,
    severity: score < 70 ? 'high' : score < 85 ? 'medium' : 'low',
    reasonType: 'trade_off',
    treatmentLabel: 'Trade-off',
    value: `${score}/100`,
  }
}

export function generateHiddenRisks(
  result: CityMatchResult,
  userState: HiddenRiskUserState,
  t?: Translator,
): HiddenRisk[] {
  const candidates: RiskCandidate[] = [
    {
      risk: createQuestionFourRisk(result, userState),
      group: 0,
      order: getElementOrder(userState.riskElement),
    },
  ]
  const explicitWarnings = [
    ...result.bestScenario.constraintViolations,
    ...result.bestScenario.warnings,
  ].sort((first, second) => {
    const severityDifference =
      Number(second.severity === 'violation') -
      Number(first.severity === 'violation')

    if (severityDifference !== 0) return severityDifference

    return (
      getElementOrder(first.element ?? 'mobility') -
        getElementOrder(second.element ?? 'mobility') ||
      first.code.localeCompare(second.code)
    )
  })

  explicitWarnings.forEach((warning, index) => {
    candidates.push({
      risk: createExplicitRisk(result, userState, warning),
      group: 1,
      order: index,
    })
  })

  const rentBurden = result.bestScenario.rentBurdenPercent
  const commuteMinutes = result.bestScenario.livingScenario.commuteMinutes

  if (
    rentBurden <= userState.maxRentBurdenPercent &&
    rentBurden >= userState.maxRentBurdenPercent - 5
  ) {
    candidates.push({
      risk: createNearLimitRisk(result, userState, 'housing'),
      group: 1,
      order: 100 + getElementOrder('housing'),
    })
  }

  if (
    commuteMinutes <= userState.maxCommuteMinutes &&
    commuteMinutes >= userState.maxCommuteMinutes - 10
  ) {
    candidates.push({
      risk: createNearLimitRisk(result, userState, 'mobility'),
      group: 1,
      order: 100 + getElementOrder('mobility'),
    })
  }

  const priorityContributions = result.bestScenario.contributions
    .filter((contribution) =>
      userState.selectedPriorities.includes(contribution.element) &&
      contribution.scenarioScore < 85,
    )
    .sort(
      (first, second) =>
        first.scenarioScore - second.scenarioScore ||
        getElementOrder(first.element) - getElementOrder(second.element),
    )

  priorityContributions.forEach((contribution, index) => {
    candidates.push({
      risk: createPriorityRisk(result, contribution.element),
      group: 2,
      order: index,
    })
  })

  const transportationDependence =
    result.bestScenario.livingScenario.transportationDependence
  const socialSafetyRisk =
    result.bestScenario.livingScenario.socialSafetyRisk

  if (transportationDependence !== 'low') {
    candidates.push({
      risk: createTransportationTradeOff(result),
      group: 3,
      order: 0,
    })
  }

  if (socialSafetyRisk !== 'low') {
    candidates.push({
      risk: createSocialTradeOff(result),
      group: 3,
      order: 1,
    })
  }

  const remainingContributions = [...result.bestScenario.contributions].sort(
    (first, second) =>
      first.scenarioScore - second.scenarioScore ||
      getElementOrder(first.element) - getElementOrder(second.element),
  )

  remainingContributions.forEach((contribution, index) => {
    candidates.push({
      risk: createOtherTradeOff(result, contribution.element),
      group: 3,
      order: 10 + index,
    })
  })

  const selectedRisks: HiddenRisk[] = []
  const seenElements = new Set<CityFitElement>()

  candidates
    .sort(
      (first, second) =>
        first.group - second.group || first.order - second.order,
    )
    .forEach(({ risk }) => {
      if (selectedRisks.length >= 3 || seenElements.has(risk.element)) return

      selectedRisks.push(risk)
      seenElements.add(risk.element)
    })

  if (!t) return selectedRisks

  const scenario = result.bestScenario
  const localizeLevel = (level: string) => t(`level.${level}`, undefined, level)
  const localizeTreatment = (label: string) => {
    const keyByLabel: Record<string, string> = {
      'Priority warning': 'risks.label.priorityWarning',
      'Outside your preferred limit': 'risks.label.outside',
      'Trade-off': 'risks.label.tradeoff',
      'Within limit': 'risks.label.within',
    }

    return t(keyByLabel[label] ?? '', undefined, label)
  }
  const localizePriorityRisk = (risk: HiddenRisk) => {
    const score = scenario.scenarioElementScores[risk.element]
    const elementDefinition = priorityElements.find(
      (definition) => definition.id === risk.element,
    )
    const element = elementDefinition
      ? getElementCopy(elementDefinition, t).displayName
      : risk.element
    const detailValues = {
      score,
      burden: scenario.rentBurdenPercent,
      minutes: scenario.livingScenario.commuteMinutes,
      role: getJobCopy(scenario.jobContext, t).roleTitle,
      concern: localizeLevel(scenario.livingScenario.socialSafetyRisk),
    }

    return {
      ...risk,
      title: t('risks.priority.title', { element }),
      description: t('risks.priority.description', {
        detail: t(`risks.priority.${risk.element}`, detailValues),
      }),
    }
  }
  const localized = selectedRisks.map((risk): HiddenRisk => {
    const treatmentLabel = localizeTreatment(risk.treatmentLabel)
    const base = { ...risk, treatmentLabel }
    const warn =
      userState.riskTreatment === 'warn' ? t('risks.warnPrefix') : ''

    if (risk.id === 'housing-threshold') {
      const exceeds = scenario.rentBurdenPercent > userState.maxRentBurdenPercent
      return {
        ...base,
        title: t(exceeds ? 'risks.rentAbove.title' : 'risks.housingMargin.title'),
        description:
          risk.reasonType === 'constraint'
            ? t('risks.rentExceeds.description', {
                burden: scenario.rentBurdenPercent,
                limit: userState.maxRentBurdenPercent,
              })
            : t(
                exceeds
                  ? 'risks.rentAbove.description'
                  : 'risks.rentWithin.description',
                {
                  warn,
                  burden: scenario.rentBurdenPercent,
                  limit: userState.maxRentBurdenPercent,
                },
              ),
        value: t('common.rentBurden', {
          value: scenario.rentBurdenPercent,
        }),
        preferredLimit: t('common.maximumPercent', {
          value: userState.maxRentBurdenPercent,
        }),
      }
    }

    if (risk.id === 'mobility-threshold') {
      const minutes = scenario.livingScenario.commuteMinutes
      const exceeds = minutes > userState.maxCommuteMinutes
      return {
        ...base,
        title: t(
          exceeds ? 'risks.commuteAbove.title' : 'risks.commuteMargin.title',
        ),
        description:
          risk.reasonType === 'constraint'
            ? t('risks.commuteExceeds.description', {
                minutes,
                limit: userState.maxCommuteMinutes,
              })
            : t(
                exceeds
                  ? 'risks.commuteAbove.description'
                  : 'risks.commuteWithin.description',
                { warn, minutes, limit: userState.maxCommuteMinutes },
              ),
        value: t('common.minutesOneWay', { count: minutes }),
        preferredLimit: t('common.maximumMinutes', {
          count: userState.maxCommuteMinutes,
        }),
      }
    }

    if (risk.id === 'social-fit-threshold') {
      const concern = scenario.livingScenario.socialSafetyRisk
      const high = concern === 'high'
      return {
        ...base,
        title: t(high ? 'risks.socialHigh.title' : 'risks.socialAdjust.title'),
        description: t(
          high ? 'risks.socialHigh.description' : 'risks.socialWithin.description',
          {
            warn,
            concern: localizeLevel(concern),
            score: scenario.scenarioElementScores.socialFit,
          },
        ),
        value: t('risks.concernValue', { concern: localizeLevel(concern) }),
      }
    }

    if (risk.id.startsWith('priority-')) return localizePriorityRisk(base)

    if (risk.id === 'housing-near-limit') {
      return {
        ...base,
        title: t('risks.rentNear.title'),
        description: t('risks.rentNear.description', {
          burden: scenario.rentBurdenPercent,
          limit: userState.maxRentBurdenPercent,
        }),
        value: t('common.rentBurden', { value: scenario.rentBurdenPercent }),
        preferredLimit: t('common.maximumPercent', {
          value: userState.maxRentBurdenPercent,
        }),
      }
    }

    if (risk.id === 'mobility-near-limit') {
      return {
        ...base,
        title: t('risks.commuteNear.title'),
        description: t('risks.commuteNear.description', {
          minutes: scenario.livingScenario.commuteMinutes,
          limit: userState.maxCommuteMinutes,
        }),
        value: t('common.minutesOneWay', {
          count: scenario.livingScenario.commuteMinutes,
        }),
        preferredLimit: t('common.maximumMinutes', {
          count: userState.maxCommuteMinutes,
        }),
      }
    }

    if (risk.id === 'transportation-dependence') {
      const dependence = localizeLevel(
        scenario.livingScenario.transportationDependence,
      )
      return {
        ...base,
        title: t('risks.transport.title'),
        description: t('risks.transport.description', {
          dependence,
          preference: t(
            userState.travelPreference === 'public_transport_preferred'
              ? 'risks.transport.publicPreference'
              : 'risks.transport.otherPreference',
          ),
        }),
        value: t('risks.carDependence', { dependence }),
      }
    }

    if (risk.id === 'transportation-trade-off') {
      const dependence = localizeLevel(
        scenario.livingScenario.transportationDependence,
      )
      return {
        ...base,
        title: t('risks.transportTradeoff.title'),
        description: t('risks.transportTradeoff.description', { dependence }),
        value: t('risks.carDependence', { dependence }),
      }
    }

    if (risk.id === 'social-fit-trade-off') {
      const concern = localizeLevel(scenario.livingScenario.socialSafetyRisk)
      return {
        ...base,
        title: t('risks.socialTradeoff.title'),
        description: t('risks.socialTradeoff.description', {
          concern,
          score: scenario.scenarioElementScores.socialFit,
        }),
        value: t('risks.concernValue', { concern }),
      }
    }

    const elementDefinition = priorityElements.find(
      (definition) => definition.id === risk.element,
    )
    const element = elementDefinition
      ? getElementCopy(elementDefinition, t).displayName
      : risk.element
    const score = scenario.scenarioElementScores[risk.element]

    return {
      ...base,
      title: t('risks.other.title', { element }),
      description: t('risks.other.description', { element, score }),
      value: t('common.scoreOutOf100', { score }),
    }
  })

  return localized
}
