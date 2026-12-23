# 🔗 Operadores Lógicos

<p align="center">
  <strong>Combinando condições com <code>&amp;&amp;</code>, <code>||</code> e <code>!</code></strong><br>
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

Simula a liberação de acesso a um evento combinando quatro condições booleanas com os operadores lógicos.

## 🎯 Objetivos do projeto

- Combinar condições com `&&`, `||` e `!`.
- Nomear resultados intermediários em variáveis `boolean`.
- Exibir o detalhamento de cada operador.

## ⚙️ Funcionalidades

- [x] Checkboxes `#check-idade`, `#check-ingresso`, `#check-vip`, `#check-bloqueado`.
- [x] Botão `#btn-verificar` e saídas `#saida-acesso` e `#saida-detalhes`.
- [x] Regra: maior de idade **E** (ingresso **OU** VIP) **E** não bloqueado.
- [x] Mensagem de acesso liberado/negado.
- [x] Detalhamento de AND, OR e NOT.

## 🛠 Tecnologias

- HTML5
- Tailwind CSS v4
- TypeScript (Strict Mode)
- Vite

## 🧩 Camada compartilhada

Usa `getById` de `src/shared/dom.ts`; `qs` e `createEl` não são utilizados.

```ts
import { getById } from '../../shared/dom';

const checkVip = getById<HTMLInputElement>('check-vip');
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
03-operadores-logicos/
├── index.html
├── operadores_logicos.ts
└── README.md
```

## 🧠 Conceitos praticados

### TypeScript e DOM

- Variáveis `boolean` explícitas.
- Expressões lógicas com precedência clara.
- Leitura de `.checked` de múltiplos inputs.

### Desenvolvimento Front-End

- Formulário de permissões.
- Feedback visual do resultado.
- Composição de regras de negócio no cliente.

## 👨‍💻 Autor

**Davi Roberto de Almeida Ferreira**

[![GitHub](https://img.shields.io/badge/GitHub-Dferreiraz-181717?style=flat&logo=github&logoColor=white)](https://github.com/Dferreiraz)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Davi%20Ferreira-0077B5?style=flat&logo=linkedin&logoColor=white)](https://br.linkedin.com/in/davirobertoferreira)

Parte do [LogicTS.Lab](../../../README.md).
