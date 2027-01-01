function ContentPlaceholder({ title, children }) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-surface/60 px-6 py-7 sm:px-8">
      <p className="font-medium text-foreground">{title}</p>
      <p className="mt-2 text-sm leading-6 text-muted">{children}</p>
    </div>
  )
}

export default ContentPlaceholder
