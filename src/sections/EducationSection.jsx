import Container from '../components/Container.jsx'
import ContentPlaceholder from '../components/ContentPlaceholder.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { portfolioData } from '../data/portfolio.js'

function EducationSection() {
  return (
    <section
      aria-labelledby="education-title"
      className="border-b border-line py-20 sm:py-28"
      id="education"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading
            description="My academic qualifications and educational background."
            eyebrow="04 / Education"
            id="education-title"
            title="Education"
          />
          {portfolioData.education.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {portfolioData.education.map((item, index) => (
                <article
                  className="portfolio-card portfolio-card--interactive p-6 sm:p-8"
                  key={`${item.institution}-${item.qualification}-${index}`}
                >
                  <p className="text-sm font-medium text-accent">
                    {item.period}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-foreground">
                    {item.qualification}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {item.institution}
                    {item.field ? ` · ${item.field}` : ''}
                    {item.location ? ` · ${item.location}` : ''}
                  </p>
                  {item.description && (
                    <p className="mt-4 text-sm leading-7 text-muted">
                      {item.description}
                    </p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <ContentPlaceholder title="Education details not added yet">
              Add verified education details to the education list in
              src/data/portfolio.js.
            </ContentPlaceholder>
          )}
        </ScrollReveal>
      </Container>
    </section>
  )
}

export default EducationSection
