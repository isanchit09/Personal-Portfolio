function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  className = '',
}) {
  return (
    <div className={`mb-10 max-w-2xl sm:mb-14 ${className}`}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        {eyebrow}
      </p>
      <h2
        className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
        id={id}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-7 text-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
