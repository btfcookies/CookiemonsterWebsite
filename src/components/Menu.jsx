import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigationType } from 'react-router-dom'

const pages = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Projects' },
  { to: '/research', label: 'My Work' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

const elsewhere = [
  { href: 'https://github.com/btfcookies', label: 'Github' },
  { href: 'mailto:lawrence@reamus.app', label: 'Email' },
]

// App keys this component by pathname, so every page change mounts a closed menu.
function Menu() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  // After a menu navigation the button starts as a white X and morphs back.
  const [isClosing, setIsClosing] = useState(
    () => navigationType !== 'POP' && location.state?.fromMenu === true
  )

  useEffect(() => {
    if (!isClosing) return
    const timer = setTimeout(() => setIsClosing(false), 50)
    return () => clearTimeout(timer)
  }, [isClosing])

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return (
    <>
      <div className={`topbar${isScrolled && !isOpen ? ' is-visible' : ''}`} />
      <button
        type="button"
        className={`menu-button${isOpen || isClosing ? ' is-open' : ''}`}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span />
        <span />
      </button>
      <div className={`menu-overlay${isOpen ? ' is-open' : ''}`} inert={!isOpen}>
        <div className="menu-content">
          <nav className="menu-pages">
            {pages.map((page, index) => (
              <Link
                key={page.to}
                to={page.to}
                state={{ fromMenu: true }}
                style={{ animationDelay: `${0.3 + 0.1 * index}s` }}
                onClick={(event) => {
                  if (page.to !== location.pathname) return
                  event.preventDefault()
                  setIsOpen(false)
                }}
              >
                <span>{page.label}</span>
              </Link>
            ))}
          </nav>
          <div className="menu-elsewhere">
            <span className="label-caps">Elsewhere</span>
            {elsewhere.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Menu
