import { createEl, getById, qs } from '../../shared/dom';

/* ------------------------------------------------------------------ */
/* Domínio: Discriminated Unions                                       */
/* ------------------------------------------------------------------ */

type MetodoPagamento = 'pix' | 'cartao' | 'boleto';
type StatusPedido = 'criado' | 'pago' | 'enviado' | 'entregue' | 'cancelado';

interface PedidoCriado {
  status: 'criado';
  id: string;
  cliente: string;
  valor: number;
  criadoEm: string;
}

interface PedidoPago {
  status: 'pago';
  id: string;
  cliente: string;
  valor: number;
  metodoPagamento: MetodoPagamento;
  pagoEm: string;
}

interface PedidoEnviado {
  status: 'enviado';
  id: string;
  cliente: string;
  valor: number;
  codigoRastreio: string;
  transportadora: string;
  enviadoEm: string;
}

interface PedidoEntregue {
  status: 'entregue';
  id: string;
  cliente: string;
  valor: number;
  codigoRastreio: string;
  entregueEm: string;
}

interface PedidoCancelado {
  status: 'cancelado';
  id: string;
  cliente: string;
  valor: number;
  motivo: string;
  canceladoEm: string;
}

type Pedido = PedidoCriado | PedidoPago | PedidoEnviado | PedidoEntregue | PedidoCancelado;

type HistoricoEvento<T extends string> = {
  status: T;
  descricao: string;
  data: string;
};

type EventoPedido = HistoricoEvento<StatusPedido>;

interface PedidoComHistorico {
  pedido: Pedido;
  historico: EventoPedido[];
}

type ResultadoTransicao =
  | { ok: true; pedido: Pedido; evento: EventoPedido }
  | { ok: false; erro: string };

type ResultadoAcao = { ok: true; mensagem: string } | { ok: false; erro: string };

/* ------------------------------------------------------------------ */
/* Constantes                                                         */
/* ------------------------------------------------------------------ */

const STORAGE_KEY = 'logicts_pedidos_v1';

const STATUS: StatusPedido[] = ['criado', 'pago', 'enviado', 'entregue', 'cancelado'];

const ROTULO_STATUS: Record<StatusPedido, string> = {
  criado: 'Criado',
  pago: 'Pago',
  enviado: 'Enviado',
  entregue: 'Entregue',
  cancelado: 'Cancelado',
};

const BADGE_STATUS: Record<StatusPedido, string> = {
  criado: 'bg-blue-500/15 text-blue-300 border border-blue-500/40',
  pago: 'bg-amber-500/15 text-amber-300 border border-amber-500/40',
  enviado: 'bg-purple-500/15 text-purple-300 border border-purple-500/40',
  entregue: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40',
  cancelado: 'bg-red-500/15 text-red-300 border border-red-500/40',
};

const COR_TEXTO_STATUS: Record<StatusPedido, string> = {
  criado: 'text-blue-400',
  pago: 'text-amber-400',
  enviado: 'text-purple-400',
  entregue: 'text-emerald-400',
  cancelado: 'text-red-400',
};

const ROTULO_PAGAMENTO: Record<MetodoPagamento, string> = {
  pix: 'PIX',
  cartao: 'Cartão',
  boleto: 'Boleto',
};

const CLASSE_INPUT = 'bg-gray-900 border border-gray-700 rounded-lg px-2.5 py-2 text-sm text-white focus:outline-none focus:border-indigo-500';
const CLASSE_BOTAO = 'inline-flex items-center justify-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition min-h-9';

/* ------------------------------------------------------------------ */
/* Utilitários                                                        */
/* ------------------------------------------------------------------ */

function assercaoExaustiva(valor: never): never {
  throw new Error(`Estado não tratado: ${JSON.stringify(valor)}`);
}

const agora = (): string => new Date().toISOString();

const formatarData = (iso: string): string => {
  const data = new Date(iso);
  if (Number.isNaN(data.getTime())) return iso;
  return data.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
};

const formatarMoeda = (valor: number): string =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const ENTIDADES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

