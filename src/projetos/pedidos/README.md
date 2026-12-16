# 📦 Gerenciador de Pedidos

Projeto prático do [LogicTS.Lab](../../../README.md) que demonstra uma **máquina de estados** tipada para pedidos, com **Discriminated Unions**, **Type Guards**, funções puras e persistência em `localStorage`.

## Funcionalidades

- Cadastro de pedidos (cliente + valor) com ID e data automáticos.
- Transições de estado: pagamento, despacho, entrega e cancelamento.
- Métodos de pagamento: PIX, cartão e boleto.
- Transportadora e código de rastreio (gerado automaticamente se vazio).
- Cancelamento com justificativa.
- Badges por estado, filtro por status e contadores dinâmicos.
- Painel de histórico por pedido (estado anterior → novo, descrição e data).
- Persistência em `localStorage` (`logicts_pedidos_v1`) com validação por Type Guards.

## Modelagem

`Pedido` é uma união discriminada por `status` (`criado`, `pago`, `enviado`, `entregue`, `cancelado`), cada estado com seu próprio payload. As transições são funções puras que usam `switch (pedido.status)` com verificação exaustiva via `never`.

```
CRIADO ──pagar──▶ PAGO ──despachar──▶ ENVIADO ──entregar──▶ ENTREGUE
   │                 │
   └──cancelar──▶ CANCELADO ◀──cancelar──┘
```

`ENTREGUE` e `CANCELADO` são estados finais.

## Como executar

Na raiz do repositório:

```bash
npm install
npm run dev
```

Acesse a rota do projeto pelo hub ou em `/projetos/pedidos/`.

## Estrutura

```text
pedidos/
├── index.html
├── pedidos.ts
└── README.md
```
