# 🧰 Funções

<p align="center">
  <strong>Parâmetros tipados, retorno explícito e valores padrão</strong><br>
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

Calculadora de desconto que exercita funções pequenas, com responsabilidade única, parâmetros tipados e retorno explícito.

## 🎯 Objetivos do projeto

- Declarar funções com parâmetros e retorno tipados.
- Usar parâmetro com valor padrão.
- Separar cálculo, formatação e exibição de erro.

## ⚙️ Funcionalidades

- [x] `calcularDesconto(valor, percentual = 10)`.
- [x] `calcularTotal(valor, desconto)` com piso em zero.
- [x] `formatarMoeda(valor)` em BRL.
- [x] `exibirErro(...)` com retorno `void`.
- [x] Inputs `#input-valor`, `#input-desconto`, botão `#btn-calcular` e saídas `#saida-bruto`, `#saida-desconto`, `#saida-final`.
- [x] Tratamento de `number | undefined` com `??`.

## 🛠 Tecnologias

- HTML5
- Tailwind CSS v4
- TypeScript (Strict Mode)
- Vite

## 🧩 Camada compartilhada

Usa `getById` de `src/shared/dom.ts`; `qs` e `createEl` não são utilizados.

```ts
import { getById } from '../../shared/dom';

const btnCalcular = getById<HTMLButtonElement>('btn-calcular');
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
07-funcoes/
├── index.html
├── funcoes.ts
└── README.md
```

## 🧠 Conceitos praticados

### TypeScript e DOM

- Arrow functions com tipos de parâmetro e retorno.
- Parâmetro opcional com valor padrão.
- Tipo `number | undefined` e operador `??`.
- Função `void` para efeitos no DOM.

### Desenvolvimento Front-End

- Validação de valor e percentual.
- Formatação monetária com `toLocaleString`.
- Feedback de erro em elementos de saída.

## 👨‍💻 Autor

**Davi Roberto de Almeida Ferreira**

[![GitHub](https://img.shields.io/badge/GitHub-Dferreiraz-181717?style=flat&logo=github&logoColor=white)](https://github.com/Dferreiraz)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Davi%20Ferreira-0077B5?style=flat&logo=linkedin&logoColor=white)](https://br.linkedin.com/in/davirobertoferreira)

Parte do [LogicTS.Lab](../../../README.md).
