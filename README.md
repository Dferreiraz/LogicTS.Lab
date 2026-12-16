# 🧪 LogicTS.Lab

**Laboratório de lógica e TypeScript** — 15 módulos de fundamentos e 5 mini-projetos interativos, construídos com **TypeScript puro (Vanilla)** e manipulação nativa do DOM.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white)

---

## Visão geral

O **LogicTS.Lab** é um laboratório de estudos com duas trilhas complementares:

- **`src/fundamentos/`** — trilha pedagógica em 15 módulos, do primeiro "Hello World" a generics, narrowing e classes/POO.
- **`src/projetos/`** — 5 mini-projetos práticos que aplicam os conceitos em aplicações interativas.

Cada página é um HTML real com seu próprio `<title>`, favicon e bundle (arquitetura **Multi-Page App**), sem frameworks de UI.

## Stack técnica

| Ferramenta | Papel |
|---|---|
| **Vanilla TypeScript** | Linguagem, com `strict: true` e `noUncheckedIndexedAccess: true` |
| **Vite** | Dev server e build em **Multi-Page App** com `root: 'src'` |
| **Tailwind CSS v4** | Estilização, via plugin oficial `@tailwindcss/vite` |
| **Lucide Icons** | Ícones |
| **Vercel** | Deploy estático (`vercel.json` com `cleanUrls` e `trailingSlash`) |

Não há React, Vue ou qualquer framework de UI.

---

## Estrutura de pastas

```text
LogicTS.Lab/
├── src/
│   ├── index.html                 # Hub (menu principal) → rota /
│   ├── fundamentos/               # 15 módulos (00 a 14)
│   │   ├── 00-hello-world/
│   │   │   ├── index.html
│   │   │   └── hello_world.ts
│   │   ├── 01-variaveis/
│   │   └── ... 14-classes-poo/
│   ├── projetos/                  # 5 mini-projetos
│   │   ├── analisador/
│   │   ├── batalha/
│   │   ├── clima/
│   │   ├── inventario/
│   │   └── labirinto/
│   └── shared/
│       ├── dom.ts                 # Helpers tipados (getById, qs, createEl)
│       └── styles/
│           └── main.css           # Entrada do Tailwind CSS v4
│
├── public/
│   └── img/                       # Favicons SVG e logos
│
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vercel.json
```

Cada módulo/projeto é independente: `index.html` + seus próprios arquivos `.ts` na mesma pasta.

---

## Fundamentos (15 módulos)

Rotas: `/fundamentos/<slug>/`

| # | Módulo | Slug | Conceito principal |
|---|---|---|---|
| 00 | Hello World | `00-hello-world` | Primeiro código, tipagem do DOM e `addEventListener` |
| 01 | Variáveis | `01-variaveis` | `const`/`let`, anotação explícita e Union literal |
| 02 | Tipos Primitivos | `02-tipos-primitivos` | `string`, `number`, `boolean` e `typeof` |
| 03 | Operadores Lógicos | `03-operadores-logicos` | `&&`, `||`, `!` aplicados a booleanos |
| 04 | Tabela Verdade | `04-tabela-verdade` | Union type `Operador` e avaliação booleana dinâmica |
| 05 | Estruturas Condicionais | `05-estruturas-condicionais` | `if/else`, `switch` e Type Narrowing |
| 06 | Estruturas de Repetição | `06-estruturas-repeticao` | `for`, `while` e `for...of` tipados |
| 07 | Funções | `07-funcoes` | Parâmetros tipados, retorno explícito, valor padrão e `void` |
| 08 | Arrays | `08-arrays` | `filter`/`map`/`reduce` e acesso seguro a índice |
| 09 | Estrutura de Dados | `09-estrutura-dados` | `interface`, `type`, `Omit` e arrays de objetos |
| 10 | Manipulação de DOM | `10-manipulacao-dom` | `createElement`, `dataset`, delegação de eventos e `instanceof` |
| 11 | Consumo de API | `11-consumo-api` | `fetch` com `async/await` e tipagem de respostas JSON |
| 12 | Armazenamento Local | `12-armazenamento-local` | `localStorage`, `JSON.parse/stringify` e helpers genéricos |
| 13 | Generics & Narrowing | `13-generics-narrowing` | Generics `<T>`, discriminated union e narrowing por `status` |
| 14 | Classes & POO | `14-classes-poo` | `class`, `implements`, `private`/`readonly`, getters e encapsulamento |

## Projetos práticos (5)

Rotas: `/projetos/<nome>/`

| Projeto | Rota | Conceitos principais |
|---|---|---|
| **Organizador de Inventário** | `/projetos/inventario/` | Interfaces, Union Types, arrays e `reduce` |
| **Analisador de Texto** | `/projetos/analisador/` | `Map`, regex, ordenação e Top 5 palavras |
| **Simulador de Batalha** | `/projetos/batalha/` | Classes, herança, encapsulamento e lógica de turnos |
| **Gerador de Labirinto** | `/projetos/labirinto/` | Matrizes 2D, geração procedural e CSS Grid |
| **Simulador de Clima** | `/projetos/clima/` | Normalização de dados, estatística e SVG dinâmico |

---

## Como executar localmente

Requer **Node.js** e **npm** instalados.

```bash
npm install          # instala as dependências

npm run dev          # inicia o Vite (dev server com HMR)
npm run build        # typecheck + build de produção em dist/
npm run preview      # prévia do build de produção
npm run typecheck    # apenas a checagem de tipos (tsc --noEmit)
```

Após `npm run dev`, abra a URL exibida no terminal (o hub fica em `/`).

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

## Deploy (Vercel)

O build gera a pasta `dist/`, publicada como site estático. O `vercel.json` define `cleanUrls: true` e `trailingSlash: true`, e o `vite.config.ts` usa `base: './'` com caminhos relativos.

---

## Autor

Desenvolvido por **Davi Ferreira** como parte da jornada de aprendizado em TypeScript e desenvolvimento front-end.
