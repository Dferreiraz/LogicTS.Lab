# 🗂️ Arrays

<p align="center">
  <strong><code>filter</code>, <code>map</code>, <code>reduce</code> e acesso seguro a índice</strong><br>
  <em>Front-End • TypeScript • Projeto de estudo</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Status-Conclu%C3%ADdo-brightgreen" alt="Status">
</p>

<p align="center">
  <a href="#-sobre-o-projeto">Sobre</a> •
  <a href="#-funcionalidades">Funcionalidades</a> •
  <a href="#-como-executar-o-projeto">Como executar</a> •
  <a href="#-tecnologias">Tecnologias</a> •
  <a href="#-estrutura-do-projeto">Estrutura</a> •
  <a href="#-conceitos-praticados">Aprendizados</a> •
  <a href="#-autor">Autor</a>
</p>

---

## 💻 Sobre o projeto

Lista de notas manipulável: adiciona, limpa e resume os dados com métodos funcionais de array, incluindo o cuidado com índices possivelmente indefinidos.

## 🎯 Objetivos do projeto

- Encadear `filter` e `map`.
- Somar com `reduce` tipado.
- Lidar com `number | undefined` no acesso a índice.

## ⚙️ Funcionalidades

- [x] Lista inicial de notas e `#input-nota`.
- [x] Botões `#btn-adicionar` e `#btn-limpar`.
- [x] Saídas `#saida-lista`, `#saida-aprovadas`, `#saida-media`, `#saida-primeira`.
- [x] Filtro de aprovadas (>= 7) e média geral.
- [x] Acesso seguro à primeira nota com `??`.

## 🛠 Tecnologias

- HTML5
- Tailwind CSS v4
- TypeScript (Strict Mode)
- Vite

## 🧩 Camada compartilhada

Usa `getById` de `src/shared/dom.ts`; `qs` e `createEl` não são utilizados.

```ts
import { getById } from '../../shared/dom';

const btnAdicionar = getById<HTMLButtonElement>('btn-adicionar');
```

## 🚀 Como executar o projeto

```bash
git clone https://github.com/Dferreiraz/LogicTS.Lab.git
cd LogicTS.Lab
npm install
npm run dev
```

## 📂 Estrutura do projeto

```text
08-arrays/
├── index.html
├── arrays.ts
└── README.md
```

## 🧠 Conceitos praticados

### TypeScript e DOM

- `number[]` mutável.
- Tipagem do retorno de `filter`/`map`.
- `reduce<number>` com valor inicial.
- `notas[0]` como `number | undefined` sob `noUncheckedIndexedAccess`.

### Desenvolvimento Front-End

- Entrada numérica validada (0–10).
- Renderização de listas como texto.
- Estado vazio tratado explicitamente.

## 👨‍💻 Autor

**Davi Roberto de Almeida Ferreira**

[![GitHub](https://img.shields.io/badge/GitHub-Dferreiraz-181717?style=flat&logo=github&logoColor=white)](https://github.com/Dferreiraz)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Davi%20Ferreira-0077B5?style=flat&logo=linkedin&logoColor=white)](https://br.linkedin.com/in/davirobertoferreira)

Parte do [LogicTS.Lab](../../../README.md).
