import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main className="not-found">
      <h1 className="fade-up" style={{ animationDelay: '0.1s' }}>404</h1>
      <p className="label-caps fade-up" style={{ animationDelay: '0.2s' }}>Page not found</p>
      <Link to="/" className="link-underline fade-up" style={{ animationDelay: '0.3s' }}>← Back to home</Link>
    </main>
  )
}

export default NotFound
