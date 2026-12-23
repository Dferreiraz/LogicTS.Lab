import type {
  EventoPedido,
  MetodoPagamento,
  Pedido,
  PedidoComHistorico,
  PedidoCriado,
  ResultadoAcao,
  ResultadoTransicao,
  StatusPedido,
} from './types';
import {
  isMetodoPagamento,
  isStatus,
  transicaoCancelamento,
  transicaoDespacho,
  transicaoEntrega,
  transicaoPagamento,
} from './maquina-estado';

export const STORAGE_KEY = 'logicts_pedidos_v1';

const agora = (): string => new Date().toISOString();

/* ------------------------------------------------------------------ */
/* Type Guards (persistência)                                         */
/* ------------------------------------------------------------------ */

function isRecord(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null;
}

function isString(valor: unknown): valor is string {
  return typeof valor === 'string';
}

function isNumero(valor: unknown): valor is number {
  return typeof valor === 'number' && Number.isFinite(valor);
}

function isPedido(valor: unknown): valor is Pedido {
  if (!isRecord(valor)) return false;
  if (!isString(valor.id) || !isString(valor.cliente) || !isNumero(valor.valor)) return false;

  switch (valor.status) {
    case 'criado':
      return isString(valor.criadoEm);
    case 'pago':
      return isMetodoPagamento(valor.metodoPagamento) && isString(valor.pagoEm);
    case 'enviado':
      return (
        isString(valor.codigoRastreio) &&
        isString(valor.transportadora) &&
        isString(valor.enviadoEm)
      );
    case 'entregue':
      return isString(valor.codigoRastreio) && isString(valor.entregueEm);
    case 'cancelado':
      return isString(valor.motivo) && isString(valor.canceladoEm);
    default:
      return false;
  }
}

function isEvento(valor: unknown): valor is EventoPedido {
  return (
    isRecord(valor) && isStatus(valor.status) && isString(valor.descricao) && isString(valor.data)
  );
}

function isPedidoComHistorico(valor: unknown): valor is PedidoComHistorico {
  return (
    isRecord(valor) &&
    isPedido(valor.pedido) &&
    Array.isArray(valor.historico) &&
    valor.historico.every(isEvento)
  );
}

/* ------------------------------------------------------------------ */
/* Persistência                                                       */
/* ------------------------------------------------------------------ */

export interface ArmazenamentoPedidos {
  carregar(): PedidoComHistorico[];
  salvar(registros: PedidoComHistorico[]): void;
}

export class LocalStoragePedidos implements ArmazenamentoPedidos {
  constructor(private readonly chave: string) {}

  carregar(): PedidoComHistorico[] {
    try {
      const bruto = localStorage.getItem(this.chave);
      if (!bruto) return [];

      const dados: unknown = JSON.parse(bruto);
      if (!Array.isArray(dados)) return [];

      return dados.filter(isPedidoComHistorico);
    } catch {
      // JSON inválido ou storage indisponível: começa vazio.
      return [];
    }
  }

  salvar(registros: PedidoComHistorico[]): void {
    try {
      localStorage.setItem(this.chave, JSON.stringify(registros));
    } catch {
      // Quota excedida ou storage bloqueado: ignora silenciosamente.
    }
  }
}

/* ------------------------------------------------------------------ */
/* Gerenciador (regras de negócio + persistência)                      */
/* ------------------------------------------------------------------ */

export class GerenciadorPedidos {
  private readonly registros = new Map<string, PedidoComHistorico>();

  constructor(private readonly armazenamento: ArmazenamentoPedidos) {}

  carregar(): void {
    this.registros.clear();
    for (const registro of this.armazenamento.carregar()) {
      this.registros.set(registro.pedido.id, registro);
    }
  }

  listar(): PedidoComHistorico[] {
    return [...this.registros.values()].sort((a, b) => {
      const dataA = a.historico[a.historico.length - 1]?.data ?? '';
      const dataB = b.historico[b.historico.length - 1]?.data ?? '';
      return dataB.localeCompare(dataA);
    });
  }

  contadores(): Record<StatusPedido, number> {
    const total: Record<StatusPedido, number> = {
      criado: 0,
      pago: 0,
      enviado: 0,
      entregue: 0,
      cancelado: 0,
    };
    for (const { pedido } of this.registros.values()) {
      total[pedido.status] += 1;
    }
    return total;
  }

  criar(cliente: string, valor: number): ResultadoAcao {
    const nome = cliente.trim();
    if (nome.length < 2)
      return { ok: false, erro: 'Informe o nome do cliente (mínimo 2 caracteres).' };
    if (!Number.isFinite(valor) || valor <= 0)
      return { ok: false, erro: 'Informe um valor maior que zero.' };

    const data = agora();
    const id = `PED-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const pedido: PedidoCriado = { status: 'criado', id, cliente: nome, valor, criadoEm: data };

    this.registros.set(id, {
      pedido,
      historico: [{ status: 'criado', descricao: 'Pedido criado.', data }],
    });
    this.persistir();
    return { ok: true, mensagem: `Pedido ${id} criado para ${nome}.` };
  }

  confirmarPagamento(id: string, metodo: MetodoPagamento): ResultadoAcao {
    const registro = this.registros.get(id);
    if (!registro) return { ok: false, erro: 'Pedido não encontrado.' };
    return this.aplicar(id, transicaoPagamento(registro.pedido, metodo, agora()));
  }

  despacharPedido(id: string, transportadora: string, rastreio: string): ResultadoAcao {
    const registro = this.registros.get(id);
    if (!registro) return { ok: false, erro: 'Pedido não encontrado.' };

    const codigo = rastreio.trim() || `BR${Date.now().toString().slice(-9)}TS`;
    return this.aplicar(id, transicaoDespacho(registro.pedido, transportadora, codigo, agora()));
  }

  confirmarEntrega(id: string): ResultadoAcao {
    const registro = this.registros.get(id);
    if (!registro) return { ok: false, erro: 'Pedido não encontrado.' };
    return this.aplicar(id, transicaoEntrega(registro.pedido, agora()));
  }

  cancelarPedido(id: string, motivo: string): ResultadoAcao {
    const registro = this.registros.get(id);
    if (!registro) return { ok: false, erro: 'Pedido não encontrado.' };
    return this.aplicar(id, transicaoCancelamento(registro.pedido, motivo, agora()));
  }

  private aplicar(id: string, resultado: ResultadoTransicao): ResultadoAcao {
    if (!resultado.ok) return { ok: false, erro: resultado.erro };

    const registro = this.registros.get(id);
    if (!registro) return { ok: false, erro: 'Pedido não encontrado.' };

    registro.pedido = resultado.pedido;
    registro.historico.push(resultado.evento);
    this.registros.set(id, registro);
    this.persistir();

    return { ok: true, mensagem: resultado.evento.descricao };
  }

  private persistir(): void {
    this.armazenamento.salvar([...this.registros.values()]);
  }
}
