import { Database } from 'lucide-react'
import { buildEvidenceSources } from '@/lib/evidenceSources'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import type { CityMatchResult } from '@/types/matching'
import { getCityName } from '@/i18n/domain'
import { useTranslation } from '@/i18n/useTranslation'

type SourceDialogProps = {
  result: CityMatchResult
}

export function SourceDialog({ result }: SourceDialogProps) {
  const { language, t } = useTranslation()
  const sources = buildEvidenceSources(result, t, language)
  const cityName = getCityName(
    result.destinationCityId,
    result.destinationCityName,
    t,
  )

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full" size="sm" type="button" variant="outline">
          <Database aria-hidden="true" />
          {t('source.review')}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85svh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{t('source.title', { city: cityName })}</DialogTitle>
          <DialogDescription>
            {t('source.description')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          {sources.map((source) => (
            <section className="rounded-lg border p-4" key={source.id}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-semibold">{source.factor}</h3>
                <span className="shrink-0 rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">
                  {t('common.demoData')}
                </span>
              </div>
              <dl className="mt-3 space-y-2 text-sm">
                <div>
                  <dt className="text-xs text-muted-foreground">
                    {t('risks.providerType')}
                  </dt>
                  <dd>{source.providerType}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">
                    {t('source.valueUsed')}
                  </dt>
                  <dd className="leading-6">{source.valueUsed}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">
                    {t('risks.updated')}
                  </dt>
                  <dd>{source.updatedAt}</dd>
                </div>
              </dl>
            </section>
          ))}
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              {t('source.close')}
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
