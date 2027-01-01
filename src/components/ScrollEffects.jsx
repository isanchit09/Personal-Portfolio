import useScrollEffects from '../hooks/useScrollEffects.js'

function ScrollEffects() {
  const { progress, showBackToTop } = useScrollEffects()

  function scrollToTop(event) {
    event.currentTarget.blur()
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <>
      <div
        aria-label="Page reading progress"
        aria-valuemax="100"
        aria-valuemin="0"
        aria-valuenow={Math.round(progress * 100)}
        className="fixed inset-x-0 top-0 z-[60] h-1 bg-transparent"
        role="progressbar"
      >
        <div
          className="h-full origin-left bg-accent"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
      <button
        aria-hidden={!showBackToTop}
        aria-label="Back to top"
        className={`fixed bottom-6 right-5 z-40 inline-flex size-12 items-center justify-center rounded-full border border-line bg-surface text-foreground shadow-md transition duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent active:scale-95 sm:right-8 ${
          showBackToTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
        disabled={!showBackToTop}
        onClick={scrollToTop}
        tabIndex={showBackToTop ? 0 : -1}
        type="button"
      >
        <svg
          aria-hidden="true"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <path d="m6 12 6-6 6 6M12 6v12" />
        </svg>
      </button>
    </>
  )
}

export default ScrollEffects