const escapeHtml = (texto: string): string =>
  texto.replace(/[&<>"']/g, (caractere) => ENTIDADES[caractere] ?? caractere);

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

function isMetodoPagamento(valor: unknown): valor is MetodoPagamento {
  return valor === 'pix' || valor === 'cartao' || valor === 'boleto';
}

function isStatus(valor: unknown): valor is StatusPedido {
  return valor === 'criado' || valor === 'pago' || valor === 'enviado' || valor === 'entregue' || valor === 'cancelado';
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
      return isString(valor.codigoRastreio) && isString(valor.transportadora) && isString(valor.enviadoEm);
    case 'entregue':
      return isString(valor.codigoRastreio) && isString(valor.entregueEm);
    case 'cancelado':
      return isString(valor.motivo) && isString(valor.canceladoEm);
    default:
      return false;
  }
}

function isEvento(valor: unknown): valor is EventoPedido {
  return isRecord(valor) && isStatus(valor.status) && isString(valor.descricao) && isString(valor.data);
}

function isPedidoComHistorico(valor: unknown): valor is PedidoComHistorico {
  return isRecord(valor) && isPedido(valor.pedido) && Array.isArray(valor.historico) && valor.historico.every(isEvento);
}

/* ------------------------------------------------------------------ */
/* Transições puras (sem DOM nem armazenamento)                        */
/* ------------------------------------------------------------------ */

function transicaoPagamento(pedido: Pedido, metodo: MetodoPagamento, data: string): ResultadoTransicao {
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
      return { ok: false, erro: `Pedido ${ROTULO_STATUS[pedido.status]} não aceita confirmação de pagamento.` };
    default:
      return assercaoExaustiva(pedido);
  }
}

