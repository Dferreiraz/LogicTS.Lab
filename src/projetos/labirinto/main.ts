import { getById } from '../../shared/dom';
import { gerarLabirinto } from './gerador';
import type { ConfigLabirinto } from './types';

if (typeof document !== 'undefined') {
    const btnGerar = getById<HTMLButtonElement>('btnGerar');
    const containerLabirinto = getById<HTMLDivElement>('containerLabirinto');
    const inputTamanho = getById<HTMLInputElement>('inputTamanho');
    const inputDensidade = getById<HTMLInputElement>('inputDensidade');
    if (!btnGerar || !containerLabirinto || !inputTamanho || !inputDensidade) {
        throw new Error('Elementos do labirinto não encontrados no DOM.');
    }

    function renderizarLabirinto(matriz: number[][]) {
        if (!containerLabirinto) return;
        
        containerLabirinto.innerHTML = '';
        const altura = matriz.length;
        const largura = matriz[0]?.length ?? 0;

        // Define grid CSS dinamicamente baseado no tamanho
        containerLabirinto.style.gridTemplateColumns = `repeat(${largura}, 1fr)`;
        containerLabirinto.style.gridTemplateRows = `repeat(${altura}, 1fr)`;

        matriz.forEach((linha, y) => {
            linha.forEach((celula, x) => {
                const div = document.createElement('div');
                
                // Classes base + destaque de início/fim
                const isInicio = x === 0 && y === 0;
                const isFim = x === largura - 1 && y === altura - 1;
                const corCelula = celula === 1
                    ? 'bg-gray-700 border border-gray-600'
                    : 'bg-green-900/40 border border-green-800/50';
                const corDestaque = isInicio ? 'bg-blue-500' : isFim ? 'bg-red-500' : corCelula;

                div.className = ['w-full', 'h-full', 'rounded-sm', corDestaque].join(' ');
                div.title = `(${x}, ${y})`; // Tooltip com coordenadas
                containerLabirinto.appendChild(div);
            });
        });
    }

    btnGerar.addEventListener('click', () => {
        const tamanho = parseInt(inputTamanho.value) || 15;
        const densidade = parseFloat(inputDensidade.value) || 0.3;

        // Validação básica
        const tamanhoValido = Math.max(5, Math.min(30, tamanho));
        const densidadeValida = Math.max(0.1, Math.min(0.7, densidade));

        const config: ConfigLabirinto = {
            largura: tamanhoValido,
            altura: tamanhoValido,
            densidadeParedes: densidadeValida
        };

        const labirinto = gerarLabirinto(config);
        renderizarLabirinto(labirinto);
    });

    // Gera um labirinto inicial ao carregar
    const configInicial: ConfigLabirinto = { largura: 15, altura: 15, densidadeParedes: 0.3 };
    renderizarLabirinto(gerarLabirinto(configInicial));
}