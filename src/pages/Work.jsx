import ListRow from '../components/ListRow.jsx'
import projects from '../data/projects.js'

function Work() {
  return (
    <main className="page">
      <header className="page-header">
        <p className="label-caps fade-up" style={{ animationDelay: '0.05s' }}>Selected Projects</p>
        <h1 className="page-title fade-up" style={{ animationDelay: '0.1s' }}>Projects</h1>
      </header>
      <div className="list">
        {projects.map((project, index) => (
          <ListRow
            key={project.slug}
            index={index}
            title={project.name}
            description={project.description}
            to={`/work/${project.slug}`}
          />
        ))}
      </div>
    </main>
  )
}

export default Work
