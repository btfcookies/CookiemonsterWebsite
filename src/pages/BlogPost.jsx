import { Link, useParams } from 'react-router-dom'
import NotFound from './NotFound.jsx'
import blogPosts from '../data/blogPosts.js'
import { slugify } from '../data/postText.js'

/**
 * @typedef {object} BlogImage
 * @property {string} src     Imported asset (from src/assets/...) or a path under public/ such as "/doge.png".
 * @property {string} [caption] Text shown under the image. Optional.
 * @property {string} [alt]     Screen-reader text. Falls back to the caption, then to "".
 */

/**
 * Splits text on //math// segments and wraps each one in a math-styled span.
 * @param {string} text
 */
function renderWithMath(text) {
  return text.split(/\/\/(.+?)\/\//g).map((part, index) =>
    index % 2 === 1 ? (
      <span className="math" key={index}>{part}</span>
    ) : (
      part
    )
  )
}

function BlogPost() {
  const { slug } = useParams()
  const post = blogPosts.find((entry) => slugify(entry.title) === slug)
  if (!post) return <NotFound />

  /** @type {{ title: string, date: string, text: string, images?: BlogImage[] }} */
  const { title, date, text, images = [] } = post

  return (
    <main className="page is-detail">
      <article className="article">
        <Link to="/blog" className="back-link link-underline">← Back to Blog</Link>
        <header className="article-header">
          <p className="label-caps">{date}</p>
          <h1 className="article-title">{title}</h1>
          <div className="article-rule" />
        </header>
        <div className="prose">
          {text.trim().split(/\n{2,}/).map((paragraph, index) => (
            <p key={index}>{renderWithMath(paragraph)}</p>
          ))}
          {images.map((image) => (
            <figure key={image.src}>
              <img src={image.src} alt={image.alt ?? image.caption ?? ''} loading="lazy" />
              {image.caption && <figcaption>{image.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </article>
    </main>
  )
}

export default BlogPost
