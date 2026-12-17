type Props = {
  title: string
  as?: 'h1' | 'h2'
  subtitle?: string
  className?: string
}

export default function SectionHeader({ title, subtitle, className, as: Heading = 'h2' }: Props) {
  const containerClasses = `mx-auto max-w-2xl text-center ${className ?? 'mb-10'}`

  return (
    <div className={containerClasses}>
      <Heading className="text-3xl md:text-4xl font-semibold text-brand-navy gold-underline inline-block">
        {title}
      </Heading>
      {subtitle && (
        <p className="mt-3 text-brand-text/70">{subtitle}</p>
      )}
    </div>
  )
}
