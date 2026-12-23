import { describe, expect, it } from 'vitest';
import type { Pedido, PedidoComHistorico } from './types';
import {
  transicaoCancelamento,
  transicaoDespacho,
  transicaoEntrega,
  transicaoPagamento,
} from './maquina-estado';
import { GerenciadorPedidos } from './store';
import type { ArmazenamentoPedidos } from './store';

const DATA = '2026-01-01T12:00:00.000Z';

const criado: Pedido = {
  status: 'criado',
  id: 'PED-1',
  cliente: 'Ana',
  valor: 100,
  criadoEm: DATA,
};

const pago: Pedido = {
  status: 'pago',
  id: 'PED-1',
  cliente: 'Ana',
  valor: 100,
  metodoPagamento: 'pix',
  pagoEm: DATA,
};

const enviado: Pedido = {
  status: 'enviado',
  id: 'PED-1',
  cliente: 'Ana',
  valor: 100,
  codigoRastreio: 'BR123',
  transportadora: 'Correios',
  enviadoEm: DATA,
};

const entregue: Pedido = {
  status: 'entregue',
  id: 'PED-1',
  cliente: 'Ana',
  valor: 100,
  codigoRastreio: 'BR123',
  entregueEm: DATA,
};

const cancelado: Pedido = {
  status: 'cancelado',
  id: 'PED-1',
  cliente: 'Ana',
  valor: 100,
  motivo: 'Desistiu',
  canceladoEm: DATA,
};

describe('transições da máquina de estados', () => {
  it('aceita criado → pago', () => {
    const resultado = transicaoPagamento(criado, 'pix', DATA);
    expect(resultado.ok).toBe(true);
    if (resultado.ok) {
      expect(resultado.pedido.status).toBe('pago');
      expect(resultado.evento.status).toBe('pago');
    }
  });

  it('recusa pagamento em pedido já entregue', () => {
    const resultado = transicaoPagamento(entregue, 'pix', DATA);
    expect(resultado.ok).toBe(false);
  });

  it('aceita pago → enviado', () => {
    const resultado = transicaoDespacho(pago, 'Correios', 'BR123', DATA);
    expect(resultado.ok).toBe(true);
    if (resultado.ok) expect(resultado.pedido.status).toBe('enviado');
  });

  it('recusa despacho de pedido ainda criado', () => {
    expect(transicaoDespacho(criado, 'Correios', 'BR123', DATA).ok).toBe(false);
  });

  it('aceita enviado → entregue', () => {
    const resultado = transicaoEntrega(enviado, DATA);
    expect(resultado.ok).toBe(true);
    if (resultado.ok) expect(resultado.pedido.status).toBe('entregue');
  });

  it('recusa entrega de pedido pago (ainda não enviado)', () => {
    expect(transicaoEntrega(pago, DATA).ok).toBe(false);
  });

  it('aceita cancelamento de pedido criado', () => {
    const resultado = transicaoCancelamento(criado, 'Desistiu', DATA);
    expect(resultado.ok).toBe(true);
    if (resultado.ok) expect(resultado.pedido.status).toBe('cancelado');
  });

  it('recusa cancelamento de pedido já cancelado', () => {
    expect(transicaoCancelamento(cancelado, 'Duplicado', DATA).ok).toBe(false);
  });
});

class ArmazenamentoMemoria implements ArmazenamentoPedidos {
  dados: PedidoComHistorico[] = [];
  salvamentos = 0;

  carregar(): PedidoComHistorico[] {
    return this.dados;
  }

  salvar(registros: PedidoComHistorico[]): void {
    this.dados = registros;
    this.salvamentos += 1;
  }
}

describe('GerenciadorPedidos', () => {
  it('rejeita cliente curto e valor inválido', () => {
    const gerenciador = new GerenciadorPedidos(new ArmazenamentoMemoria());
    expect(gerenciador.criar('A', 10).ok).toBe(false);
    expect(gerenciador.criar('Ana', 0).ok).toBe(false);
    expect(gerenciador.criar('Ana', Number.NaN).ok).toBe(false);
  });

  it('percorre o fluxo feliz criado → pago → enviado → entregue', () => {
    const gerenciador = new GerenciadorPedidos(new ArmazenamentoMemoria());
    const criacao = gerenciador.criar('Ana', 100);
    expect(criacao.ok).toBe(true);

    const id = gerenciador.listar()[0]?.pedido.id;
    expect(id).toBeDefined();
    if (!id) return;

    expect(gerenciador.despacharPedido(id, 'Correios', '').ok).toBe(false);
    expect(gerenciador.confirmarPagamento(id, 'pix').ok).toBe(true);
    expect(gerenciador.despacharPedido(id, 'Correios', 'BR123').ok).toBe(true);
    expect(gerenciador.confirmarEntrega(id).ok).toBe(true);
    expect(gerenciador.cancelarPedido(id, 'Tarde').ok).toBe(false);

    const registro = gerenciador.listar()[0];
    expect(registro?.pedido.status).toBe('entregue');
    expect(registro?.historico).toHaveLength(4);
  });

  it('mantém contadores e persistência coerentes', () => {
    const armazenamento = new ArmazenamentoMemoria();
    const gerenciador = new GerenciadorPedidos(armazenamento);

    gerenciador.criar('Ana', 100);
    gerenciador.criar('Bruno', 50);

    expect(gerenciador.contadores().criado).toBe(2);
    expect(armazenamento.salvamentos).toBe(2);

    const recarregado = new GerenciadorPedidos(armazenamento);
    recarregado.carregar();
    expect(recarregado.listar()).toHaveLength(2);
  });

  it('retorna erro para pedido inexistente', () => {
    const gerenciador = new GerenciadorPedidos(new ArmazenamentoMemoria());
    expect(gerenciador.confirmarPagamento('PED-X', 'pix').ok).toBe(false);
  });
});
