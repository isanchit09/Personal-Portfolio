import { useEffect, useRef, useState } from 'react'
import { navigationItems } from '../data/navigation.js'
import { portfolioData } from '../data/portfolio.js'
import Container from './Container.jsx'
import ThemeToggle from './ThemeToggle.jsx'

function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const menuButtonRef = useRef(null)

  useEffect(() => {
    let frameId = null

    function updateActiveSection() {
      if (frameId !== null) return

      frameId = window.requestAnimationFrame(() => {
        frameId = null
        const activeTarget = navigationItems
          .map(({ href }) => document.querySelector(href))
          .filter(
            (section) =>
              section &&
              section.getBoundingClientRect().top <= window.innerHeight * 0.3,
          )
          .pop()

        setActiveSection(activeTarget?.id || '')
      })
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    updateActiveSection()

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
      if (frameId !== null) window.cancelAnimationFrame(frameId)
    }
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isMenuOpen])

  function closeMenu() {
    setIsMenuOpen(false)
  }

  function closeMenuAndFocusButton() {
    setIsMenuOpen(false)
    menuButtonRef.current?.focus()
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-secondary/90 backdrop-blur-md">
      <a
        className="sr-only rounded bg-surface px-4 py-2 text-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60]"
        href="#main-content"
      >
        Skip to content
      </a>
      <Container className="flex min-h-18 items-center justify-between gap-6">
        <a
          aria-label={`${portfolioData.name} — home`}
          className="shrink-0 text-base font-semibold tracking-tight text-foreground transition hover:text-accent"
          href="#home"
          onClick={closeMenu}
        >
          <span className="mr-2 font-bold text-accent">
            SA
          </span>
          {portfolioData.name}
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 xl:flex"
        >
          {navigationItems.map((item) => (
            <a
              aria-current={
                activeSection === item.href.slice(1) ? 'location' : undefined
              }
              className={`group relative py-2 text-sm transition-colors hover:text-foreground ${
                activeSection === item.href.slice(1)
                  ? 'text-accent'
                  : 'text-muted'
              }`}
              href={item.href}
              key={item.href}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-px origin-left bg-accent transition-transform duration-200 ${
                  activeSection === item.href.slice(1)
                    ? 'scale-x-100'
                    : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </a>
          ))}
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle />
          <button
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            aria-label={
              isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex size-11 flex-col items-center justify-center gap-1.5 rounded-full border border-line bg-surface text-foreground transition hover:border-accent/50"
            onClick={() => setIsMenuOpen((open) => !open)}
            ref={menuButtonRef}
            type="button"
          >
            <span
              className={`h-0.5 w-4 rounded-full bg-current transition-transform ${isMenuOpen ? 'translate-y-1 rotate-45' : ''}`}
            />
            <span
              className={`h-0.5 w-4 rounded-full bg-current transition-transform ${isMenuOpen ? '-translate-y-1 -rotate-45' : ''}`}
            />
          </button>
        </div>
      </Container>

      <nav
        aria-label="Mobile navigation"
        aria-hidden={!isMenuOpen}
        className={`grid overflow-hidden bg-secondary transition-[grid-template-rows,opacity] duration-300 xl:hidden ${
          isMenuOpen
            ? 'grid-rows-[1fr] opacity-100'
            : 'grid-rows-[0fr] opacity-0'
        }`}
        inert={!isMenuOpen}
        id="mobile-navigation"
      >
        <div
          className={`min-h-0 overflow-hidden ${
            isMenuOpen ? 'border-t border-line' : ''
          }`}
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.href.slice(1)

              return (
                <li key={item.href}>
                  <a
                    aria-current={isActive ? 'location' : undefined}
                    className={`block rounded-lg px-3 py-3 text-sm transition-colors ${
                      isActive
                        ? 'bg-accent/10 text-accent'
                        : 'text-muted hover:bg-surface hover:text-foreground'
                    }`}
                    href={item.href}
                    onClick={closeMenuAndFocusButton}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </nav>
    </header>
  )
}

export default SiteHeader
