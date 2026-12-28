import { useEffect, useRef, useState } from 'react'

/** @param {{ headings: { id: string, text: string }[] }} props `headings` must be a stable array. */
function TableOfContents({ headings }) {
  const [activeId, setActiveId] = useState(headings[0].id)
  const [marker, setMarker] = useState({ top: 0, height: 0 })
  const items = useRef([])

  useEffect(() => {
    const handleScroll = () => {
      const current = headings.findLast(
        (heading) => document.getElementById(heading.id).getBoundingClientRect().top <= 150
      )
      setActiveId((current ?? headings[0]).id)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [headings])

  useEffect(() => {
    const item = items.current[headings.findIndex((heading) => heading.id === activeId)]
    setMarker({ top: item.offsetTop, height: item.offsetHeight })
  }, [activeId, headings])

  return (
    <nav className="toc" aria-label="Table of contents">
      <div className="toc-rail">
        <div className="toc-marker" style={marker} />
      </div>
      <ul>
        {headings.map((heading, index) => (
          <li key={heading.id} ref={(element) => { items.current[index] = element }}>
            <button
              type="button"
              aria-current={heading.id === activeId ? 'location' : undefined}
              onClick={() => document.getElementById(heading.id).scrollIntoView({ behavior: 'smooth' })}
            >
              {heading.text}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default TableOfContents
