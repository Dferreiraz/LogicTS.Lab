import { getById } from '../../shared/dom';

const resultado = getById<HTMLParagraphElement>('resultado');
const subtitulo = getById<HTMLParagraphElement>('subtitulo');
const botao = getById<HTMLButtonElement>('btn-saudar');

if (resultado && subtitulo && botao) {
  botao.addEventListener('click', () => {
    console.log('Hello, World!! TypeScript Funcionando.');

    resultado.textContent = 'Hello, World!';
    subtitulo.textContent = 'Seu primeiro código em TypeScript está rodando.';
  });
}
