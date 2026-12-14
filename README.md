# Portfólio — Diego Tavares

Portfólio profissional de Diego Tavares. O conceito central é **“Eu transformo burocracia em sistemas e dados.”**

## Executar localmente

Instale as dependências e inicie o servidor de desenvolvimento:

```sh
npm install
npm run dev
```

Para gerar e conferir a versão estática de produção:

```sh
npm run build
npm run preview
```

O Vite é usado apenas para empacotar as bibliotecas e montar as três páginas HTML para hospedagem estática. A arquitetura da interface continua em HTML, CSS e JavaScript, sem framework de componentes.

A página apresenta sete produtos, soluções corporativas, inteligência artificial aplicada, resultados, método de trabalho e contato. O carrossel e as páginas de sistema mantêm seis demonstrações navegáveis com dados fictícios; Fattor é um case conceitual sem captura de tela ou demonstração interativa.

## Demonstrações

As telas reproduzem localmente os principais módulos e fluxos de cada produto. Os registros exibidos são fictícios; as interações não se conectam aos sistemas originais nem alteram dados reais.

O catálogo pode ser explorado por busca textual ou filtros de área; a tecla `/` leva o foco à busca. O código original dos sistemas, pastas de repositórios e documentos internos não fazem parte deste portfólio.

## Estrutura

- `index.html`, `styles.css`, `app-ui.css`, `professional-sections.css`, `motion-effects.css` e `main.js`: apresentação, carrossel, navegação e seções.
- `ambient-motion.js` e `portfolio-motion.js`: ambiente tsParticles e animações com Motion para rolagem, entradas, transições e interações.
- `package.json`, `package-lock.json`, `vite.config.js` e arquivos `*-entry.js`: dependências e empacotamento das páginas para desenvolvimento e hospedagem estática.
- `portfolio-data.js`: dados do catálogo, cases, competências, resultados e método.
- `systems.html` e `systems.css`: catálogo dos sete produtos e case conceitual do Fattor.
- `demo.html`, `demo.js`, `solicita-demo.js` e `multi-demo.js`: demonstrações locais e interativas dos seis produtos que possuem emulação.
- `robots.txt`, `sitemap.xml` e `favicon.svg`: descoberta e identidade do site.

O sitemap assume a URL padrão de GitHub Pages, `https://diego-tavares.github.io/portfolio/`. Se outro domínio for configurado, atualize o sitemap e defina a URL canônica nas páginas.
