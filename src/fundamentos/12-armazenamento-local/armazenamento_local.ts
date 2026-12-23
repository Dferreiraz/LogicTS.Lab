import { getById } from '../../shared/dom';

type TrilhaFoco = 'TypeScript' | 'ReactJS' | 'Python';

interface PreferenciasLab {
  apelido: string;
  foco: TrilhaFoco;
  metaMinutos: number;
  atualizadoEm: string;
}

const STORAGE_KEY = 'logicts:preferencias:v1';

const PREFERENCIAS_PADRAO: PreferenciasLab = {
  apelido: 'Dev',
  foco: 'TypeScript',
  metaMinutos: 60,
  atualizadoEm: 'Nunca salvo',
};

const salvarStorage = <T>(chave: string, valor: T): void => {
  localStorage.setItem(chave, JSON.stringify(valor));
};

const lerStorage = <T>(chave: string, fallback: T): T => {
  const bruto: string | null = localStorage.getItem(chave);
  if (bruto === null) return fallback;

  try {
    return JSON.parse(bruto) as T;
  } catch {
    return fallback;
  }
};

const formPreferencias = getById<HTMLFormElement>('form-preferencias');
const inputApelido = getById<HTMLInputElement>('input-apelido');
const selectFoco = getById<HTMLSelectElement>('select-foco');
const inputMeta = getById<HTMLInputElement>('input-meta');
const btnResetar = getById<HTMLButtonElement>('btn-resetar');
const saidaStatus = getById<HTMLParagraphElement>('saida-status');
const saidaJson = getById<HTMLPreElement>('saida-json');

if (
  formPreferencias &&
  inputApelido &&
  selectFoco &&
  inputMeta &&
  btnResetar &&
  saidaStatus &&
  saidaJson
) {
  const sincronizarTela = (dados: PreferenciasLab, origem: string): void => {
    inputApelido.value = dados.apelido;
    selectFoco.value = dados.foco;
    inputMeta.value = String(dados.metaMinutos);

    saidaStatus.textContent = `Origem: ${origem}`;
    saidaJson.textContent = JSON.stringify(dados, null, 2);
  };

  // Carrega estado inicial persistido assim que a página abre
  const inicial: PreferenciasLab = lerStorage<PreferenciasLab>(STORAGE_KEY, PREFERENCIAS_PADRAO);
  const temSalvo: boolean = localStorage.getItem(STORAGE_KEY) !== null;
  sincronizarTela(
    inicial,
    temSalvo ? 'Recuperado do localStorage (sobrevive ao F5)' : 'Valores padrão',
  );

  formPreferencias.addEventListener('submit', (event: SubmitEvent) => {
    event.preventDefault();

    const apelido: string = inputApelido.value.trim() || 'Dev';
    const foco = selectFoco.value as TrilhaFoco;
    const metaBruta: number = Number(inputMeta.value);
    const metaMinutos: number = metaBruta >= 15 && metaBruta <= 480 ? metaBruta : 60;

    const novasPreferencias: PreferenciasLab = {
      apelido,
      foco,
      metaMinutos,
      atualizadoEm: new Date().toLocaleTimeString('pt-BR'),
    };

    salvarStorage<PreferenciasLab>(STORAGE_KEY, novasPreferencias);
    sincronizarTela(novasPreferencias, 'Salvo no localStorage');
  });

  btnResetar.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    sincronizarTela(PREFERENCIAS_PADRAO, 'Storage limpo (valores padrão)');
  });
}
