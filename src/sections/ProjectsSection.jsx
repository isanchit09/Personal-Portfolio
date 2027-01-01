import { useMemo, useState } from 'react'
import Container from '../components/Container.jsx'
import ContentPlaceholder from '../components/ContentPlaceholder.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { portfolioData } from '../data/portfolio.js'

function ProjectsSection() {
  const [activeTechnology, setActiveTechnology] = useState('All')
  const hasMultipleProjects = portfolioData.projects.length > 1
  const technologies = useMemo(
    () =>
      Array.from(
        new Set(
          portfolioData.projects
            .flatMap((project) => project.technologies || [])
            .filter(
              (technology) =>
                typeof technology === 'string' &&
                technology.trim() &&
                !(
                  technology.trim().startsWith('[') &&
                  technology.trim().endsWith(']')
                ),
            )
            .map((technology) => technology.trim()),
        ),
      ),
    [],
  )
  const filteredProjects = useMemo(
    () =>
      activeTechnology === 'All'
        ? portfolioData.projects
        : portfolioData.projects.filter((project) =>
            (project.technologies || []).some(
              (technology) =>
                typeof technology === 'string' &&
                technology.trim().toLowerCase() ===
                  activeTechnology.toLowerCase(),
            ),
          ),
    [activeTechnology],
  )

  return (
    <section
      aria-labelledby="projects-title"
      className="border-b border-line py-20 sm:py-28"
      id="projects"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading
            description="Selected full-stack, AI, and machine-learning projects built around real users and practical workflows."
            eyebrow="02 / Featured projects"
            id="projects-title"
            title="Selected projects"
          />
          {hasMultipleProjects && technologies.length > 0 && (
            <div
              aria-label="Filter projects by technology"
              className="mb-6 flex flex-wrap gap-2"
              role="group"
            >
              {['All', ...technologies].map((technology) => {
                const isActive = activeTechnology === technology

                return (
                  <button
                    aria-pressed={isActive}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${
                      isActive
                        ? 'border-accent bg-subtle text-accent'
                        : 'border-line bg-surface text-muted hover:border-accent/50 hover:text-foreground'
                    }`}
                    key={technology}
                    onClick={() => setActiveTechnology(technology)}
                    type="button"
                  >
                    {technology}
                  </button>
                )
              })}
            </div>
          )}
          {portfolioData.projects.length > 0 ? (
            <div
              className={`grid gap-5 ${hasMultipleProjects ? 'md:grid-cols-2' : 'max-w-2xl'}`}
              aria-live="polite"
            >
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={`${activeTechnology}-${project.title}-${index}`}
                  project={project}
                />
              ))}
            </div>
          ) : (
            <ContentPlaceholder title="Projects haven’t been added yet">
              Add projects to the projects list in src/data/portfolio.js.
              Include only work you can accurately describe.
            </ContentPlaceholder>
          )}
        </ScrollReveal>
      </Container>
    </section>
  )
}

export default ProjectsSection
