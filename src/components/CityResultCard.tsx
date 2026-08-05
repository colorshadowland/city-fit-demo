import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CityResultCardBack } from '@/components/CityResultCardBack'
import { CityResultCardFront } from '@/components/CityResultCardFront'
import type {
  CardSide,
  CityMatchResult,
  HiddenRisk,
} from '@/types/matching'
import { getCityName } from '@/i18n/domain'
import { useTranslation } from '@/i18n/useTranslation'

type CityResultCardProps = {
  cardSide: CardSide
  hiddenRisks: HiddenRisk[]
  result: CityMatchResult
  onShowFront: () => void
  onShowBack: () => void
  onTrial: () => void
}

export function CityResultCard({
  cardSide,
  hiddenRisks,
  result,
  onShowFront,
  onShowBack,
  onTrial,
}: CityResultCardProps) {
  const reduceMotion = useReducedMotion()
  const frontActionRef = useRef<HTMLButtonElement>(null)
  const backActionRef = useRef<HTMLButtonElement>(null)
  const previousSideRef = useRef(cardSide)
  const showsBack = cardSide === 'back'
  const { t } = useTranslation()
  const cityName = getCityName(
    result.destinationCityId,
    result.destinationCityName,
    t,
  )

  useEffect(() => {
    if (previousSideRef.current === cardSide) return

    if (showsBack) {
      backActionRef.current?.focus()
    } else {
      frontActionRef.current?.focus()
    }

    previousSideRef.current = cardSide
  }, [cardSide, showsBack])

  return (
    <article
      aria-label={t('result.cardAria', { city: cityName })}
      className="h-full min-h-[56rem] [perspective:1600px] xl:min-h-[64rem]"
    >
      <motion.div
        animate={{ rotateY: showsBack ? 180 : 0 }}
        className="grid h-full [transform-style:preserve-3d]"
        initial={false}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 0.52, ease: [0.22, 1, 0.36, 1] }
        }
      >
        <div
          aria-hidden={showsBack}
          className="col-start-1 row-start-1 h-full [backface-visibility:hidden]"
          inert={showsBack}
        >
          <CityResultCardFront
            actionRef={frontActionRef}
            onShowBack={onShowBack}
            result={result}
          />
        </div>
        <div
          aria-hidden={!showsBack}
          className="col-start-1 row-start-1 h-full [backface-visibility:hidden] [transform:rotateY(180deg)]"
          inert={!showsBack}
        >
          <CityResultCardBack
            actionRef={backActionRef}
            hiddenRisks={hiddenRisks}
            onShowFront={onShowFront}
            onTrial={onTrial}
            result={result}
          />
        </div>
      </motion.div>
    </article>
  )
}
