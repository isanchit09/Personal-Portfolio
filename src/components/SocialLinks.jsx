function SocialIcon({ label }) {
  const commonProps = {
    'aria-hidden': true,
    className: 'size-4 shrink-0 text-accent',
    fill: 'currentColor',
    viewBox: '0 0 24 24',
  }

  if (label === 'GitHub') {
    return (
      <img
        alt=""
        aria-hidden="true"
        className={commonProps.className}
        data-social-icon="GitHub"
        src="/icons/github.svg"
      />
    )
  }

  if (label === 'LinkedIn') {
    return (
      <svg {...commonProps}>
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.48H4.96V9h2.97v9.48ZM6.45 7.7a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.03 10.78h-2.97v-4.61c0-1.1-.02-2.5-1.53-2.5-1.53 0-1.76 1.19-1.76 2.42v4.69H9.25V9h2.85v1.3h.04c.4-.75 1.37-1.53 2.82-1.53 3.02 0 3.58 1.99 3.58 4.57v5.14Z" />
      </svg>
    )
  }

  if (label === 'LeetCode') {
    return (
      <img
        alt=""
        aria-hidden="true"
        className={commonProps.className}
        data-social-icon="LeetCode"
        src="/icons/leetcode.svg"
      />
    )
  }

  if (label === 'X') {
    return (
      <img
        alt=""
        aria-hidden="true"
        className={commonProps.className}
        data-social-icon="X"
        src="/icons/x.svg"
      />
    )
  }

  if (label === 'Gmail') {
    return (
      <svg {...commonProps} fill="none" viewBox="0 0 24 24">
        <path d="M3.5 6.5 12 13l8.5-6.5v11.8c0 .7-.6 1.2-1.3 1.2H4.8c-.7 0-1.3-.5-1.3-1.2V6.5Z" fill="#fff" stroke="#DADCE0" />
        <path d="M3.5 7 12 13.2 20.5 7" stroke="#EA4335" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M3.5 7v11.3" stroke="#4285F4" strokeWidth="2.4" />
        <path d="M20.5 7v11.3" stroke="#34A853" strokeWidth="2.4" />
        <path d="m12 13.2 8.5-6.3" stroke="#FBBC04" strokeWidth="2.4" />
      </svg>
    )
  }

  return (
    <svg {...commonProps} fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M14 4h6v6m-.5-5.5L11 13m8 0v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SocialLinks({
  links,
  className = '',
  showUnavailable = false,
}) {
  const displayLinks = links.filter(
    (link) => link.url || showUnavailable,
  )

  if (displayLinks.length === 0) return null

  return (
    <ul aria-label="Social and contact links" className={className}>
      {displayLinks.map((link) => (
        <li key={link.label}>
          {link.url ? (
            <a
              className="inline-flex min-h-9 items-center gap-2 rounded-full border border-line bg-subtle/40 px-3 text-sm text-foreground/85 transition hover:border-accent/60 hover:bg-subtle hover:text-foreground"
              href={link.url}
              rel={link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              target={link.url.startsWith('mailto:') ? undefined : '_blank'}
            >
              <SocialIcon label={link.label} />
              {link.label}
              {!link.url.startsWith('mailto:') && (
                <span aria-hidden="true" className="text-accent">
                  ↗
                </span>
              )}
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex min-h-8 items-center gap-2 text-sm text-muted"
            >
              <SocialIcon label={link.label} />
              {link.label} URL not provided
            </span>
          )}
        </li>
      ))}
    </ul>
  )
}

export default SocialLinks
