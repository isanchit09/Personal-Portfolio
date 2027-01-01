import { useState } from 'react'
import Button from './Button.jsx'

function ProjectLink({ href, label }) {
  if (!href) {
    return (
      <span
        aria-disabled="true"
        className="inline-flex min-h-11 items-center rounded-full border border-line px-4 py-2 text-sm text-muted"
      >
        {label} link not added
      </span>
    )
  }

  return (
    <Button
      href={href}
      rel="noopener noreferrer"
      target="_blank"
      variant="secondary"
    >
      {label}
    </Button>
  )
}

function ProjectCard({ project }) {
  const [imageFailed, setImageFailed] = useState(false)
  const hasImage = project.image && !imageFailed

  return (
    <article className="portfolio-card portfolio-card--interactive project-card-enter group overflow-hidden transition duration-300">
      <div className="relative flex h-44 items-center justify-center overflow-hidden border-b border-line bg-subtle sm:h-52">
        {hasImage ? (
          <img
            alt={project.imageAlt || `${project.title} project preview`}
            className="project-preview-image size-full object-cover transition duration-500 group-hover:scale-[1.05]"
            loading="lazy"
            onError={() => setImageFailed(true)}
            src={project.image}
          />
        ) : (
          <span className="relative rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">
            {project.image
              ? 'Project image could not load'
              : 'Project image not provided'}
          </span>
        )}
      </div>

      <div className="project-card-details p-6 sm:p-7">
        <h3 className="text-xl font-semibold tracking-tight text-foreground">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-7 text-muted">
          {project.description}
        </p>

        {project.technologies.length > 0 && (
          <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((technology, index) => (
              <li
                className="rounded-full border border-transparent bg-subtle px-3 py-1 text-xs text-muted"
                key={`${technology}-${index}`}
              >
                {technology}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          <ProjectLink href={project.githubUrl} label="GitHub" />
          <ProjectLink href={project.liveDemoUrl} label="Live demo" />
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
