# 💾 Armazenamento Local

<p align="center">
  <strong><code>localStorage</code> com helpers genéricos</strong><br>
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

Painel de preferências que persiste dados no navegador e sobrevive ao recarregamento, usando funções genéricas de leitura/escrita com fallback seguro.

## 🎯 Objetivos do projeto

- Serializar e desserializar objetos com JSON.
- Criar helpers genéricos `salvarStorage<T>` e `lerStorage<T>`.
- Tratar JSON inválido com fallback.
- Modelar preferências com `interface` e Union type.

## ⚙️ Funcionalidades

- [x] `type TrilhaFoco = "TypeScript" | "ReactJS" | "Python"`.
- [x] `interface PreferenciasLab` e objeto padrão.
- [x] Formulário `#form-preferencias` com `#input-apelido`, `#select-foco`, `#input-meta`.
- [x] Botão `#btn-resetar` que limpa o storage.
- [x] Saídas `#saida-status` e `#saida-json`.
- [x] Recuperação automática ao abrir a página.

## 🛠 Tecnologias

- HTML5
- Tailwind CSS v4
- TypeScript (Strict Mode)
- Vite

## 🧩 Camada compartilhada

Usa `getById` de `src/shared/dom.ts`; `qs` e `createEl` não são utilizados.

```ts
import { getById } from '../../shared/dom';

const formPreferencias = getById<HTMLFormElement>('form-preferencias');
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
12-armazenamento-local/
├── index.html
├── armazenamento_local.ts
└── README.md
```

## 🧠 Conceitos praticados

### TypeScript e DOM

- Funções genéricas com parâmetro de tipo `<T>`.
- `JSON.parse` cercado por `try/catch`.
- `string | null` do `localStorage.getItem`.
- Union literal para valores restritos.

### Desenvolvimento Front-End

- Persistência entre sessões.
- Sincronização formulário ↔ storage.
- Visualização do JSON salvo e botão de reset.

## 👨‍💻 Autor

**Davi Roberto de Almeida Ferreira**

[![GitHub](https://img.shields.io/badge/GitHub-Dferreiraz-181717?style=flat&logo=github&logoColor=white)](https://github.com/Dferreiraz)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Davi%20Ferreira-0077B5?style=flat&logo=linkedin&logoColor=white)](https://br.linkedin.com/in/davirobertoferreira)

Parte do [LogicTS.Lab](../../../README.md).
