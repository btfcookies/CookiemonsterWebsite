import { Link } from 'react-router-dom'
import TableOfContents from '../components/TableOfContents.jsx'

const headings = [
  { id: 'programming', text: 'Programming' },
  { id: 'hardware', text: 'Hardware' },
  { id: 'research', text: 'Research' },
]

export default function Research() {
  return (
    <>
      <TableOfContents headings={headings} />
      <main className="page is-detail has-toc">
        <article className="article">
          <header className="article-header">
            <h1 className="article-title fade-up" style={{ animationDelay: '0.1s' }}>My Work</h1>
            <div className="article-rule" />
          </header>
          <div className="prose fade-up" style={{ animationDelay: '0.2s' }}>
            <p>
              hello there! I'm Lawrence, a student developer trying to do something cool with his life. I have been programming for 4 years, and I have spent 3 of those years as head developer at Eightbit Labs. My main interests in the field of programming are computational physics, reinforcement learning, and probability theory.
            </p>
            <p>
              When I'm not programming, I enjoy building hardware projects, playing quiz bowl, and speedcubing. You can see some of the code for most of my projects on <a href="https://github.com/btfcookies" target="_blank" rel="noopener noreferrer" className="text-link">my Github</a>.
            </p>
            <section>
              <h2 id="programming">Programming</h2>
              <p>I started programming in 4th grade, slowly introducing myself to the world of game development. After a year or so making games, I shifted my focus to web development and machine learning. My current projects include TAD Chat, a student forum with 157 users, and CeCoSUNK, a browser based celestial physics simulator. Both can be viewed <a href="https://github.com/btfcookies/titanic-prediction" target="_blank" rel="noopener noreferrer" className="text-link">here</a>.</p>
              <p>In Febraury 2026, I merged my interests in quiz bowl and coding by making Protoreader, a packet based quiz bowl practice website. I stopped working on this in March 2026, but I am now an active contributor to <a href="https://github.com/qbreader" target="_blank" rel="noopener noreferrer" className="text-link">QBReader</a>, the most widely used quiz bowl practice website. My work on QBReader mainly involves its singleplayer functionality and its packet parser, both of which you can view on Github.</p>
            </section>
            <section>
              <h2 id="hardware">Hardware</h2>
              <p>I started exploring hardware in a computer science class where I built a fully functional slot machine using wood, cardboard, an Arduino, and some LCD screens.</p>
              <p>My current hardware projects include a garden box for brocolli microgreens that knows when the plants need to be watered, and a set of walkie talkies that use LoRa modules to transmit text up to 2 miles.</p>
            </section>
            <section>
              <h2 id="research">Research</h2>
              <p>My research journey started in August 2026, when I found out about a Python library called lightkurve. The library allows for access to NASA's MAST archive. I have used this library to study data from the Kepler and TESS telescopes, specifically data related to the flux of stars.</p>
              <p>I am currently searching for exoplanets using a search algorithm that I wrote in Python. I have also used my own parser for MAST's data, but recently I realized that there was an Astropy subpackage that could do this better. You can read more about my research in my <Link to="/blog" className="text-link">blog</Link></p>
            </section>
          </div>
        </article>
      </main>
    </>
  )
}
