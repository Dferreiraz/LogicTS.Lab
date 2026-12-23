# 🏦 Classes & POO

<p align="center">
  <strong>Classes, interfaces, encapsulamento e getters</strong><br>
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

Simula uma conta bancária com uma classe que implementa uma interface, protege o saldo e mantém um histórico interno de operações.

## 🎯 Objetivos do projeto

- Implementar uma `interface` com uma `class`.
- Usar `private` e `readonly` para encapsular estado.
- Expor leitura via getter.
- Retornar objetos de resultado tipados.

## ⚙️ Funcionalidades

- [x] `interface OperacaoBancaria` (depositar, sacar, extrato).
- [x] `class ContaBancaria implements OperacaoBancaria`.
- [x] Saldo privado com getter `saldo`.
- [x] Depósito e saque com validação.
- [x] Histórico privado exposto por cópia (`[...this.historico]`).
- [x] Inputs `#input-valor`, botões `#btn-depositar`/`#btn-sacar`.
- [x] Saídas `#saida-titular`, `#saida-saldo`, `#saida-mensagem`, `#saida-extrato`.

## 🛠 Tecnologias

- HTML5
- Tailwind CSS v4
- TypeScript (Strict Mode)
- Vite

## 🧩 Camada compartilhada

Usa `getById` de `src/shared/dom.ts`; `qs` e `createEl` não são utilizados.

```ts
import { getById } from '../../shared/dom';

const inputValor = getById<HTMLInputElement>('input-valor');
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
14-classes-poo/
├── index.html
├── classes_poo.ts
└── README.md
```

## 🧠 Conceitos praticados

### TypeScript e DOM

- `class` com `implements`.
- Modificadores `private` e `public readonly`.
- Getter e métodos com retorno de objeto literal.
- Cópia defensiva de array.
- Tipagem de elementos do formulário.

### Desenvolvimento Front-End

- Painel bancário interativo.
- Feedback de sucesso/erro por cor.
- Extrato limitado às últimas operações.

## 👨‍💻 Autor

**Davi Roberto de Almeida Ferreira**

[![GitHub](https://img.shields.io/badge/GitHub-Dferreiraz-181717?style=flat&logo=github&logoColor=white)](https://github.com/Dferreiraz)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Davi%20Ferreira-0077B5?style=flat&logo=linkedin&logoColor=white)](https://br.linkedin.com/in/davirobertoferreira)

Parte do [LogicTS.Lab](../../../README.md).
