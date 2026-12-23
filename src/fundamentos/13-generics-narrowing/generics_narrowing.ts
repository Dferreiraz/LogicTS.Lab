import { getById } from '../../shared/dom';

type Resultado<T> =
  { status: 'sucesso'; dado: T; tipoDetectado: string } | { status: 'erro'; motivo: string };

interface RegistroGenerico<T> {
  ordem: number;
  valor: T;
}

const criarHistorico = <T>(): {
  adicionar: (valor: T) => RegistroGenerico<T>[];
  listar: () => RegistroGenerico<T>[];
} => {
  const itens: RegistroGenerico<T>[] = [];

  return {
    adicionar: (valor: T): RegistroGenerico<T>[] => {
      itens.push({ ordem: itens.length + 1, valor });
      return [...itens];
    },
    listar: (): RegistroGenerico<T>[] => [...itens],
  };
};

const analisarNumero = (bruto: string): Resultado<number> => {
  const limpo: string = bruto.trim();
  if (limpo === '') {
    return { status: 'erro', motivo: 'Campo vazio para modo numérico.' };
  }

  const convertido: number = Number(limpo);
  if (Number.isNaN(convertido)) {
    return { status: 'erro', motivo: `"${limpo}" não é um número válido.` };
  }

  return {
    status: 'sucesso',
    dado: convertido * 2,
    tipoDetectado: typeof convertido,
  };
};

const analisarTexto = (bruto: string): Resultado<string> => {
  const limpo: string = bruto.trim();
  if (limpo.length < 3) {
    return { status: 'erro', motivo: 'Digite ao menos 3 caracteres.' };
  }

  return {
    status: 'sucesso',
    dado: limpo.toUpperCase(),
    tipoDetectado: typeof limpo,
  };
};

const formValidador = getById<HTMLFormElement>('form-validador');
const selectModo = getById<HTMLSelectElement>('select-modo');
const inputValor = getById<HTMLInputElement>('input-valor');
const saidaResultado = getById<HTMLParagraphElement>('saida-resultado');
const saidaHistorico = getById<HTMLParagraphElement>('saida-historico');

const historico = criarHistorico<string | number>();

if (formValidador && selectModo && inputValor && saidaResultado && saidaHistorico) {
  formValidador.addEventListener('submit', (event: SubmitEvent) => {
    event.preventDefault();

    const modo = selectModo.value as 'numero' | 'texto';
    const resultado: Resultado<number | string> =
      modo === 'numero' ? analisarNumero(inputValor.value) : analisarTexto(inputValor.value);

    if (resultado.status === 'erro') {
      saidaResultado.textContent = `Erro: ${resultado.motivo}`;
      saidaResultado.className = 'text-red-400 font-bold';
      return;
    }

    const registros = historico.adicionar(resultado.dado);
    const resumo = registros.map((item) => `#${item.ordem}:${item.valor}`).join(' | ');

    saidaResultado.textContent = `Sucesso (${resultado.tipoDetectado}): ${resultado.dado}`;
    saidaResultado.className = 'text-emerald-400 font-bold';
    saidaHistorico.textContent = `Histórico Genérico: [ ${resumo} ]`;

    inputValor.value = '';
    inputValor.focus();
  });
}
