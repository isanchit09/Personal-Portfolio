import Container from './Container.jsx'
import { portfolioData } from '../data/portfolio.js'
import SocialLinks from './SocialLinks.jsx'

const currentYear = new Date().getFullYear()
const footerSocialLinks = portfolioData.socialLinks.filter(({ label }) =>
  ['Gmail', 'LinkedIn'].includes(label),
)

function SiteFooter() {
  return (
    <footer className="border-t border-line bg-secondary/60 py-6">
      <Container className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <p className="text-xs text-muted">
          © {currentYear} {portfolioData.name}. All rights reserved.
        </p>
        <SocialLinks
          className="flex flex-wrap justify-center gap-4 sm:justify-start"
          links={footerSocialLinks}
        />
        <a
          className="text-xs text-muted transition hover:text-foreground"
          href="#home"
        >
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </Container>
    </footer>
  )
}

export default SiteFooter
