import { Link } from 'react-router-dom'

/**
 * Numbered row. `to` links inside the site, `href` links out, neither renders a static row.
 * @param {{ index: number, title: string, description: string, to?: string, href?: string }} props
 */
function ListRow({ index, title, description, to, href }) {
  const isLink = Boolean(to || href)
  const content = (
    <div className="row-inner">
      <span className="row-number label-caps">{String(index + 1).padStart(2, '0')}</span>
      <div className="row-body">
        <h2 className="row-title">{title}</h2>
        <p className="row-description">{description}</p>
      </div>
      {isLink && <span className="row-arrow" aria-hidden="true">→</span>}
    </div>
  )
  const rowProps = { className: 'row fade-up', style: { animationDelay: `${0.2 + 0.08 * index}s` } }

  if (to) return <Link to={to} {...rowProps}>{content}</Link>
  if (href) return <a href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer" {...rowProps}>{content}</a>
  return <div {...rowProps}>{content}</div>
}

export default ListRow
