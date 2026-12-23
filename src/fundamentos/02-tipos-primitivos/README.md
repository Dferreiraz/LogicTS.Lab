# 🔢 Tipos Primitivos

<p align="center">
  <strong><code>string</code>, <code>number</code> e <code>boolean</code> na prática</strong><br>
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

Módulo que trabalha com os três tipos primitivos mais comuns no front-end, observando como valores digitados em inputs se convertem em `string`, `number` e `boolean`.

## 🎯 Objetivos do projeto

- Anotar explicitamente tipos primitivos.
- Converter texto de input em número (`Number`).
- Ler um checkbox como `boolean`.
- Inspecionar tipos em tempo de execução com `typeof`.

## ⚙️ Funcionalidades

- [x] Campos `#input-produto`, `#input-preco`, `#input-estoque` e botão `#btn-validar`.
- [x] Validação de produto e preço.
- [x] Formatação do preço com `toFixed(2)`.
- [x] Exibição do resumo e dos `typeof` em `#saida-resumo` e `#saida-tipos`.

## 🛠 Tecnologias

- HTML5
- Tailwind CSS v4
- TypeScript (Strict Mode)
- Vite

## 🧩 Camada compartilhada

Usa `getById` de `src/shared/dom.ts`; `qs` e `createEl` não são utilizados.

```ts
import { getById } from '../../shared/dom';

const inputEstoque = getById<HTMLInputElement>('input-estoque');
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
02-tipos-primitivos/
├── index.html
├── tipos_primitivos.ts
└── README.md
```

## 🧠 Conceitos praticados

### TypeScript e DOM

- Anotações `string`, `number`, `boolean`.
- Conversão com `Number()` e leitura de `.checked`.
- `typeof` para inspeção em runtime.
- Tipagem de inputs e parágrafos de saída.

### Desenvolvimento Front-End

- Formulário com input textual, numérico e checkbox.
- Renderização condicional de disponibilidade.
- Formatação de valores monetários.

## 👨‍💻 Autor

**Davi Roberto de Almeida Ferreira**

[![GitHub](https://img.shields.io/badge/GitHub-Dferreiraz-181717?style=flat&logo=github&logoColor=white)](https://github.com/Dferreiraz)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Davi%20Ferreira-0077B5?style=flat&logo=linkedin&logoColor=white)](https://br.linkedin.com/in/davirobertoferreira)

Parte do [LogicTS.Lab](../../../README.md).
