import { GerenciadorPedidos, LocalStoragePedidos, STORAGE_KEY } from './store';
import { inicializarUI } from './ui';

/**
 * Ponto de entrada do Gerenciador de Pedidos.
 * Monta o gerenciador (regras + persistência) e entrega a interface.
 */
const gerenciador = new GerenciadorPedidos(new LocalStoragePedidos(STORAGE_KEY));
gerenciador.carregar();
inicializarUI(gerenciador);
