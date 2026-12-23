# 🌐 Consumo de API

<p align="center">
  <strong><code>fetch</code>, <code>async/await</code> e respostas tipadas</strong><br>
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

Consulta o clima atual de uma cidade em duas etapas encadeadas: geocodificação do nome e previsão pelas coordenadas, usando a API pública da Open-Meteo.

## 🎯 Objetivos do projeto

- Encadear `await fetch` com `async/await`.
- Tipar o JSON de resposta com `interface`.
- Tratar HTTP não-OK e erros desconhecidos.
- Gerenciar estado de carregamento do botão.

## ⚙️ Funcionalidades

- [x] Formulário `#form-clima`, input `#input-cidade` e botão `#btn-buscar`.
- [x] Interfaces `GeoLocal`, `GeoResponse`, `ForecastResponse`, `ClimaAtual`.
- [x] Saídas `#saida-local`, `#saida-condicao`, `#saida-temperatura`, `#saida-vento`.
- [x] Descrição textual do código de clima.
- [x] `try/catch/finally` com mensagens de erro.
- [x] Botão desabilitado durante a requisição.

## 🛠 Tecnologias

- HTML5
- Tailwind CSS v4
- TypeScript (Strict Mode)
- Vite

## 🧩 Camada compartilhada

Usa `getById` de `src/shared/dom.ts`; `qs` e `createEl` não são utilizados.

```ts
import { getById } from '../../shared/dom';

const inputCidade = getById<HTMLInputElement>('input-cidade');
```

## 🚀 Como executar o projeto

```bash
git clone https://github.com/Dferreiraz/LogicTS.Lab.git
cd LogicTS.Lab
npm install
npm run dev
```

A página precisa de conexão com a internet para consultar a API.

## 📂 Estrutura do projeto

```text
11-consumo-api/
├── index.html
├── consumo_api.ts
└── README.md
```

## 🧠 Conceitos praticados

### TypeScript e DOM

- Função `async (cidade): Promise<ClimaAtual>`.
- `interface` para o formato do JSON.
- Propriedade opcional (`admin1?`) e array possivelmente vazio (`results?.[0]`).
- `catch (erro: unknown)` com `erro instanceof Error`.
- `encodeURIComponent` na montagem da URL.

### Desenvolvimento Front-End

- Estados de carregamento e erro na UI.
- Atualização de múltiplos campos de saída.
- Consumo de API REST real.

## 👨‍💻 Autor

**Davi Roberto de Almeida Ferreira**

[![GitHub](https://img.shields.io/badge/GitHub-Dferreiraz-181717?style=flat&logo=github&logoColor=white)](https://github.com/Dferreiraz)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Davi%20Ferreira-0077B5?style=flat&logo=linkedin&logoColor=white)](https://br.linkedin.com/in/davirobertoferreira)

Parte do [LogicTS.Lab](../../../README.md).
