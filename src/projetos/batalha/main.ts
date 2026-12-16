import { getById } from '../../shared/dom';
import { Heroi, Monstro } from './personagens';
import { iniciarBatalha } from './motor-batalha';
import type { LogBatalha, StatusCombate } from './types';

if (typeof document !== 'undefined') {
    const btnBatalhar = getById<HTMLButtonElement>('btnBatalhar');
    const logContainer = getById<HTMLDivElement>('logContainer');
    if (!btnBatalhar || !logContainer) {
        throw new Error('Elementos da batalha não encontrados no DOM.');
    }

    btnBatalhar.addEventListener('click', () => {
        // Cria novas instâncias a cada batalha para resetar status
        const barry = new Heroi("Barry");
        const dragao = new Monstro("Dragão Ancião");

        const resultado = iniciarBatalha(barry, dragao);
        renderizarLogs(resultado);
    });

    function renderizarLogs(status: StatusCombate) {
        if (!logContainer) return;
        
        let html = `<div class="space-y-2 max-h-96 overflow-y-auto p-4 bg-gray-900 rounded-lg border border-gray-700">`;
        html += `<h3 class="text-xl font-bold mb-4 text-center ${status.vencedor === 'Barry' ? 'text-green-400' : 'text-red-400'}">
                    Vencedor: ${status.vencedor} em ${status.turnos} turnos!
                 </h3>`;

        status.logs.forEach((log: LogBatalha) => {
            const corTexto = log.tipo === 'critico' ? 'text-yellow-400 font-bold' : 
                           log.tipo === 'erro' ? 'text-gray-500 italic' : 'text-gray-300';
            
            html += `<p class="${corTexto} text-sm border-l-2 pl-3 py-1 ${log.tipo === 'critico' ? 'border-yellow-500' : 'border-gray-600'}">
                        [Turno ${log.turno}] ${log.mensagem}
                     </p>`;
        });

        html += `</div>`;
        logContainer.innerHTML = html;
    }
}