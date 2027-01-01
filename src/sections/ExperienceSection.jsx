import Container from '../components/Container.jsx'
import ContentPlaceholder from '../components/ContentPlaceholder.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { portfolioData } from '../data/portfolio.js'

function ExperienceSection() {
  return (
    <section
      aria-labelledby="experience-title"
      className="py-20 sm:py-28"
      id="experience"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading
            description="Internship experience building full-stack applications and AI-enabled tools."
            eyebrow="06 / Experience"
            id="experience-title"
            title="Professional experience"
          />
          {portfolioData.experience.length > 0 ? (
            <div className="space-y-4">
              {portfolioData.experience.map((item, index) => (
                <article
                  className="portfolio-card portfolio-card--interactive relative p-6 sm:p-8"
                  key={`${item.organization}-${item.title}-${index}`}
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-accent">
                        {item.organization}
                        {item.location ? ` · ${item.location}` : ''}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm text-muted">{item.period}</p>
                  </div>
                  {item.highlights?.length > 0 ? (
                    <ul className="mt-5 max-w-3xl space-y-2 text-sm leading-7 text-muted">
                      {item.highlights.map((highlight) => (
                        <li className="flex gap-3" key={highlight}>
                          <span
                            aria-hidden="true"
                            className="mt-3 size-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-5 max-w-3xl text-sm leading-7 text-muted">
                      {item.description}
                    </p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <ContentPlaceholder title="Experience hasn’t been added yet">
              Add verified roles to the experience list in src/data/portfolio.js,
              including the title, organization, dates, and a factual
              description.
            </ContentPlaceholder>
          )}
        </ScrollReveal>
      </Container>
    </section>
  )
}

export default ExperienceSection
