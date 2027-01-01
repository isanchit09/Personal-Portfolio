import TechnologyIcon from './TechnologyIcon.jsx'

const skillCategories = {
  JavaScript: 'Language',
  'C++': 'Language',
  C: 'Language',
  Java: 'Language',
  HTML: 'Frontend',
  CSS: 'Frontend',
  React: 'Frontend',
  'Node.js': 'Backend',
  Express: 'Backend',
  MongoDB: 'Database',
  PostgreSQL: 'Database',
  'Tailwind CSS': 'Styling',
  Bootstrap: 'Styling',
  Python: 'Language',
  NumPy: 'Data science',
  'Scikit-learn': 'Machine learning',
  Git: 'Version control',
  GitHub: 'Code hosting',
  Postman: 'API testing',
  'Thunder Client': 'API testing',
}

function SkillCard({ name }) {
  return (
    <li className="portfolio-card portfolio-card--interactive group p-5 sm:p-6">
      <span className="mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-subtle text-accent transition group-hover:scale-105 group-hover:text-accent-cool">
        <TechnologyIcon name={name} />
      </span>
      <span className="block text-base font-semibold text-foreground">
        {name}
      </span>
      <span className="mt-1 block text-xs text-muted">
        {skillCategories[name] || 'Technology'}
      </span>
    </li>
  )
}

export default SkillCard
