# Portfólio em Angular: onde colar cada arquivo

Testado num projeto Angular 22 novo (a mesma versão do seu repositório `portfolio`): compila com `ng build` e roda sem erros.

## 1. Instale as bibliotecas

No terminal do VS Code, dentro da pasta do projeto:

```bash
npm install three gsap lenis
```

```bash
npm install -D @types/three
```

## 2. Cole os arquivos (substituindo os que já existem)

| Arquivo desta pasta | Onde colar no seu projeto |
|---|---|
| `src/index.html` | `src/index.html` |
| `src/styles.css` | `src/styles.css` |
| `src/app/app.component.html` | `src/app/app.component.html` |
| `src/app/app.component.ts` | `src/app/app.component.ts` |
| `src/app/motion.ts` | `src/app/motion.ts` (arquivo novo) |
| `src/app/scene.ts` | `src/app/scene.ts` (arquivo novo) |
| `public/assets/icons/*.svg` | `public/assets/icons/` |
| `public/img/*.jpg` | `public/img/` |
| `public/favicon.svg` e `public/share.jpg` | `public/` |

- Deixe o `src/app/app.component.css` vazio (os estilos estão todos em `src/styles.css`).
- O `src/main.ts` e o `src/app/app.config.ts` não mudam.
- Os componentes antigos (como `background-balls`) deixam de ser usados. Você pode apagar depois, se quiser.
- Os botões de currículo apontam para os PDFs que já estão publicados (`giovannacmc.github.io/portfolio/CV_Giovanna_Carolina.pdf` e `..._EN.pdf`). Mantenha esses arquivos no seu projeto.

## 3. Ajuste o limite de tamanho (o Three.js é grande)

No `angular.json`, em `"budgets"` do tipo `"initial"`, troque para:

```json
"maximumWarning": "1.5mb",
"maximumError": "2mb"
```

Sem isso o `ng build` mostra um aviso (a página tem cerca de 960 kB, ou 230 kB comprimida).

## 4. Rode e publique

```bash
ng serve
```

Para o GitHub Pages do repositório `portfolio`:

```bash
ng build --base-href /portfolio/
```

## Como o código está organizado

- `app.component.html`: a página inteira (as chaves `{ }` e o `@` aparecem como `&#123;`, `&#125;` e `&#64;` porque o Angular exige isso no HTML).
- `app.component.ts`: chama as duas funções abaixo assim que a página aparece no navegador.
- `scene.ts`: o fundo fluido colorido (Three.js).
- `motion.ts`: idioma PT/EN, modo claro/escuro, menu do celular, animações (GSAP), rolagem suave (Lenis), órbita das tecnologias, cursor e botões magnéticos.
- `index.html`: fontes (Bricolage Grotesque, Figtree, Geist Mono) e o script que aplica o tema salvo antes da página aparecer.
