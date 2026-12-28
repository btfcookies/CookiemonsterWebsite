import { Link } from 'react-router-dom'
import blogPosts from '../data/blogPosts.js'
import { excerpt, slugify } from '../data/postText.js'

function Blog() {
  return (
    <main className="page">
      <header className="page-header">
        <p className="label-caps fade-up" style={{ animationDelay: '0.05s' }}>Essays &amp; Notes</p>
        <h1 className="page-title fade-up" style={{ animationDelay: '0.1s' }}>Blog</h1>
      </header>
      <div className="list">
        {blogPosts.map((post, index) => (
          <article
            className="post-preview fade-up"
            style={{ animationDelay: `${0.2 + 0.08 * index}s` }}
            key={post.title}
          >
            <Link to={`/blog/${slugify(post.title)}`}>
              <p className="label-caps">{post.date}</p>
              <h2 className="post-preview-title">{post.title}</h2>
              <p className="post-preview-excerpt">{excerpt(post.text)}</p>
              <span className="link-underline">Read post</span>
            </Link>
          </article>
        ))}
      </div>
    </main>
  )
}

export default Blog
