# 🧱 Manipulação de DOM

<p align="center">
  <strong>Criando elementos, delegando eventos e estreitando tipos</strong><br>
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

Lista de tarefas que cria elementos do zero, usa `dataset` para identificar ações e trata cliques por **delegação de eventos** em um único listener.

## 🎯 Objetivos do projeto

- Criar e aninhar elementos com `createElement`/`append`.
- Identificar ações via `dataset`.
- Delegar eventos no container e estreitar o alvo com `instanceof`.

## ⚙️ Funcionalidades

- [x] Formulário `#form-tarefa` e input `#input-tarefa`.
- [x] Lista `#lista-tarefas` e contador `#contador-tarefas`.
- [x] Criação de item com botões "Concluir" e "Remover".
- [x] Delegação de clique com `closest("li")`.
- [x] Concluir alterna `line-through`; remover exclui o item.
- [x] Contador atualizado a cada mudança.

## 🛠 Tecnologias

- HTML5
- Tailwind CSS v4
- TypeScript (Strict Mode)
- Vite

## 🧩 Camada compartilhada

Usa `getById` de `src/shared/dom.ts`; `qs` e `createEl` não são utilizados neste módulo.

```ts
import { getById } from '../../shared/dom';

const listaTarefas = getById<HTMLUListElement>('lista-tarefas');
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
10-manipulacao-dom/
├── index.html
├── manipulacao_dom.ts
└── README.md
```

## 🧠 Conceitos praticados

### TypeScript e DOM

- Tipagem de `HTMLFormElement`, `HTMLUListElement`, `HTMLLIElement`.
- `event.target` como `EventTarget | null` e narrowing com `instanceof HTMLButtonElement`.
- `dataset.acao` tipado como `string | undefined`.
- Eventos `SubmitEvent` e `MouseEvent`.

### Desenvolvimento Front-End

- Construção dinâmica de nós.
- Delegação de eventos.
- `classList.toggle` e `remove`.
- Contador derivado de `children.length`.

## 👨‍💻 Autor

**Davi Roberto de Almeida Ferreira**

[![GitHub](https://img.shields.io/badge/GitHub-Dferreiraz-181717?style=flat&logo=github&logoColor=white)](https://github.com/Dferreiraz)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Davi%20Ferreira-0077B5?style=flat&logo=linkedin&logoColor=white)](https://br.linkedin.com/in/davirobertoferreira)

Parte do [LogicTS.Lab](../../../README.md).
