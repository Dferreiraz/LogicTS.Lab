# 🚀 Hello World

<p align="center">
  <strong>Primeiro contato com TypeScript e DOM tipado</strong><br>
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

Primeiro módulo da trilha de fundamentos. Ele conecta um botão a um parágrafo da página e, ao clique, escreve uma saudação na tela — o "Hello World" clássico, mas já com **DOM tipado**.

## 🎯 Objetivos do projeto

- Praticar a seleção tipada de elementos do DOM.
- Verificar a existência dos elementos antes de usar.
- Registrar eventos com `addEventListener`.
- Atualizar a tela com `textContent`.

## ⚙️ Funcionalidades

- [x] Seleção tipada de `#resultado`, `#subtitulo` e `#btn-saudar`.
- [x] Guarda que só registra o evento se todos os elementos existirem.
- [x] Clique no botão escreve "Hello, World!" e um subtítulo.
- [x] Log da mensagem no console.

## 🛠 Tecnologias

- HTML5
- Tailwind CSS v4
- TypeScript (Strict Mode)
- Vite

## 🧩 Camada compartilhada

Este módulo usa apenas `getById` de `src/shared/dom.ts`. Os helpers `qs` e `createEl` não são utilizados aqui.

```ts
import { getById } from '../../shared/dom';

const botao = getById<HTMLButtonElement>('btn-saudar');
```

O CSS vem de `src/shared/styles/main.css` (entrada do Tailwind v4).

## 🚀 Como executar o projeto

```bash
git clone https://github.com/Dferreiraz/LogicTS.Lab.git
cd LogicTS.Lab
npm install
npm run dev
```

O Vite sobe o laboratório e disponibiliza a página do módulo pelo hub.

## 📂 Estrutura do projeto

```text
00-hello-world/
├── index.html
├── hello_world.ts
└── README.md
```

## 🧠 Conceitos praticados

### TypeScript e DOM

- `const` com tipo inferido a partir do generics de `getById<HTMLButtonElement>`.
- Tipos do DOM (`HTMLButtonElement`, `HTMLParagraphElement`).
- Guarda de nulabilidade (`if (resultado && subtitulo && botao)`).
- `addEventListener` e `textContent`.

### Desenvolvimento Front-End

- Estrutura HTML5 com ids usados pelo script.
- Estilização com Tailwind CSS.
- Interatividade no clique do botão.

## 👨‍💻 Autor

**Davi Roberto de Almeida Ferreira**

[![GitHub](https://img.shields.io/badge/GitHub-Dferreiraz-181717?style=flat&logo=github&logoColor=white)](https://github.com/Dferreiraz)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Davi%20Ferreira-0077B5?style=flat&logo=linkedin&logoColor=white)](https://br.linkedin.com/in/davirobertoferreira)

Parte do [LogicTS.Lab](../../../README.md).
