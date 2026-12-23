import { getById } from '../../shared/dom';

type Categoria = 'Hardware' | 'Periférico' | 'Software';

interface Produto {
  readonly id: number;
  nome: string;
  preco: number;
  categoria: Categoria;
}

// Utility Type: deriva o tipo de criação removendo o "id" gerado automaticamente
type NovoProduto = Omit<Produto, 'id'>;

const catalogo: Produto[] = [
  { id: 1, nome: 'Teclado Mecânico', preco: 350, categoria: 'Hardware' },
  { id: 2, nome: 'Mouse Sem Fio', preco: 180, categoria: 'Periférico' },
];

const criarProduto = (dados: NovoProduto): Produto => {
  const ultimoItem: Produto | undefined = catalogo[catalogo.length - 1];
  const proximoId: number = ultimoItem ? ultimoItem.id + 1 : 1;

  return {
    id: proximoId,
    ...dados,
  };
};

const formatarReais = (valor: number): string => {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
};

const inputNome = getById<HTMLInputElement>('input-nome');
const inputPreco = getById<HTMLInputElement>('input-preco');
const selectCategoria = getById<HTMLSelectElement>('select-categoria');
const btnCadastrar = getById<HTMLButtonElement>('btn-cadastrar');
const saidaCatalogo = getById<HTMLPreElement>('saida-catalogo');
const saidaResumo = getById<HTMLParagraphElement>('saida-resumo');

if (inputNome && inputPreco && selectCategoria && btnCadastrar && saidaCatalogo && saidaResumo) {
  const renderizar = (): void => {
    const linhas: string[] = catalogo.map(
      (item) => `#${item.id} [${item.categoria}] ${item.nome} — ${formatarReais(item.preco)}`,
    );

    const valorTotal: number = catalogo.reduce((acc, item) => acc + item.preco, 0);

    saidaCatalogo.textContent = linhas.join('\n');
    saidaResumo.textContent = `Total em Catálogo: ${formatarReais(valorTotal)} (${catalogo.length} itens)`;
  };

  btnCadastrar.addEventListener('click', () => {
    const nome: string = inputNome.value.trim();
    const preco: number = Number(inputPreco.value);
    const categoria = selectCategoria.value as Categoria;

    if (nome === '' || preco <= 0 || Number.isNaN(preco)) {
      return;
    }

    const produtoCriado: Produto = criarProduto({ nome, preco, categoria });
    catalogo.push(produtoCriado);

    inputNome.value = '';
    inputPreco.value = '';
    inputNome.focus();
    renderizar();
  });
}
