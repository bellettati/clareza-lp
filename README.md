# Clareza — Landing Page (React + Vite)

Landing page da Clareza convertida de HTML para **React + Vite**, pronta para deploy
estático na Vercel. É uma página única (sem backend), com animações leves de scroll
e o mockup do app no hero.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build de produção

```bash
npm run build    # gera dist/
npm run preview  # serve o build localmente
```

## Deploy na Vercel

1. Suba o projeto para um repositório no GitHub.
2. Em vercel.com → **Add New → Project** → importe o repositório.
3. A Vercel detecta o **Vite** automaticamente (build: `npm run build`, output: `dist`).
4. **Deploy**. Não há variáveis de ambiente.

> Por CLI: `npm i -g vercel` e rode `vercel` na raiz do projeto.

## Estrutura

```
src/
├── main.jsx          # entrada
├── App.jsx           # compõe as seções + scripts de scroll/nav (useEffect)
├── index.css         # estilos (idênticos ao HTML original)
└── sections/         # Nav, Hero, Pain, Solution, Features, AISection,
                      # Security, Pricing, Closing, Footer
```

Os comportamentos do `<script>` original (navbar ao rolar, menu mobile, animações
`.reveal` e preenchimento das barras) foram portados para um `useEffect` em `App.jsx`.
O CSS foi mantido exatamente igual ao da versão HTML.
