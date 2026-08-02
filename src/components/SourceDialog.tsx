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

type SourceDialogProps = {
  result: CityMatchResult
}

export function SourceDialog({ result }: SourceDialogProps) {
  const sources = buildEvidenceSources(result)

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full" size="sm" type="button" variant="outline">
          <Database aria-hidden="true" />
          Review demo sources
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85svh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{result.destinationCityName} evidence</DialogTitle>
          <DialogDescription>
            Values used for this local deterministic result. These are
            fictional demo inputs, not verified real-world statistics.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          {sources.map((source) => (
            <section className="rounded-lg border p-4" key={source.id}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-semibold">{source.factor}</h3>
                <span className="shrink-0 rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">
                  Demo data
                </span>
              </div>
              <dl className="mt-3 space-y-2 text-sm">
                <div>
                  <dt className="text-xs text-muted-foreground">
                    Provider type
                  </dt>
                  <dd>{source.providerType}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Value used</dt>
                  <dd className="leading-6">{source.valueUsed}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Updated</dt>
                  <dd>{source.updatedAt}</dd>
                </div>
              </dl>
            </section>
          ))}
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Close sources
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
