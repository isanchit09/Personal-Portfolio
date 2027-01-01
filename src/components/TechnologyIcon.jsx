const technologyLogos = {
  JavaScript: '/icons/javascript.svg',
  'C++': '/icons/cplusplus.svg',
  C: '/icons/c.svg',
  Java: '/icons/java.svg',
  HTML: '/icons/html5.svg',
  CSS: '/icons/css.svg',
  MongoDB: '/icons/mongodb.svg',
  React: '/icons/react.svg',
  'Node.js': '/icons/nodedotjs.svg',
  Express: '/icons/express.svg',
  PostgreSQL: '/icons/postgresql.svg',
  'Tailwind CSS': '/icons/tailwindcss.svg',
  Bootstrap: '/icons/bootstrap.svg',
  Python: '/icons/python.svg',
  NumPy: '/icons/numpy.svg',
  'Scikit-learn': '/icons/scikitlearn.svg',
  Git: '/icons/git.svg',
  GitHub: '/icons/github.svg',
  Postman: '/icons/postman.svg',
  'Thunder Client': '/icons/thunderclient.png',
}

function TechnologyIcon({ name, className = 'size-8' }) {
  const logo = technologyLogos[name]

  if (!logo) {
    return (
      <svg
        aria-hidden="true"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        viewBox="0 0 32 32"
      >
        <path d="m11 10-6 6 6 6m10-12 6 6-6 6m-3-15-4 18" />
      </svg>
    )
  }

  return (
    <img
      alt=""
      aria-hidden="true"
      className={className}
      data-icon={name}
      src={logo}
    />
  )
}

export default TechnologyIcon
