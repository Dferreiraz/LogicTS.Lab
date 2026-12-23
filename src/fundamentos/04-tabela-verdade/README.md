# 🧮 Tabela Verdade

<p align="center">
  <strong>Avaliação dinâmica de AND e OR</strong><br>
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

Monta a tabela verdade de um operador lógico escolhido pelo usuário e destaca a linha correspondente aos valores atuais de A e B.

## 🎯 Objetivos do projeto

- Restringir o operador com Union type (`"AND" | "OR"`).
- Avaliar expressões booleanas dinamicamente.
- Manipular células e linhas de uma tabela via DOM.

## ⚙️ Funcionalidades

- [x] Select `#select-operador` (AND/OR) e checkboxes `#input-a` / `#input-b`.
- [x] Saídas `#saida-expressao` e `#saida-resultado`.
- [x] Cabeçalho dinâmico `#cabecalho-operador`.
- [x] Tabela completa preenchida em `#linha-tt`, `#linha-tf`, `#linha-ft`, `#linha-ff` com células `#res-*`.
- [x] Destaque da linha ativa com `classList`.
- [x] Atualização em `change` de cada controle.

## 🛠 Tecnologias

- HTML5
- Tailwind CSS v4
- TypeScript (Strict Mode)
- Vite

## 🧩 Camada compartilhada

Usa `getById` de `src/shared/dom.ts`; `qs` e `createEl` não são utilizados.

```ts
import { getById } from '../../shared/dom';

const selectOperador = getById<HTMLSelectElement>('select-operador');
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
04-tabela-verdade/
├── index.html
├── tabela_verdade.ts
└── README.md
```

## 🧠 Conceitos praticados

### TypeScript e DOM

- `type Operador = "AND" | "OR"`.
- Função `avaliar(a, b, op)` com retorno `boolean`.
- Casting controlado `as Operador`.
- Tipagem de `HTMLTableRowElement` e `HTMLTableCellElement`.

### Desenvolvimento Front-End

- Tabela HTML semântica.
- Atualização reativa a eventos `change`.
- Feedback visual por cor.

## 👨‍💻 Autor

**Davi Roberto de Almeida Ferreira**

[![GitHub](https://img.shields.io/badge/GitHub-Dferreiraz-181717?style=flat&logo=github&logoColor=white)](https://github.com/Dferreiraz)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Davi%20Ferreira-0077B5?style=flat&logo=linkedin&logoColor=white)](https://br.linkedin.com/in/davirobertoferreira)

Parte do [LogicTS.Lab](../../../README.md).
