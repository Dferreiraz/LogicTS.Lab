# 🔤 Variáveis

<p align="center">
  <strong>Inferência, anotação explícita e Union literais</strong><br>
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

Módulo sobre declaração de variáveis em TypeScript: quando deixar o tipo ser inferido, quando anotar explicitamente e como restringir uma variável a valores específicos com **Union literais**.

## 🎯 Objetivos do projeto

- Diferenciar `const` e `let`.
- Praticar anotação explícita (`string`, `number`).
- Usar Union literal (`"pendente" | "concluido"`) como estado.
- Validar entradas do usuário antes de atribuir.

## ⚙️ Funcionalidades

- [x] Leitura tipada de `#input-nome`, `#input-idade`, `#btn-processar`.
- [x] Variáveis `nomeUsuario`, `idadeUsuario` e `statusCadastro`.
- [x] Validação de nome e idade antes de atualizar o perfil.
- [x] Exibição do perfil e do status em parágrafos separados.
- [x] `console.log` do objeto de estado.

## 🛠 Tecnologias

- HTML5
- Tailwind CSS v4
- TypeScript (Strict Mode)
- Vite

## 🧩 Camada compartilhada

Usa `getById` de `src/shared/dom.ts`; `qs` e `createEl` não são utilizados.

```ts
import { getById } from '../../shared/dom';

const inputNome = getById<HTMLInputElement>('input-nome');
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
01-variaveis/
├── index.html
├── variaveis.ts
└── README.md
```

## 🧠 Conceitos praticados

### TypeScript e DOM

- `let` com anotação explícita e `const` inferido.
- Union literal como estado (`"pendente" | "concluido"`).
- Tipagem de entradas (`HTMLInputElement`, `HTMLButtonElement`).
- Guarda de existência dos elementos antes do evento.

### Desenvolvimento Front-End

- Formulário simples de perfil.
- Atualização dinâmica de texto no DOM.
- Feedback ao usuário para dados inválidos.

## 👨‍💻 Autor

**Davi Roberto de Almeida Ferreira**

[![GitHub](https://img.shields.io/badge/GitHub-Dferreiraz-181717?style=flat&logo=github&logoColor=white)](https://github.com/Dferreiraz)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Davi%20Ferreira-0077B5?style=flat&logo=linkedin&logoColor=white)](https://br.linkedin.com/in/davirobertoferreira)

Parte do [LogicTS.Lab](../../../README.md).
