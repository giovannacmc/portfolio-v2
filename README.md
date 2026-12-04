<h1 align="center">Giovanna Carolina · Portfólio</h1>

<p align="center">
  Portfólio pessoal de desenvolvedora Front-End em formação, feito em Angular com efeito de vidro líquido, fundo fluido em WebGL e animações de rolagem.
</p>

<p align="center">
  <img alt="Angular" src="https://img.shields.io/badge/Angular-22-dd0031?logo=angular&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white">
  <img alt="Three.js" src="https://img.shields.io/badge/Three.js-000000?logo=threedotjs&logoColor=white">
  <img alt="GSAP" src="https://img.shields.io/badge/GSAP-88ce02?logo=greensock&logoColor=black">
  <img alt="Idiomas" src="https://img.shields.io/badge/idiomas-PT%20%7C%20EN-d1336b">
</p>

<p align="center">
  <a href="https://portfoliov2-coral-gamma.vercel.app"><strong>🔗 Ver o site online</strong></a>
</p>

<p align="center">
  <img src="docs/preview-claro.jpg" alt="Página inicial do portfólio no modo claro" width="860">
</p>

## Sobre

Site no ar: **[portfoliov2-coral-gamma.vercel.app](https://portfoliov2-coral-gamma.vercel.app)**


Portfólio que reúne minha formação, as tecnologias que uso, minha experiência profissional, projetos e certificações. A proposta visual combina vidro líquido, cores em degradê rosa e azul e animações que acompanham a rolagem da página.

## Funcionalidades

- **Português e inglês**, com troca instantânea e o idioma salvo no navegador
- **Modo claro e escuro**, seguindo o sistema na primeira visita
- **Currículo em PDF** nos dois idiomas
- **Fundo fluido em WebGL** (Three.js) que reage ao mouse
- **Editor de código animado** no topo, com as tecnologias girando em órbita 3D
- **Animações de rolagem** com GSAP e ScrollTrigger: textos em cascata, palavras que se acendem, seção de tecnologias com rolagem horizontal e cargos que se pintam de rosa
- **Rolagem suave** com Lenis, cursor personalizado e botões magnéticos
- **Responsivo**, com menu próprio para celular
- **Acessível:** navegação por teclado, textos alternativos e versão sem animações para quem ativa "reduzir movimento" no sistema

<p align="center">
  <img src="docs/preview-escuro.jpg" alt="Página inicial no modo escuro" width="860">
</p>

## Seções

| Seção | Conteúdo |
|---|---|
| Início | Apresentação, currículo e links |
| Sobre mim | Trajetória, formação, idiomas e interesses fora do código |
| Tecnologias | Front-End, bibliotecas, dados e IA, qualidade, ferramentas e o que estou estudando |
| Experiência | Atendimento e suporte técnico, análise de fraudes e estágio em tecnologia |
| Projetos | [AutoStore AI](https://github.com/giovannacmc/autostore-ai), [Sucaria Pitaya](https://github.com/giovannacmc/sucaria-pitaya) e [NEKOBUS](https://github.com/giovannacmc/NEKOBUS) |
| Certificações | EF SET (inglês C2) e cursos em andamento |
| Contato | E-mail, LinkedIn, GitHub e currículo |

## Tecnologias

- [Angular 22](https://angular.dev) com componentes standalone, um por seção
- TypeScript, HTML5 e CSS3 (variáveis, Grid, Flexbox, `backdrop-filter` e filtros SVG)
- [Three.js](https://threejs.org) para o fundo em WebGL
- [GSAP](https://gsap.com) e ScrollTrigger para as animações
- [Lenis](https://lenis.darkroom.engineering) para a rolagem suave
- Fontes Bricolage Grotesque, Figtree e Geist Mono

## Como rodar

Pré-requisito: Node.js 22 ou mais novo.

```bash
git clone https://github.com/giovannacmc/portfolio-v2.git
cd portfolio-v2
npm install
npm start
```

Abra http://localhost:4200 no navegador.

Para gerar a versão de produção:

```bash
npm run build
```

Os arquivos ficam em `dist/portfolio/browser`.

## Estrutura

```
src/
├── index.html                 fontes e tema salvo antes da página carregar
├── styles.css                 importa os arquivos de estilo
├── styles/                    um CSS por parte do site (cores, vidro, cada seção...)
└── app/
    ├── app.component.html     monta a página com os componentes
    ├── app.component.ts       inicia o fundo e as animações
    ├── components/            navbar, inicio, sobre, tecnologias, experiencia,
    │                          projetos, certificacoes e contato
    ├── motion.ts              idiomas, tema, menu, animações e rolagem
    └── scene.ts               fundo fluido em WebGL
public/
├── assets/icons/              ícones das tecnologias
├── img/                       capturas dos projetos
└── CV_*.pdf                   currículos em português e inglês
```

## Deploy

Publicado na [Vercel](https://vercel.com) com:

- **Build Command:** `npm run build`
- **Output Directory:** `dist/portfolio/browser`

## Contato

- LinkedIn: [giovannacarolinacamargo](https://www.linkedin.com/in/giovannacarolinacamargo)
- GitHub: [@giovannacmc](https://github.com/giovannacmc)

---

Os nomes e logos das tecnologias pertencem aos seus donos. Ícones do conjunto [SVG Logos](https://github.com/gilbarbara/logos) (CC0).
