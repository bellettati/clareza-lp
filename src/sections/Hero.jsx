export default function Hero() {
  return (
    <header className="hero" id="topo">
      <div className="wrap hero-grid">
        <div className="hero-content">
          <span className="badge"><span className="dot"></span>Assessor financeiro pessoal</span>
          <h1>Veja para onde seu dinheiro vai — e o que fazer com ele.</h1>
          <p>A Clareza traduz sua vida financeira em decisões simples. Menos de 20 segundos depois do salário cair, você já sabe o próximo passo. Sem planilhas, sem jargão.</p>
          <div className="hero-cta">
            <a href="#precos" className="btn btn-primary">Criar conta grátis <svg className="icon" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
            <a href="#solucao" className="btn btn-ghost">Ver como funciona</a>
          </div>
          <p className="hero-trust"><svg className="icon" viewBox="0 0 24 24"><path d="M5 12l4 4 10-11" /></svg>Grátis para começar · Sem cartão de crédito</p>
        </div>

        <div className="phone-stage">
          <div className="phone">
            <div className="phone-screen">
              <div className="ph-top">
                <div>
                  <div className="ph-hi">Boa noite,</div>
                  <div className="ph-name">Maria</div>
                </div>
                <div className="ph-bell"><svg className="icon" viewBox="0 0 24 24"><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6" /><path d="M10 20a2 2 0 0 0 4 0" /></svg></div>
              </div>
              <div className="ph-body">
                <div className="ph-balance">
                  <div className="l">Saldo disponível</div>
                  <div className="v">R$ 4.280</div>
                  <div className="s"><svg className="icon" viewBox="0 0 24 24" style={{ width: '13px', height: '13px', stroke: '#fff' }}><path d="M5 12l4 4 10-11" /></svg>Você está no verde este mês</div>
                </div>
                <div className="ph-sect">Tetos do mês</div>
                <div className="bars" id="phoneBars">
                  <div className="bar">
                    <div className="bar-head"><span className="nm">Moradia</span><span className="pc">55%</span></div>
                    <div className="bar-track"><div className="bar-fill f-ok" style={{ '--w': '55%' }}></div></div>
                  </div>
                  <div className="bar">
                    <div className="bar-head"><span className="nm">Lazer</span><span className="pc">82%</span></div>
                    <div className="bar-track"><div className="bar-fill f-warn" style={{ '--w': '82%' }}></div></div>
                  </div>
                  <div className="bar">
                    <div className="bar-head"><span className="nm">Cartão</span><span className="pc">96%</span></div>
                    <div className="bar-track"><div className="bar-fill f-bad" style={{ '--w': '96%' }}></div></div>
                  </div>
                </div>
                <div className="ph-tip"><svg className="icon" viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z" /></svg>Cancelar 1 dos 3 streamings economiza R$ 480 por ano.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
