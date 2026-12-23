# 🧬 Generics & Narrowing

<p align="center">
  <strong>Tipos genéricos e União Discriminada de resultados</strong><br>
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

Validador que retorna resultados discriminados por `status` (`sucesso`/`erro`) e guarda um histórico genérico. Mostra como generics e narrowing trabalham juntos.

## 🎯 Objetivos do projeto

- Declarar tipos genéricos reutilizáveis.
- Modelar resultado com União Discriminada.
- Estreitar o tipo pelo campo `status`.
- Criar uma fábrica de histórico genérica com closure.

## ⚙️ Funcionalidades

- [x] `type Resultado<T>` (sucesso com `dado` ou erro com `motivo`).
- [x] `interface RegistroGenerico<T>`.
- [x] `criarHistorico<T>()` com `adicionar`/`listar`.
- [x] `analisarNumero` e `analisarTexto` retornando `Resultado<number>` e `Resultado<string>`.
- [x] Formulário `#form-validador`, select `#select-modo`, input `#input-valor`.
- [x] Saídas `#saida-resultado` e `#saida-historico`.
- [x] Narrowing por `resultado.status === "erro"`.

## 🛠 Tecnologias

- HTML5
- Tailwind CSS v4
- TypeScript (Strict Mode)
- Vite

## 🧩 Camada compartilhada

Usa `getById` de `src/shared/dom.ts`; `qs` e `createEl` não são utilizados.

```ts
import { getById } from '../../shared/dom';

const formValidador = getById<HTMLFormElement>('form-validador');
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
13-generics-narrowing/
├── index.html
├── generics_narrowing.ts
└── README.md
```

## 🧠 Conceitos praticados

### TypeScript e DOM

- Generics em tipos, interfaces e funções.
- Discriminated union com `status`.
- Narrowing por comparação de literal.
- Retorno tipado `Resultado<number | string>`.

### Desenvolvimento Front-End

- Alternância entre modos numérico e textual.
- Histórico exibido como texto.
- Feedback de sucesso/erro com classes distintas.

## 👨‍💻 Autor

**Davi Roberto de Almeida Ferreira**

[![GitHub](https://img.shields.io/badge/GitHub-Dferreiraz-181717?style=flat&logo=github&logoColor=white)](https://github.com/Dferreiraz)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Davi%20Ferreira-0077B5?style=flat&logo=linkedin&logoColor=white)](https://br.linkedin.com/in/davirobertoferreira)

Parte do [LogicTS.Lab](../../../README.md).
