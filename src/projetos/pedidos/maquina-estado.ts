import type { MetodoPagamento, Pedido, ResultadoTransicao, StatusPedido } from './types';

export const STATUS: StatusPedido[] = ['criado', 'pago', 'enviado', 'entregue', 'cancelado'];

export const ROTULO_STATUS: Record<StatusPedido, string> = {
  criado: 'Criado',
  pago: 'Pago',
  enviado: 'Enviado',
  entregue: 'Entregue',
  cancelado: 'Cancelado',
};

export const ROTULO_PAGAMENTO: Record<MetodoPagamento, string> = {
  pix: 'PIX',
  cartao: 'Cartão',
  boleto: 'Boleto',
};

export function isMetodoPagamento(valor: unknown): valor is MetodoPagamento {
  return valor === 'pix' || valor === 'cartao' || valor === 'boleto';
}

export function isStatus(valor: unknown): valor is StatusPedido {
  return (
    valor === 'criado' ||
    valor === 'pago' ||
    valor === 'enviado' ||
    valor === 'entregue' ||
    valor === 'cancelado'
  );
}

export function assercaoExaustiva(valor: never): never {
  throw new Error(`Estado não tratado: ${JSON.stringify(valor)}`);
}

/* ------------------------------------------------------------------ */
/* Transições puras (sem DOM nem armazenamento)                        */
/* ------------------------------------------------------------------ */

export function transicaoPagamento(
  pedido: Pedido,
  metodo: MetodoPagamento,
  data: string,
): ResultadoTransicao {
  switch (pedido.status) {
    case 'criado':
      return {
        ok: true,
        pedido: {
          status: 'pago',
          id: pedido.id,
          cliente: pedido.cliente,
          valor: pedido.valor,
          metodoPagamento: metodo,
          pagoEm: data,
        },
        evento: {
          status: 'pago',
          descricao: `Pagamento confirmado via ${ROTULO_PAGAMENTO[metodo]}.`,
          data,
        },
      };
    case 'pago':
    case 'enviado':
    case 'entregue':
    case 'cancelado':
      return {
        ok: false,
        erro: `Pedido ${ROTULO_STATUS[pedido.status]} não aceita confirmação de pagamento.`,
      };
    default:
      return assercaoExaustiva(pedido);
  }
}

export function transicaoDespacho(
  pedido: Pedido,
  transportadora: string,
  codigoRastreio: string,
  data: string,
): ResultadoTransicao {
  switch (pedido.status) {
    case 'pago':
      return {
        ok: true,
        pedido: {
          status: 'enviado',
          id: pedido.id,
          cliente: pedido.cliente,
          valor: pedido.valor,
          codigoRastreio,
          transportadora,
          enviadoEm: data,
        },
        evento: {
          status: 'enviado',
          descricao: `Despachado pela ${transportadora} (rastreio ${codigoRastreio}).`,
          data,
        },
      };
    case 'criado':
    case 'enviado':
    case 'entregue':
    case 'cancelado':
      return { ok: false, erro: `Pedido ${ROTULO_STATUS[pedido.status]} não pode ser despachado.` };
    default:
      return assercaoExaustiva(pedido);
  }
}

export function transicaoEntrega(pedido: Pedido, data: string): ResultadoTransicao {
  switch (pedido.status) {
    case 'enviado':
      return {
        ok: true,
        pedido: {
          status: 'entregue',
          id: pedido.id,
          cliente: pedido.cliente,
          valor: pedido.valor,
          codigoRastreio: pedido.codigoRastreio,
          entregueEm: data,
        },
        evento: { status: 'entregue', descricao: 'Entrega confirmada ao cliente.', data },
      };
    case 'criado':
    case 'pago':
    case 'entregue':
    case 'cancelado':
      return { ok: false, erro: `Pedido ${ROTULO_STATUS[pedido.status]} não pode ser entregue.` };
    default:
      return assercaoExaustiva(pedido);
  }
}

export function transicaoCancelamento(
  pedido: Pedido,
  motivo: string,
  data: string,
): ResultadoTransicao {
  switch (pedido.status) {
    case 'criado':
    case 'pago':
      return {
        ok: true,
        pedido: {
          status: 'cancelado',
          id: pedido.id,
          cliente: pedido.cliente,
          valor: pedido.valor,
          motivo,
          canceladoEm: data,
        },
        evento: { status: 'cancelado', descricao: `Pedido cancelado: ${motivo}`, data },
      };
    case 'enviado':
    case 'entregue':
    case 'cancelado':
      return { ok: false, erro: `Pedido ${ROTULO_STATUS[pedido.status]} não pode ser cancelado.` };
    default:
      return assercaoExaustiva(pedido);
  }
}
