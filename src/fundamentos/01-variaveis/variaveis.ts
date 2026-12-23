import { getById } from '../../shared/dom';

const inputNome = getById<HTMLInputElement>('input-nome');
const inputIdade = getById<HTMLInputElement>('input-idade');
const botao = getById<HTMLButtonElement>('btn-processar');
const saidaPerfil = getById<HTMLParagraphElement>('saida-perfil');
const saidaStatus = getById<HTMLParagraphElement>('saida-status');

let nomeUsuario: string;
let idadeUsuario: number;
let statusCadastro: 'pendente' | 'concluido' = 'pendente';

if (inputNome && inputIdade && botao && saidaPerfil && saidaStatus) {
  saidaStatus.textContent = `Status inicial: ${statusCadastro}`;

  botao.addEventListener('click', () => {
    const nomeDigitado = inputNome.value.trim();
    const idadeDigitada = Number(inputIdade.value);

    if (!nomeDigitado || idadeDigitada <= 0) {
      saidaPerfil.textContent = 'Digite um nome válido e uma idade maior que zero.';
      return;
    }

    nomeUsuario = nomeDigitado;
    idadeUsuario = idadeDigitada;
    statusCadastro = 'concluido';

    saidaPerfil.textContent = `Aluno: ${nomeUsuario} | Idade: ${idadeUsuario} anos`;
    saidaStatus.textContent = `Status atualizado: ${statusCadastro}`;

    console.log({ nomeUsuario, idadeUsuario, statusCadastro });
  });
}
