export default function Features() {
  return (
    <section className="section" id="recursos">
      <div className="wrap">
        <div className="reveal">
          <span className="eyebrow">Recursos</span>
          <h2 className="h2">Tudo num só lugar, sem complicação.</h2>
          <p className="lead">Ferramentas poderosas com interface simples. Controle total das finanças sem jargão técnico.</p>
        </div>
        <div className="feat-grid stagger reveal">
          <div className="feat">
            <div className="feat-ico"><svg className="icon" viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="5" rx="1.5" /><rect x="13" y="10" width="8" height="11" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /></svg></div>
            <h4>Painel geral</h4>
            <p>Receita, gastos, saldo real e evolução do mês numa interface amigável.</p>
          </div>
          <div className="feat">
            <div className="feat-ico"><svg className="icon" viewBox="0 0 24 24"><path d="M3 3v18h18" /><rect x="6.5" y="12" width="3" height="6" /><rect x="11.5" y="8" width="3" height="10" /><rect x="16.5" y="5" width="3" height="13" /></svg></div>
            <h4>Teto de gastos</h4>
            <p>Barras que mudam de cor conforme você se aproxima do limite definido.</p>
            <div className="mini-bars">
              <div className="mb"><i className="f-ok" style={{ width: '50%' }}></i></div>
              <div className="mb"><i className="f-warn" style={{ width: '78%' }}></i></div>
              <div className="mb"><i className="f-bad" style={{ width: '95%' }}></i></div>
            </div>
          </div>
          <div className="feat">
            <div className="feat-ico"><svg className="icon" viewBox="0 0 24 24"><path d="M12 3v2" /><path d="M3.5 12a8.5 8.5 0 0 1 17 0z" /><path d="M12 12v6a2 2 0 0 1-4 0" /></svg></div>
            <h4>Reserva de emergência</h4>
            <p>Calcule seu colchão ideal e acompanhe os aportes até bater 100% da meta.</p>
          </div>
          <div className="feat">
            <div className="feat-ico"><svg className="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /></svg></div>
            <h4>Metas financeiras</h4>
            <p>Viagem, carro ou estudo: defina o objetivo, o prazo e acompanhe o progresso.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
