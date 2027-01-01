import Container from '../components/Container.jsx'
import ContentPlaceholder from '../components/ContentPlaceholder.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import SkillCard from '../components/SkillCard.jsx'
import { portfolioData } from '../data/portfolio.js'

function SkillsSection() {
  return (
    <section
      aria-labelledby="skills-title"
      className="border-b border-line py-20 sm:py-28"
      id="skills"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading
            description="Languages and tools used across full-stack development, AI integrations, and machine learning."
            eyebrow="03 / Skills"
            id="skills-title"
            title="Skills & toolkit"
          />
          {portfolioData.skills.length > 0 ? (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {portfolioData.skills.map((skill) => (
                <SkillCard key={skill} name={skill} />
              ))}
            </ul>
          ) : (
            <ContentPlaceholder title="Skills haven’t been added yet">
              Add your skills to the skills list in src/data/portfolio.js. Keep
              only tools and capabilities that reflect your actual experience.
            </ContentPlaceholder>
          )}
        </ScrollReveal>
      </Container>
    </section>
  )
}

export default SkillsSection
