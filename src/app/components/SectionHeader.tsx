import Link from "next/link"

export function SectionHeader({
  id,
  title,
  description,
  action,
}: {
  id: string
  title: string
  description?: string
  action?: { label: string; href: string }
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-neutral-200/80 pb-4">
      <div className="max-w-2xl">
        <h2 id={id} className="text-2xl font-medium tracking-tight text-slate-950">
          {title}
        </h2>
        {description && (
          <p className="mt-1.5 text-sm leading-6 text-slate-600">{description}</p>
        )}
      </div>
      {action && (
        <Link
          href={action.href}
          className="group inline-flex items-center gap-1.5 text-sm text-slate-500 transition-colors hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
        >
          {action.label}
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-0.5"
          >
            →
          </span>
        </Link>
      )}
    </div>
  )
}