function transicaoDespacho(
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

function transicaoEntrega(pedido: Pedido, data: string): ResultadoTransicao {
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

function transicaoCancelamento(pedido: Pedido, motivo: string, data: string): ResultadoTransicao {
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

/* ------------------------------------------------------------------ */
/* Persistência                                                       */
/* ------------------------------------------------------------------ */

interface ArmazenamentoPedidos {
  carregar(): PedidoComHistorico[];
  salvar(registros: PedidoComHistorico[]): void;
}

class LocalStoragePedidos implements ArmazenamentoPedidos {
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

class GerenciadorPedidos {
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
    if (nome.length < 2) return { ok: false, erro: 'Informe o nome do cliente (mínimo 2 caracteres).' };
    if (!Number.isFinite(valor) || valor <= 0) return { ok: false, erro: 'Informe um valor maior que zero.' };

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

/* ------------------------------------------------------------------ */
/* Interface                                                          */
/* ------------------------------------------------------------------ */

const obter = <T extends HTMLElement>(id: string): T => {
  const elemento = getById<T>(id);
  if (!elemento) throw new Error(`Elemento #${id} não encontrado no DOM.`);
  return elemento;
};

const formPedido = obter<HTMLFormElement>('form-pedido');
const inputCliente = obter<HTMLInputElement>('input-cliente');
const inputValor = obter<HTMLInputElement>('input-valor');
const feedback = obter<HTMLDivElement>('feedback');
const contadoresEl = obter<HTMLDivElement>('contadores');
const filtroSelect = obter<HTMLSelectElement>('filtro-status');
const listaPedidos = obter<HTMLDivElement>('lista-pedidos');
const painelHistorico = obter<HTMLElement>('painel-historico');

const gerenciador = new GerenciadorPedidos(new LocalStoragePedidos(STORAGE_KEY));
gerenciador.carregar();

let filtro: StatusPedido | 'todos' = 'todos';
let selecionado: string | null = null;

function mostrarFeedback(mensagem: string, sucesso: boolean): void {
  feedback.textContent = mensagem;
  feedback.className = sucesso
    ? 'mb-4 min-h-6 text-sm font-medium text-emerald-400'
    : 'mb-4 min-h-6 text-sm font-medium text-red-400';
}

function renderContadores(): void {
  const contadores = gerenciador.contadores();
  const chips = STATUS.map((status) => {
    const chip = createEl('div', {
      className: 'rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-center',
    });
    const numero = createEl('p', {
      className: `text-xl font-bold ${COR_TEXTO_STATUS[status]}`,
      text: String(contadores[status]),
    });
    const rotulo = createEl('p', {
      className: 'text-[11px] uppercase tracking-wide text-gray-400',
      text: ROTULO_STATUS[status],
    });
    chip.append(numero, rotulo);
    return chip;
  });
  contadoresEl.replaceChildren(...chips);
}

function criarAcoes(pedido: Pedido): string {
  const id = pedido.id;

  switch (pedido.status) {
    case 'criado':
      return `
        <label class="text-xs text-gray-400 flex flex-col gap-1">Pagamento
          <select data-role="metodo" class="${CLASSE_INPUT}">
            <option value="pix">PIX</option>
            <option value="cartao">Cartão</option>
            <option value="boleto">Boleto</option>
          </select>
        </label>
        <button type="button" data-acao="pagar" data-id="${id}"
          class="${CLASSE_BOTAO} bg-indigo-600 hover:bg-indigo-700 text-white">Confirmar pagamento</button>
        <input data-role="motivo" placeholder="Motivo do cancelamento" class="${CLASSE_INPUT}" />
        <button type="button" data-acao="cancelar" data-id="${id}"
          class="${CLASSE_BOTAO} bg-red-600/20 hover:bg-red-600/40 text-red-300">Cancelar</button>
        <button type="button" data-acao="historico" data-id="${id}"
          class="${CLASSE_BOTAO} bg-gray-700 hover:bg-gray-600 text-gray-200">Histórico</button>
      `;
    case 'pago':
      return `
        <input data-role="transportadora" value="Correios" class="${CLASSE_INPUT}" />
        <input data-role="rastreio" placeholder="Rastreio (opcional)" class="${CLASSE_INPUT}" />
        <button type="button" data-acao="despachar" data-id="${id}"
          class="${CLASSE_BOTAO} bg-indigo-600 hover:bg-indigo-700 text-white">Despachar</button>
        <input data-role="motivo" placeholder="Motivo do cancelamento" class="${CLASSE_INPUT}" />
        <button type="button" data-acao="cancelar" data-id="${id}"
          class="${CLASSE_BOTAO} bg-red-600/20 hover:bg-red-600/40 text-red-300">Cancelar</button>
        <button type="button" data-acao="historico" data-id="${id}"
          class="${CLASSE_BOTAO} bg-gray-700 hover:bg-gray-600 text-gray-200">Histórico</button>
      `;
    case 'enviado':
      return `
        <p class="text-xs text-gray-400">Rastreio: <span class="font-mono text-gray-200">${pedido.codigoRastreio}</span></p>
        <button type="button" data-acao="entregar" data-id="${id}"
          class="${CLASSE_BOTAO} bg-emerald-600 hover:bg-emerald-700 text-white">Confirmar entrega</button>
        <button type="button" data-acao="historico" data-id="${id}"
          class="${CLASSE_BOTAO} bg-gray-700 hover:bg-gray-600 text-gray-200">Histórico</button>
      `;
    case 'entregue':
    case 'cancelado':
      return `
        <p class="text-xs text-gray-400">Estado final.</p>
        <button type="button" data-acao="historico" data-id="${id}"
          class="${CLASSE_BOTAO} bg-gray-700 hover:bg-gray-600 text-gray-200">Histórico</button>
      `;
    default:
      return assercaoExaustiva(pedido);
  }
}

function criarCard(registro: PedidoComHistorico): HTMLElement {
  const { pedido, historico } = registro;
  const ultimaData = historico[historico.length - 1]?.data ?? '';
  const card = createEl('article', {
    className: 'rounded-xl border border-gray-700 bg-gray-800 p-4 sm:p-5 space-y-3',
  });
  card.dataset.pedido = pedido.id;
  card.innerHTML = `
    <header class="flex flex-wrap items-start justify-between gap-2">
      <div>
        <div class="flex items-center gap-2">
          <span class="text-xs font-mono text-gray-500">${pedido.id}</span>
          <span class="text-[11px] font-bold uppercase rounded-full px-2 py-0.5 ${BADGE_STATUS[pedido.status]}">${ROTULO_STATUS[pedido.status]}</span>
        </div>
        <h3 class="text-lg font-semibold mt-1">${escapeHtml(pedido.cliente)}</h3>
      </div>
      <p class="text-lg font-bold text-emerald-400">${formatarMoeda(pedido.valor)}</p>
    </header>
    <p class="text-xs text-gray-400">Atualizado em ${formatarData(ultimaData)}</p>
    <div class="flex flex-wrap items-end gap-2 border-t border-gray-700/60 pt-3">${criarAcoes(pedido)}</div>
  `;
  return card;
}

function renderLista(): void {
  const registros = gerenciador.listar().filter((registro) => filtro === 'todos' || registro.pedido.status === filtro);

  if (registros.length === 0) {
    const vazio = createEl('p', {
      className: 'text-gray-500 italic text-center py-8 border border-dashed border-gray-700 rounded-lg',
      text: 'Nenhum pedido neste filtro.',
    });
    listaPedidos.replaceChildren(vazio);
    return;
  }

  listaPedidos.replaceChildren(...registros.map(criarCard));
}

function renderHistorico(): void {
  if (!selecionado) {
    painelHistorico.innerHTML = `
      <h2 class="text-lg font-semibold mb-2">Histórico</h2>
      <p class="text-sm text-gray-500 italic">Selecione um pedido e clique em “Histórico”.</p>
    `;
    return;
  }

  const registro = gerenciador.listar().find((item) => item.pedido.id === selecionado);
  if (!registro) {
    selecionado = null;
    renderHistorico();
    return;
  }

  const eventos = registro.historico
    .map((evento, indice) => {
      const anterior = registro.historico[indice - 1]?.status;
      const rotuloAnterior = anterior ? ROTULO_STATUS[anterior] : 'Início';
      return `
        <li class="rounded-lg border border-gray-700 bg-gray-900/60 p-3">
          <div class="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-wide text-gray-400">
            <span>${rotuloAnterior}</span>
            <span aria-hidden="true">→</span>
            <span class="${COR_TEXTO_STATUS[evento.status]} font-bold">${ROTULO_STATUS[evento.status]}</span>
            <time class="ml-auto normal-case tracking-normal text-gray-500">${formatarData(evento.data)}</time>
          </div>
          <p class="mt-1 text-sm text-gray-200">${escapeHtml(evento.descricao)}</p>
        </li>
      `;
    })
    .join('');

  painelHistorico.innerHTML = `
    <div class="flex items-start justify-between gap-2 mb-3">
      <div>
        <h2 class="text-lg font-semibold">Histórico</h2>
        <p class="text-xs font-mono text-gray-500">${registro.pedido.id}</p>
      </div>
      <span class="text-[11px] font-bold uppercase rounded-full px-2 py-0.5 ${BADGE_STATUS[registro.pedido.status]}">${ROTULO_STATUS[registro.pedido.status]}</span>
    </div>
    <p class="text-sm text-gray-300 mb-3">${escapeHtml(registro.pedido.cliente)} · ${formatarMoeda(registro.pedido.valor)}</p>
    <ol class="space-y-2">${eventos}</ol>
  `;
}

function renderTudo(): void {
  renderContadores();
  renderLista();
  renderHistorico();
}

function processarAcao(acao: string, id: string, card: HTMLElement): ResultadoAcao | null {
  switch (acao) {
    case 'pagar': {
      const metodo = qs<HTMLSelectElement>('[data-role="metodo"]', card)?.value;
      if (!isMetodoPagamento(metodo)) return { ok: false, erro: 'Método de pagamento inválido.' };
      return gerenciador.confirmarPagamento(id, metodo);
    }
    case 'despachar': {
      const transportadora = (qs<HTMLInputElement>('[data-role="transportadora"]', card)?.value ?? '').trim();
      const rastreio = (qs<HTMLInputElement>('[data-role="rastreio"]', card)?.value ?? '').trim();
      if (transportadora.length < 2) return { ok: false, erro: 'Informe a transportadora.' };
      return gerenciador.despacharPedido(id, transportadora, rastreio);
    }
    case 'entregar':
      return gerenciador.confirmarEntrega(id);
    case 'cancelar': {
      const motivo = (qs<HTMLInputElement>('[data-role="motivo"]', card)?.value ?? '').trim();
      if (motivo.length < 3) return { ok: false, erro: 'Informe o motivo do cancelamento (mínimo 3 caracteres).' };
      return gerenciador.cancelarPedido(id, motivo);
    }
    case 'historico':
      selecionado = id;
      renderHistorico();
      return null;
    default:
      return { ok: false, erro: 'Ação desconhecida.' };
  }
}

formPedido.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const resultado = gerenciador.criar(inputCliente.value, Number(inputValor.value));
  mostrarFeedback(resultado.ok ? resultado.mensagem : resultado.erro, resultado.ok);

  if (resultado.ok) {
    inputCliente.value = '';
    inputValor.value = '';
    inputCliente.focus();
  }
  renderTudo();
});

filtroSelect.addEventListener('change', () => {
  const valor = filtroSelect.value;
  filtro = isStatus(valor) ? valor : 'todos';
  renderLista();
});

listaPedidos.addEventListener('click', (evento) => {
  const alvo = evento.target;
  if (!(alvo instanceof HTMLElement)) return;

  const botao = alvo.closest<HTMLButtonElement>('button[data-acao]');
  if (!botao) return;

  const id = botao.dataset.id;
  const acao = botao.dataset.acao;
  const card = botao.closest<HTMLElement>('[data-pedido]');
  if (!id || !acao || !card) return;

  const resultado = processarAcao(acao, id, card);
  if (!resultado) return;

  mostrarFeedback(resultado.ok ? resultado.mensagem : resultado.erro, resultado.ok);
  renderTudo();
});

renderTudo();
