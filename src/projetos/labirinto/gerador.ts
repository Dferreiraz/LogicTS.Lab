import type { MatrizLabirinto, ConfigLabirinto } from './types';

export function gerarLabirinto(config: ConfigLabirinto): MatrizLabirinto {
    const { largura, altura, densidadeParedes } = config;
    
    // 1. Cria matriz vazia preenchida com 0 (caminhos)
    const matriz: MatrizLabirinto = Array(altura)
        .fill(null)
        .map(() => Array(largura).fill(0));

    // 2. Preenche aleatoriamente baseado na densidade
    for (let y = 0; y < altura; y++) {
        const linha = matriz[y];
        if (!linha) continue;
        for (let x = 0; x < largura; x++) {
            // Math.random() gera 0.0 a 1.0. Se for menor que densidade, vira parede
            if (Math.random() < densidadeParedes) {
                linha[x] = 1;
            }
        }
    }

    // 3. Garante início e fim sempre livres
    const primeiraLinha = matriz[0];
    const ultimaLinha = matriz[altura - 1];
    if (primeiraLinha) primeiraLinha[0] = 0; // Canto superior esquerdo
    if (ultimaLinha) ultimaLinha[largura - 1] = 0; // Canto inferior direito

    return matriz;
}