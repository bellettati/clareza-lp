export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <a href="#topo" className="logo"><svg viewBox="0 0 24 24" fill="currentColor" style={{ color: 'var(--brand)' }}><path d="M12 1.5l1.9 6.6 6.6 1.9-6.6 1.9L12 18.5l-1.9-6.6L3.5 10l6.6-1.9z" /></svg>Clareza</a>
        <div className="footer-links">
          <a href="#dor">A dor</a>
          <a href="#solucao">Como funciona</a>
          <a href="#recursos">Recursos</a>
          <a href="#ia">IA</a>
          <a href="#seguranca">Segurança</a>
          <a href="#precos">Preços</a>
        </div>
        <div className="footer-copy">© 2026 Clareza · Inteligência financeira para todos os brasileiros.</div>
      </div>
    </footer>
  )
}
