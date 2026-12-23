import { getById } from '../../shared/dom';

interface OperacaoBancaria {
  readonly titular: string;
  readonly saldo: number;
  depositar(valor: number): { ok: boolean; mensagem: string };
  sacar(valor: number): { ok: boolean; mensagem: string };
  obterExtrato(): string[];
}

const formatarMoeda = (valor: number): string => {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
};

class ContaBancaria implements OperacaoBancaria {
  private historico: string[] = [];

  constructor(
    public readonly titular: string,
    private saldoAtual: number,
  ) {
    this.historico.push(`[Abertura] Saldo inicial: ${formatarMoeda(saldoAtual)}`);
  }

  get saldo(): number {
    return this.saldoAtual;
  }

  depositar(valor: number): { ok: boolean; mensagem: string } {
    if (valor <= 0 || Number.isNaN(valor)) {
      return { ok: false, mensagem: 'Informe um valor positivo para depósito.' };
    }

    this.saldoAtual += valor;
    const registro = `[Depósito] +${formatarMoeda(valor)} -> Saldo: ${formatarMoeda(this.saldoAtual)}`;
    this.historico.push(registro);

    return { ok: true, mensagem: `Depósito de ${formatarMoeda(valor)} realizado.` };
  }

  sacar(valor: number): { ok: boolean; mensagem: string } {
    if (valor <= 0 || Number.isNaN(valor)) {
      return { ok: false, mensagem: 'Informe um valor positivo para saque.' };
    }

    if (valor > this.saldoAtual) {
      return { ok: false, mensagem: 'Saldo insuficiente para este saque.' };
    }

    this.saldoAtual -= valor;
    const registro = `[Saque] -${formatarMoeda(valor)} -> Saldo: ${formatarMoeda(this.saldoAtual)}`;
    this.historico.push(registro);

    return { ok: true, mensagem: `Saque de ${formatarMoeda(valor)} realizado.` };
  }

  obterExtrato(): string[] {
    return [...this.historico];
  }
}

const conta = new ContaBancaria('Davi Ferreira', 1000);

const inputValor = getById<HTMLInputElement>('input-valor');
const btnDepositar = getById<HTMLButtonElement>('btn-depositar');
const btnSacar = getById<HTMLButtonElement>('btn-sacar');
const saidaTitular = getById<HTMLParagraphElement>('saida-titular');
const saidaSaldo = getById<HTMLParagraphElement>('saida-saldo');
const saidaMensagem = getById<HTMLParagraphElement>('saida-mensagem');
const saidaExtrato = getById<HTMLPreElement>('saida-extrato');

if (
  inputValor &&
  btnDepositar &&
  btnSacar &&
  saidaTitular &&
  saidaSaldo &&
  saidaMensagem &&
  saidaExtrato
) {
  saidaTitular.textContent = `Titular: ${conta.titular}`;

  const atualizarPainel = (mensagem: string, sucesso: boolean): void => {
    saidaSaldo.textContent = `Saldo Atual: ${formatarMoeda(conta.saldo)}`;
    saidaMensagem.textContent = `Status: ${mensagem}`;
    saidaMensagem.className = sucesso ? 'text-emerald-400' : 'text-red-400';
    saidaExtrato.textContent = conta.obterExtrato().slice(-5).join('\n');
    inputValor.value = '';
    inputValor.focus();
  };

  btnDepositar.addEventListener('click', () => {
    const valor: number = Number(inputValor.value);
    const resultado = conta.depositar(valor);
    atualizarPainel(resultado.mensagem, resultado.ok);
  });

  btnSacar.addEventListener('click', () => {
    const valor: number = Number(inputValor.value);
    const resultado = conta.sacar(valor);
    atualizarPainel(resultado.mensagem, resultado.ok);
  });
}
