function Home() {
  return (
    <main className="home">
      <div className="home-hero">
        <img src="/doge.png" alt="Profile" className="home-avatar scale-in" style={{ animationDelay: '0.15s' }} />
        <div className="home-intro">
          <h1 className="home-name fade-up" style={{ animationDelay: '0.2s' }}>Lawrence Tong</h1>
          <p className="home-subtitle fade-up" style={{ animationDelay: '0.4s' }}>Student + Fullstack Dev</p>
        </div>
      </div>
      <footer className="home-footer">© 2026 Lawrence Tong</footer>
    </main>
  )
}

export default Home
