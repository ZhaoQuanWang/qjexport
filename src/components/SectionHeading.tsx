type SectionHeadingProps = {
  eyebrow?: string
  title: string
  desc?: string
  align?: 'left' | 'center'
}

export function SectionHeading({ eyebrow, title, desc, align = 'center' }: SectionHeadingProps) {
  const isCenter = align === 'center'
  return (
    <div className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-blue-600">
          <span className="h-px w-6 bg-blue-500" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      {desc && <p className="mt-4 text-base leading-relaxed text-slate-500">{desc}</p>}
      <div className={`mt-5 h-0.5 w-16 bg-gradient-to-r from-sky-400 to-transparent ${isCenter ? 'mx-auto' : ''}`} />
    </div>
  )
}
