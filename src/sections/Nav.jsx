export default function Nav() {
  return (
    <nav className="nav" id="nav">
      <div className="nav-inner">
        <a href="#topo" className="logo"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.5l1.9 6.6 6.6 1.9-6.6 1.9L12 18.5l-1.9-6.6L3.5 10l6.6-1.9z" /></svg>Clareza</a>
        <ul className="nav-links">
          <li><a href="#dor">A dor</a></li>
          <li><a href="#solucao">Como funciona</a></li>
          <li><a href="#recursos">Recursos</a></li>
          <li><a href="#ia">IA</a></li>
          <li><a href="#precos">Preços</a></li>
        </ul>
        <div className="nav-right">
          <a href="#precos" className="nav-login">Entrar</a>
          <a href="#precos" className="btn btn-primary" style={{ padding: '.65rem 1.2rem' }}>Criar conta grátis</a>
        </div>
        <button className="nav-toggle" id="navToggle" aria-label="Abrir menu">
          <svg className="icon" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
      </div>
    </nav>
  )
}
