export default function Security() {
  return (
    <section className="section section--white" id="seguranca">
      <div className="wrap">
        <div className="reveal">
          <span className="eyebrow">Segurança</span>
          <h2 className="h2">Seus dados, protegidos como no banco.</h2>
          <p className="lead">O seu dinheiro e as suas informações merecem o nível mais alto de proteção.</p>
        </div>
        <div className="sec-grid stagger reveal">
          <div className="sec">
            <div className="sec-ico"><svg className="icon" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg></div>
            <h4>Criptografia de nível bancário</h4>
            <p>Seus dados são protegidos em trânsito e em repouso com os padrões mais altos.</p>
          </div>
          <div className="sec">
            <div className="sec-ico"><svg className="icon" viewBox="0 0 24 24"><path d="M3 3l18 18" /><path d="M10.6 5.1A9 9 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-2.2 3.2M6.7 6.7A17 17 0 0 0 2 12s3.5 7 10 7a9 9 0 0 0 3.3-.6" /></svg></div>
            <h4>Privacidade em primeiro lugar</h4>
            <p>Seus dados são seus. Nunca vendemos nem compartilhamos suas informações.</p>
          </div>
          <div className="sec">
            <div className="sec-ico"><svg className="icon" viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 13.7-5.7L20 8" /><path d="M20 4v4h-4" /><path d="M20 12a8 8 0 0 1-13.7 5.7L4 16" /><path d="M4 20v-4h4" /></svg></div>
            <h4>Open Finance seguro</h4>
            <p>Conexão com bancos e cartões pelo padrão regulado pelo Banco Central.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
