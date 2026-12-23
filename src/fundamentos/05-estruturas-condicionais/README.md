# 🚦 Estruturas Condicionais

<p align="center">
  <strong><code>if/else</code>, <code>switch</code> e Type Narrowing</strong><br>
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

Calcula uma "patente" a partir de XP com `if/else` encadeado e uma permissão a partir de um perfil com `switch` tipado.

## 🎯 Objetivos do projeto

- Encadear condições com `if/else if/else`.
- Usar `switch` sobre uma Union de strings.
- Perceber o narrowing que o `switch` fornece.

## ⚙️ Funcionalidades

- [x] Input `#input-xp`, select `#select-perfil` e botão `#btn-avaliar`.
- [x] Patente: inválido / iniciante / intermediário / mestre.
- [x] Permissão por perfil com `switch`.
- [x] Saídas `#saida-patente` e `#saida-permissao`.

## 🛠 Tecnologias

- HTML5
- Tailwind CSS v4
- TypeScript (Strict Mode)
- Vite

## 🧩 Camada compartilhada

Usa `getById` de `src/shared/dom.ts`; `qs` e `createEl` não são utilizados.

```ts
import { getById } from '../../shared/dom';

const selectPerfil = getById<HTMLSelectElement>('select-perfil');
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
05-estruturas-condicionais/
├── index.html
├── estruturas_condicionais.ts
└── README.md
```

## 🧠 Conceitos praticados

### TypeScript e DOM

- `type Perfil = "vistante" | "editor" | "admin"`.
- `switch` com cases exaustivos.
- `as Perfil` para ler o select.
- Variáveis declaradas antes do ramo (`let patente: string`).

### Desenvolvimento Front-End

- Formulário de avaliação.
- Dois blocos de saída independentes.
- Uso de `Number()` e `Number.isNaN`.

## 👨‍💻 Autor

**Davi Roberto de Almeida Ferreira**

[![GitHub](https://img.shields.io/badge/GitHub-Dferreiraz-181717?style=flat&logo=github&logoColor=white)](https://github.com/Dferreiraz)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Davi%20Ferreira-0077B5?style=flat&logo=linkedin&logoColor=white)](https://br.linkedin.com/in/davirobertoferreira)

Parte do [LogicTS.Lab](../../../README.md).
