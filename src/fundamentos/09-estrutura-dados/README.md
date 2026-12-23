# 🏗️ Estrutura de Dados

<p align="center">
  <strong>Objetos tipados, arrays de objetos e Utility Types</strong><br>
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

Catálogo de produtos em memória que demonstra como modelar uma entidade com `interface`, restringir categorias com Union type e derivar um tipo de criação com `Omit`.

## 🎯 Objetivos do projeto

- Modelar dados com `interface` e campos `readonly`.
- Derivar tipos com `Omit<Produto, "id">`.
- Gerar IDs a partir do último item do array.
- Agregar valores com `reduce`.

## ⚙️ Funcionalidades

- [x] Catálogo inicial `Produto[]`.
- [x] `criarProduto(dados: NovoProduto)` com geração de id.
- [x] Inputs `#input-nome`, `#input-preco`, select `#select-categoria` e botão `#btn-cadastrar`.
- [x] Saídas `#saida-catalogo` e `#saida-resumo` (total em catálogo).
- [x] Formatação de preços em BRL.

## 🛠 Tecnologias

- HTML5
- Tailwind CSS v4
- TypeScript (Strict Mode)
- Vite

## 🧩 Camada compartilhada

Usa `getById` de `src/shared/dom.ts`; `qs` e `createEl` não são utilizados.

```ts
import { getById } from '../../shared/dom';

const btnCadastrar = getById<HTMLButtonElement>('btn-cadastrar');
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
09-estrutura-dados/
├── index.html
├── estrutura_dados.ts
└── README.md
```

## 🧠 Conceitos praticados

### TypeScript e DOM

- `interface Produto` com `readonly id`.
- `type Categoria = "Hardware" | "Periférico" | "Software"`.
- Utility Type `Omit`.
- Spread de objeto (`{ id, ...dados }`).
- `catalogo[catalogo.length - 1]` tipado como `Produto | undefined`.

### Desenvolvimento Front-End

- Formulário de cadastro com validação.
- Renderização de catálogo textual.
- Resumo agregado de itens e valor total.

## 👨‍💻 Autor

**Davi Roberto de Almeida Ferreira**

[![GitHub](https://img.shields.io/badge/GitHub-Dferreiraz-181717?style=flat&logo=github&logoColor=white)](https://github.com/Dferreiraz)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Davi%20Ferreira-0077B5?style=flat&logo=linkedin&logoColor=white)](https://br.linkedin.com/in/davirobertoferreira)

Parte do [LogicTS.Lab](../../../README.md).
