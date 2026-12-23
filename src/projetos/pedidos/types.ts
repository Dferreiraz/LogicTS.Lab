/* ------------------------------------------------------------------ */
/* Domínio: Discriminated Unions                                       */
/* ------------------------------------------------------------------ */

export type MetodoPagamento = 'pix' | 'cartao' | 'boleto';
export type StatusPedido = 'criado' | 'pago' | 'enviado' | 'entregue' | 'cancelado';

export interface PedidoCriado {
  status: 'criado';
  id: string;
  cliente: string;
  valor: number;
  criadoEm: string;
}

export interface PedidoPago {
  status: 'pago';
  id: string;
  cliente: string;
  valor: number;
  metodoPagamento: MetodoPagamento;
  pagoEm: string;
}

export interface PedidoEnviado {
  status: 'enviado';
  id: string;
  cliente: string;
  valor: number;
  codigoRastreio: string;
  transportadora: string;
  enviadoEm: string;
}

export interface PedidoEntregue {
  status: 'entregue';
  id: string;
  cliente: string;
  valor: number;
  codigoRastreio: string;
  entregueEm: string;
}

export interface PedidoCancelado {
  status: 'cancelado';
  id: string;
  cliente: string;
  valor: number;
  motivo: string;
  canceladoEm: string;
}

export type Pedido = PedidoCriado | PedidoPago | PedidoEnviado | PedidoEntregue | PedidoCancelado;

export type HistoricoEvento<T extends string> = {
  status: T;
  descricao: string;
  data: string;
};

export type EventoPedido = HistoricoEvento<StatusPedido>;

export interface PedidoComHistorico {
  pedido: Pedido;
  historico: EventoPedido[];
}

export type ResultadoTransicao =
  { ok: true; pedido: Pedido; evento: EventoPedido } | { ok: false; erro: string };

export type ResultadoAcao = { ok: true; mensagem: string } | { ok: false; erro: string };
