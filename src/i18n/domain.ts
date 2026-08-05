import type { Job } from '@/types/job'
import type {
  DestinationCityId,
  LivingScenario,
  MatchJobContext,
} from '@/types/matching'
import type { PriorityElementDefinition } from '@/types/priority'
import type { Question } from '@/types/questionnaire'
import type { TrialDayDefinition, TrialPartnerType } from '@/types/trial'
import type { Translator } from '@/i18n/translations'

function jobNamespace(jobId: string) {
  return jobId.startsWith('jp-') ? 'internal' : 'external'
}

export function getJobCopy(job: Job | MatchJobContext, t: Translator) {
  const namespace = jobNamespace('id' in job ? job.id : job.jobId)
  const id = 'id' in job ? job.id : job.jobId
  const companyName = 'companyName' in job ? job.companyName : ''
  const roleTitle = 'roleTitle' in job ? job.roleTitle : ''
  const currentCity =
    'currentCity' in job ? job.currentCity : job.originalJobLocation
  const workStyleDescription = job.workStyleDescription

  return {
    companyName: t(`jobs.${namespace}.${id}.company`, undefined, companyName),
    roleTitle: t(`jobs.${namespace}.${id}.role`, undefined, roleTitle),
    currentCity: t(`jobs.${namespace}.${id}.location`, undefined, currentCity),
    workStyleDescription: t(
      `jobs.${namespace}.${id}.workStyle`,
      undefined,
      workStyleDescription,
    ),
    department:
      'departmentOrBusinessArea' in job && job.departmentOrBusinessArea
        ? t(
            `jobs.${namespace}.${id}.department`,
            undefined,
            job.departmentOrBusinessArea,
          )
        : null,
    salaryContext:
      'annualSalaryContext' in job && job.annualSalaryContext
        ? t(
            `jobs.${namespace}.${id}.salaryContext`,
            undefined,
            job.annualSalaryContext,
          )
        : null,
  }
}

export function getEmploymentTypeLabel(value: Job['employmentType'], t: Translator) {
  const keyByValue: Record<Job['employmentType'], string> = {
    'Full-time': 'jobs.employment.fullTime',
    Contract: 'jobs.employment.contract',
    'Fixed-term': 'jobs.employment.fixedTerm',
  }

  return t(keyByValue[value], undefined, value)
}

export function getCityName(
  cityId: DestinationCityId,
  fallback: string,
  t: Translator,
) {
  return t(`data.city.${cityId}`, undefined, fallback)
}

export function getScenarioCopy(scenario: LivingScenario, t: Translator) {
  return {
    areaName: t(
      `data.scenario.${scenario.id}.area`,
      undefined,
      scenario.areaName,
    ),
    description: t(
      `data.scenario.${scenario.id}.description`,
      undefined,
      scenario.description,
    ),
  }
}

export function getElementCopy(
  element: PriorityElementDefinition,
  t: Translator,
) {
  return {
    displayName: t(
      `elements.${element.id}.name`,
      undefined,
      element.displayName,
    ),
    description: t(
      `elements.${element.id}.description`,
      undefined,
      element.description,
    ),
  }
}

export function getQuestionCopy(question: Question, t: Translator): Question {
  return {
    ...question,
    prompt: t(`questionnaire.${question.id}.prompt`, undefined, question.prompt),
    options: question.options.map((option) => ({
      ...option,
      text: t(
        `questionnaire.${question.id}.${option.id.at(-1)}`,
        undefined,
        option.text,
      ),
    })),
  }
}

export function getTrialCopy(trial: TrialDayDefinition, t: Translator) {
  return {
    title: t(`trial.data.${trial.id}.title`, undefined, trial.title),
    subtitle: t(`trial.data.${trial.id}.subtitle`, undefined, trial.subtitle),
  }
}

export function getTrialPartnerLabel(partner: TrialPartnerType, t: Translator) {
  const keyByPartner: Record<TrialPartnerType, string> = {
    'Local government partner': 'trial.partner.localGovernment',
    'Employer partner': 'trial.partner.employer',
    'Regional employer partner': 'trial.partner.regionalEmployer',
    'Housing partner': 'trial.partner.housing',
    'Transit partner': 'trial.partner.transit',
    'Community partner': 'trial.partner.community',
    'Mobility partner': 'trial.partner.mobility',
  }

  return t(keyByPartner[partner], undefined, partner)
}
