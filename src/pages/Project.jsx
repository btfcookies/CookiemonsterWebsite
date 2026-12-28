import { Link, useParams } from 'react-router-dom'
import NotFound from './NotFound.jsx'
import projects from '../data/projects.js'

function Project() {
  const { slug } = useParams()
  const project = projects.find((entry) => entry.slug === slug)
  if (!project) return <NotFound />

  return (
    <main className="page is-detail">
      <Link to="/work" className="back-link link-underline fade-up" style={{ animationDelay: '0.05s' }}>
        ← Back to Projects
      </Link>
      <header className="detail-header">
        <h1 className="page-title fade-up" style={{ animationDelay: '0.1s' }}>{project.name}</h1>
        <p className="detail-subtitle fade-up" style={{ animationDelay: '0.2s' }}>{project.description}</p>
      </header>
      {project.image && (
        <div className="detail-image fade-up" style={{ animationDelay: '0.25s' }}>
          <img src={project.image} alt={project.name} />
        </div>
      )}
      <section className="detail-links fade-up" style={{ animationDelay: '0.3s' }}>
        <h2 className="label-caps">Links</h2>
        <a href={project.link} target="_blank" rel="noopener noreferrer" className="link-underline">
          Visit project →
        </a>
      </section>
    </main>
  )
}

export default Project
