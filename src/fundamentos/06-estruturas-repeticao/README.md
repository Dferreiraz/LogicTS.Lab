# 🔁 Estruturas de Repetição

<p align="center">
  <strong><code>for</code>, <code>while</code> e <code>for...of</code></strong><br>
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

Recebe um número e usa três laços diferentes para montar uma tabuada, uma contagem regressiva e um resumo de etapas.

## 🎯 Objetivos do projeto

- Praticar `for` clássico, `while` e `for...of`.
- Acumular resultados em arrays tipados.
- Combinar laços com validação de entrada.

## ⚙️ Funcionalidades

- [x] Input `#input-numero` e botão `#btn-executar`.
- [x] Tabuada de 1 a 5 com `for` em `#saida-for`.
- [x] Contagem regressiva com `while` em `#saida-while`.
- [x] Iteração de etapas com `for...of` em `#saida-for-of`.
- [x] Validação do intervalo 1–20.

## 🛠 Tecnologias

- HTML5
- Tailwind CSS v4
- TypeScript (Strict Mode)
- Vite

## 🧩 Camada compartilhada

Usa `getById` de `src/shared/dom.ts`; `qs` e `createEl` não são utilizados.

```ts
import { getById } from '../../shared/dom';

const saidaFor = getById<HTMLPreElement>('saida-for');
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
06-estruturas-repeticao/
├── index.html
├── estruturas_repeticao.ts
└── README.md
```

## 🧠 Conceitos praticados

### TypeScript e DOM

- `string[]` e `number[]` tipados.
- `for (const etapa of etapas)` com inferência.
- `Number()` e guarda de intervalo.

### Desenvolvimento Front-End

- Três áreas de saída independentes.
- Renderização textual em `<pre>` e `<p>`.
- Atualização após ação do usuário.

## 👨‍💻 Autor

**Davi Roberto de Almeida Ferreira**

[![GitHub](https://img.shields.io/badge/GitHub-Dferreiraz-181717?style=flat&logo=github&logoColor=white)](https://github.com/Dferreiraz)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Davi%20Ferreira-0077B5?style=flat&logo=linkedin&logoColor=white)](https://br.linkedin.com/in/davirobertoferreira)

Parte do [LogicTS.Lab](../../../README.md).
