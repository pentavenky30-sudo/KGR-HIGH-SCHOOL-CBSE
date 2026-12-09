import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

export type AccordionItem = {
  q: string
  a: string
}

export function Accordion({
  items,
  className,
  defaultOpen = 0,
}: {
  items: readonly AccordionItem[]
  className?: string
  defaultOpen?: number | null
}) {
  return (
    <div className={cn('divide-y divide-ink/10 border-y border-ink/10', className)}>
      {items.map((item, index) => (
        <details
          key={item.q}
          open={defaultOpen === index}
          className="group py-1"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left">
            <span className="flex items-baseline gap-4">
              <span className="hidden text-[10px] font-bold tracking-[0.18em] text-blue/45 sm:block">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="text-[15px] font-bold leading-snug tracking-[-0.015em] text-ink md:text-[16px]">
                {item.q}
              </span>
            </span>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/15 text-ink transition-colors group-open:border-blue group-open:bg-blue group-open:text-paper">
              <Plus
                className="h-4 w-4 transition-transform duration-300 group-open:rotate-45"
                aria-hidden="true"
              />
            </span>
          </summary>
          <div className="pb-6 pl-0 sm:pl-10">
            <p className="max-w-2xl pr-6 text-[13.5px] leading-[1.85] text-body">
              {item.a}
            </p>
          </div>
        </details>
      ))}
    </div>
  )
}
