import Container from '../components/Container.jsx'
import ContentPlaceholder from '../components/ContentPlaceholder.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { portfolioData } from '../data/portfolio.js'

function AchievementsSection() {
  return (
    <section
      aria-labelledby="achievements-title"
      className="border-t border-line py-20 sm:py-28"
      id="achievements"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading
            description="Student leadership and event coordination beyond the classroom."
            eyebrow="07 / Achievements"
            id="achievements-title"
            title="Achievements"
          />
          {portfolioData.achievements.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {portfolioData.achievements.map((item, index) => (
                <article
                  className="portfolio-card portfolio-card--interactive p-6 sm:p-8"
                  key={`${item.organization}-${item.title}-${index}`}
                >
                  <span className="mb-5 inline-flex size-10 items-center justify-center rounded-lg bg-subtle text-accent">
                    <svg
                      aria-hidden="true"
                      className="size-5"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.7"
                      viewBox="0 0 24 24"
                    >
                      <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
                    </svg>
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-accent">
                    {item.organization}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <ContentPlaceholder title="Achievements not added yet">
              Add achievements to the achievements list in
              src/data/portfolio.js.
            </ContentPlaceholder>
          )}
        </ScrollReveal>
      </Container>
    </section>
  )
}

export default AchievementsSection
