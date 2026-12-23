import { getById } from '../../shared/dom';

type Operador = 'AND' | 'OR';

const selectOperador = getById<HTMLSelectElement>('select-operador');
const inputA = getById<HTMLInputElement>('input-a');
const inputB = getById<HTMLInputElement>('input-b');
const saidaExpressao = getById<HTMLParagraphElement>('saida-expressao');
const saidaResultado = getById<HTMLParagraphElement>('saida-resultado');
const cabecalhoOperador = getById<HTMLTableCellElement>('cabecalho-operador');

const linhaTT = getById<HTMLTableRowElement>('linha-tt');
const linhaTF = getById<HTMLTableRowElement>('linha-tf');
const linhaFT = getById<HTMLTableRowElement>('linha-ft');
const linhaFF = getById<HTMLTableRowElement>('linha-ff');

const resTT = getById<HTMLTableCellElement>('res-tt');
const resTF = getById<HTMLTableCellElement>('res-tf');
const resFT = getById<HTMLTableCellElement>('res-ft');
const resFF = getById<HTMLTableCellElement>('res-ff');

const avaliar = (a: boolean, b: boolean, op: Operador): boolean => {
  return op === 'AND' ? a && b : a || b;
};

const pintarCelula = (celula: HTMLTableCellElement, valor: boolean): void => {
  celula.textContent = String(valor);
  celula.className = valor ? 'py-2.5 font-bold text-blue-400' : 'py-2.5 font-bold text-red-400';
};

if (
  selectOperador &&
  inputA &&
  inputB &&
  saidaExpressao &&
  saidaResultado &&
  cabecalhoOperador &&
  linhaTT &&
  linhaTF &&
  linhaFT &&
  linhaFF &&
  resTT &&
  resTF &&
  resFT &&
  resFF
) {
  const atualizarTabela = () => {
    const a: boolean = inputA.checked;
    const b: boolean = inputB.checked;
    const op = selectOperador.value as Operador;
    const simbolo: string = op === 'AND' ? '&&' : '||';
    const resultado: boolean = avaliar(a, b, op);

    cabecalhoOperador.textContent = `A ${simbolo} B`;
    saidaExpressao.textContent = `${a} ${simbolo} ${b}`;
    saidaResultado.textContent = String(resultado);

    saidaResultado.className = resultado
      ? 'text-2xl font-bold text-blue-400'
      : 'text-2xl font-bold text-red-400';

    pintarCelula(resTT, avaliar(true, true, op));
    pintarCelula(resTF, avaliar(true, false, op));
    pintarCelula(resFT, avaliar(false, true, op));
    pintarCelula(resFF, avaliar(false, false, op));

    linhaTT.classList.remove('bg-gray-700/60');
    linhaTF.classList.remove('bg-gray-700/60');
    linhaFT.classList.remove('bg-gray-700/60');
    linhaFF.classList.remove('bg-gray-700/60');

    if (a && b) linhaTT.classList.add('bg-gray-700/60');
    if (a && !b) linhaTF.classList.add('bg-gray-700/60');
    if (!a && b) linhaFT.classList.add('bg-gray-700/60');
    if (!a && !b) linhaFF.classList.add('bg-gray-700/60');
  };

  selectOperador.addEventListener('change', atualizarTabela);
  inputA.addEventListener('change', atualizarTabela);
  inputB.addEventListener('change', atualizarTabela);
}
