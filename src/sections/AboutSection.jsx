import Container from '../components/Container.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { portfolioData } from '../data/portfolio.js'

function AboutSection() {
  return (
    <section
      aria-labelledby="about-title"
      className="border-b border-line py-20 sm:py-28"
      id="about"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading
            description={portfolioData.about}
            eyebrow="01 / About"
            id="about-title"
            title="A little about me"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="portfolio-card portfolio-card--interactive p-6 sm:p-8">
              <p className="text-sm font-medium text-accent">Background</p>
              <p className="mt-4 text-sm leading-7 text-muted">
                {portfolioData.background}
              </p>
            </article>
            <article className="portfolio-card portfolio-card--interactive p-6 sm:p-8">
              <p className="text-sm font-medium text-accent-cool">
                What I enjoy
              </p>
              <p className="mt-4 text-sm leading-7 text-muted">
                {portfolioData.interests}
              </p>
            </article>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  )
}

export default AboutSection
