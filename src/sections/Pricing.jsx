export default function Pricing() {
  return (
    <section className="section" id="precos">
      <div className="wrap">
        <div className="center reveal">
          <span className="eyebrow">Planos</span>
          <h2 className="h2">Comece grátis. Evolua quando quiser.</h2>
          <p className="lead">Sem surpresas, sem letras miúdas. Você só passa para o Premium quando sentir o valor.</p>
        </div>
        <div className="price-grid reveal">
          <div className="plan">
            <div className="plan-name">Clareza Gratuita</div>
            <div className="plan-price">R$ 0</div>
            <div className="plan-desc">O suficiente para começar a organizar sua vida financeira.</div>
            <ul>
              <li><svg className="icon" viewBox="0 0 24 24"><path d="M5 12l4 4 10-11" /></svg>Registro de gastos e entradas</li>
              <li><svg className="icon" viewBox="0 0 24 24"><path d="M5 12l4 4 10-11" /></svg>Teto por categoria e metas básicas</li>
              <li><svg className="icon" viewBox="0 0 24 24"><path d="M5 12l4 4 10-11" /></svg>Até 3 contas simultâneas</li>
              <li className="off"><svg className="icon" viewBox="0 0 24 24"><path d="M6 12h12" /></svg>IA financeira completa</li>
              <li className="off"><svg className="icon" viewBox="0 0 24 24"><path d="M6 12h12" /></svg>Conexão Open Finance</li>
            </ul>
            <a href="#topo" className="btn btn-ghost">Começar grátis</a>
          </div>
          <div className="plan featured">
            <div className="plan-tag">Mais popular</div>
            <div className="plan-name">Clareza Premium</div>
            <div className="plan-price">R$ 14,90<small> /mês</small></div>
            <div className="plan-desc">O poder completo da inteligência financeira ativa.</div>
            <ul>
              <li><svg className="icon" viewBox="0 0 24 24"><path d="M5 12l4 4 10-11" /></svg>Tudo da Gratuita, sem limite de contas</li>
              <li><svg className="icon" viewBox="0 0 24 24"><path d="M5 12l4 4 10-11" /></svg>IA financeira completa e alertas preditivos</li>
              <li><svg className="icon" viewBox="0 0 24 24"><path d="M5 12l4 4 10-11" /></svg>Conexão Open Finance</li>
              <li><svg className="icon" viewBox="0 0 24 24"><path d="M5 12l4 4 10-11" /></svg>Relatórios avançados</li>
              <li><svg className="icon" viewBox="0 0 24 24"><path d="M5 12l4 4 10-11" /></svg>Regra 50/30/20 automática</li>
            </ul>
            <a href="#topo" className="btn btn-primary">Começar com Premium</a>
          </div>
        </div>
        <p className="plan-note reveal">Cancele quando quiser. Em breve: Clareza CNPJ, para MEIs e pequenas empresas.</p>
      </div>
    </section>
  )
}
