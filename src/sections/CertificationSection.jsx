import Container from '../components/Container.jsx'
import ContentPlaceholder from '../components/ContentPlaceholder.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { portfolioData } from '../data/portfolio.js'

function CertificationSection() {
  return (
    <section
      aria-labelledby="certifications-title"
      className="border-b border-line py-20 sm:py-28"
      id="certifications"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading
            description="Certifications in machine learning and Python."
            eyebrow="05 / Certifications"
            id="certifications-title"
            title="Certifications"
          />
          {portfolioData.certifications.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {portfolioData.certifications.map((item, index) => (
                <article
                  className="portfolio-card portfolio-card--interactive p-6 sm:p-8"
                  key={`${item.issuer}-${item.name}-${index}`}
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
                      <circle cx="12" cy="8" r="5" />
                      <path d="m8.7 12-1.2 9 4.5-2.5 4.5 2.5-1.2-9" />
                    </svg>
                  </span>
                  <p className="text-sm font-medium text-accent">
                    {item.issuer}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-foreground">
                    {item.name}
                  </h3>
                  {item.date && (
                    <p className="mt-2 text-sm text-muted">{item.date}</p>
                  )}
                  {item.credentialUrl && (
                    <a
                      className="mt-5 inline-flex text-sm font-medium text-accent transition hover:text-accent-cool"
                      href={item.credentialUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      View credential <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <ContentPlaceholder title="Certifications not added yet">
              Add verified certifications to the certifications list in
              src/data/portfolio.js.
            </ContentPlaceholder>
          )}
        </ScrollReveal>
      </Container>
    </section>
  )
}

export default CertificationSection
