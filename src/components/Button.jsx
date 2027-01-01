const variants = {
  primary:
    'bg-accent text-button shadow-sm shadow-accent/10 hover:bg-accent-cool hover:shadow-md',
  secondary:
    'border border-line bg-surface text-foreground hover:border-accent/50 hover:bg-surface-raised',
}

function Button({
  href,
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const Element = href ? 'a' : 'button'

  return (
    <Element
      className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-offset-4 ${variants[variant]} ${className}`}
      {...(href ? { href } : { type: 'button' })}
      {...props}
    >
      {children}
    </Element>
  )
}

export default Button
