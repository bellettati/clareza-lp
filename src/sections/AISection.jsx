export default function AISection() {
  return (
    <section className="section section--wash" id="ia">
      <div className="wrap ai-grid">
        <div className="reveal">
          <span className="eyebrow">O diferencial</span>
          <h2 className="h2">A IA não espera você errar.</h2>
          <p className="lead">Outros apps são diários do passado: registram o que já aconteceu. A Clareza projeta o seu futuro e age antes.</p>
          <div className="ai-list">
            <div className="ai-item">
              <div className="ico"><svg className="icon" viewBox="0 0 24 24"><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6" /><path d="M10 20a2 2 0 0 0 4 0" /></svg></div>
              <div><h4>Alertas preditivos</h4><p>Avisa antes de você ultrapassar um limite, com dias de antecedência.</p></div>
            </div>
            <div className="ai-item">
              <div className="ico"><svg className="icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg></div>
              <div><h4>Detecção de desperdícios</h4><p>Encontra assinaturas duplicadas e gastos recorrentes que dá para cortar.</p></div>
            </div>
            <div className="ai-item">
              <div className="ico"><svg className="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 3v9l6 4" /></svg></div>
              <div><h4>Regra 50/30/20 automática</h4><p>Distribui sua renda entre necessidades, desejos e poupança — com plano pronto.</p></div>
            </div>
          </div>
        </div>
        <div className="ai-cards reveal">
          <div className="alert warn">
            <div className="ico"><svg className="icon" viewBox="0 0 24 24"><path d="M12 9v4M12 17h.01M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" /></svg></div>
            <div className="txt"><b>Atenção com o Lazer</b><span>Está em 80% do limite e ainda faltam 18 dias para o fim do mês.</span></div>
          </div>
          <div className="alert tip">
            <div className="ico"><svg className="icon" viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z" /></svg></div>
            <div className="txt"><b>Oportunidade de economia</b><span>Você paga 3 streamings diferentes. Cancelar um economiza R$ 480 por ano.</span></div>
          </div>
          <div className="split">
            <div className="lbl">Seu plano do mês — Regra 50/30/20</div>
            <div className="split-bar">
              <i style={{ width: '50%', background: 'var(--brand)' }}></i>
              <i style={{ width: '30%', background: '#6EE7B7' }}></i>
              <i style={{ width: '20%', background: 'var(--warning)' }}></i>
            </div>
            <div className="split-legend">
              <span><span className="k" style={{ background: 'var(--brand)' }}></span>Necessidades 50%</span>
              <span><span className="k" style={{ background: '#6EE7B7' }}></span>Desejos 30%</span>
              <span><span className="k" style={{ background: 'var(--warning)' }}></span>Poupança 20%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
