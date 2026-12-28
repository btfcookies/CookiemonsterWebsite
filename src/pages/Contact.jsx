import ListRow from '../components/ListRow.jsx'

const contacts = [
  { name: 'Github', username: 'btfcookies', href: 'https://github.com/btfcookies' },
  { name: 'Discord', username: 'btf_cookies' },
  { name: 'Email', username: 'lawrence@reamus.app', href: 'mailto:lawrence@reamus.app' },
]

function Contact() {
  return (
    <main className="page">
      <header className="page-header">
        <h1 className="page-title fade-up" style={{ animationDelay: '0.1s' }}>Contact Me</h1>
      </header>
      <div className="list">
        {contacts.map((contact, index) => (
          <ListRow
            key={contact.name}
            index={index}
            title={contact.name}
            description={contact.username}
            href={contact.href}
          />
        ))}
      </div>
    </main>
  )
}

export default Contact
