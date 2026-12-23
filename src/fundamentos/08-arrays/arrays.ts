import { getById } from '../../shared/dom';

const inputNota = getById<HTMLInputElement>('input-nota');
const btnAdicionar = getById<HTMLButtonElement>('btn-adicionar');
const btnLimpar = getById<HTMLButtonElement>('btn-limpar');
const saidaLista = getById<HTMLParagraphElement>('saida-lista');
const saidaAprovadas = getById<HTMLParagraphElement>('saida-aprovadas');
const saidaMedia = getById<HTMLParagraphElement>('saida-media');
const saidaPrimeira = getById<HTMLParagraphElement>('saida-primeira');

const notas: number[] = [6.5, 8, 9.5, 5];

if (
  inputNota &&
  btnAdicionar &&
  btnLimpar &&
  saidaLista &&
  saidaAprovadas &&
  saidaMedia &&
  saidaPrimeira
) {
  const renderizar = (): void => {
    if (notas.length === 0) {
      saidaLista.textContent = 'Notas: [ vazio ]';
      saidaAprovadas.textContent = 'Aprovadas (>= 7): [ vazio ]';
      saidaMedia.textContent = 'Média Geral: —';
      saidaPrimeira.textContent = 'Primeira Nota (índice 0): nenhuma';
      return;
    }

    // 1. filter + map encadeados com inferência de tipo
    const aprovadas: string[] = notas.filter((nota) => nota >= 7).map((nota) => nota.toFixed(1));

    // 2. reduce tipado para soma
    const soma: number = notas.reduce((acc, atual) => acc + atual, 0);
    const media: number = soma / notas.length;

    // 3. Acesso seguro ao índice 0 (noUncheckedIndexedAccess: number | undefined)
    const primeira: number | undefined = notas[0];

    saidaLista.textContent = `Notas: [ ${notas.join(', ')} ]`;
    saidaAprovadas.textContent = `Aprovadas (>= 7): [ ${aprovadas.join(', ') || 'nenhuma'} ]`;
    saidaMedia.textContent = `Média Geral: ${media.toFixed(2)}`;
    saidaPrimeira.textContent = `Primeira Nota (índice 0): ${primeira ?? 'nenhuma'}`;
  };

  btnAdicionar.addEventListener('click', () => {
    const valor: number = Number(inputNota.value);

    if (inputNota.value.trim() === '' || valor < 0 || valor > 10 || Number.isNaN(valor)) {
      return;
    }

    notas.push(valor);
    inputNota.value = '';
    inputNota.focus();
    renderizar();
  });

  btnLimpar.addEventListener('click', () => {
    notas.length = 0;
    renderizar();
  });
}
