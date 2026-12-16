# 🧪 LogicTS.Lab

**Laboratório de lógica e TypeScript** — fundamentos, desafios e mini-projetos interativos construídos com TypeScript puro e manipulação nativa de DOM.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)

---

## Sobre o projeto

O **LogicTS.Lab** reúne duas trilhas complementares:

- **`src/fundamentos/`** — uma trilha pedagógica de fundamentos de lógica e TypeScript (variáveis, tipos, operadores, condicionais, loops, funções, arrays, estruturas de dados, DOM, consumo de API e `localStorage`), pensada para ser escrita manualmente, módulo a módulo.
- **`src/projetos/`** — cinco mini-projetos práticos que aplicam esses conceitos em aplicações interativas.

O foco é **TypeScript puro**: sem frameworks de UI, usando o DOM nativo, com tipagem estrita e sem etapa manual de transpilação.

---

## Stack e ferramentas

| Ferramenta | Papel |
|---|---|
| **Vite** | Dev server e build em modo **Multi-Page App (MPA)** |
| **TypeScript** | Linguagem e tipagem estrita |
| **Tailwind CSS v4** | Estilização, via plugin oficial `@tailwindcss/vite` |
| **Lucide** | Ícones (CDN) |

Não há React, Vue ou qualquer framework de UI.

---

## Estrutura do projeto

```text
LogicTS.Lab/
├── index.html                     # Hub: menu principal
├── package.json
├── tsconfig.json
├── vite.config.ts                 # Entradas do MPA + plugin do Tailwind
│
├── public/
│   └── img/                       # Logos e recursos estáticos
│
└── src/
    ├── shared/
    │   ├── dom.ts                 # Helpers tipados de DOM (getById, qs, createEl)
    │   └── styles/
    │       └── main.css           # Entrada do Tailwind CSS v4
    │
    ├── fundamentos/               # Trilha de fundamentos (em construção)
    │   └── .gitkeep
    │
    └── projetos/
        ├── analisador/            # index.html + main.ts + types.ts
        ├── batalha/               # classes, herança e motor de turnos
        ├── clima/                 # processamento de dados + gráfico SVG
        ├── inventario/            # interfaces, union types e arrays
        └── labirinto/             # matrizes 2D e geração procedural
```

Cada projeto é independente: tem seu próprio `index.html` e seus módulos `.ts` na raiz da pasta, sem subpastas `src/ts` ou cópias manuais em `.js`.

---

## Projetos

| Projeto | Conceitos principais |
|---|---|
| **Organizador de Inventário** | Interfaces, Union Types, arrays e validação |
| **Analisador de Texto** | `Map`, regex, ordenação e transformação de dados |
| **Simulador de Batalha** | Classes, herança, encapsulamento e lógica de turnos |
| **Gerador de Labirinto** | Matrizes 2D, geração procedural e CSS Grid |
| **Simulador de Clima** | Normalização, estatística e SVG dinâmico |

---

## Comandos

```bash
npm install          # instala as dependências

npm run dev          # inicia o Vite (dev server com HMR)
npm run build        # typecheck + build de produção em dist/
npm run preview      # prévia do build de produção
npm run typecheck    # apenas a checagem de tipos (tsc --noEmit)
```

---

## TypeScript estrito

O `tsconfig.json` mantém o modo mais rigoroso possível:

- `strict: true`
- `noUncheckedIndexedAccess` — acesso a índices retorna `T | undefined`
- `noImplicitReturns`
- `verbatimModuleSyntax` — exige `import type` para importações de tipos
- `noUnusedLocals` / `noUnusedParameters`
- `noFallthroughCasesInSwitch`
- `forceConsistentCasingInFileNames`

O build só passa se `tsc --noEmit` não encontrar nenhum erro.

---

## Deploy (GitHub Pages)

`vite.config.ts` usa `base: './'`, então os caminhos gerados no `dist/` são relativos e funcionam em qualquer subpasta do GitHub Pages. Basta publicar o conteúdo de `dist/` após `npm run build`.

---

## Autor

Desenvolvido por **Davi Ferreira** como parte da jornada de aprendizado em TypeScript e desenvolvimento front-end.
