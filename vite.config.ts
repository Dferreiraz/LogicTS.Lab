import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

export default defineConfig({
  // Caminhos relativos no build: funciona em qualquer subpasta (GitHub Pages).
  base: './',
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        hub: resolve('index.html'),
        // Fundamentos
        helloWorld: resolve('src/fundamentos/00-hello-world/index.html'),
        variaveis: resolve('src/fundamentos/01-variaveis/index.html'),
        tiposPrimitivos: resolve('src/fundamentos/02-tipos-primitivos/index.html'),
        operadoresLogicos: resolve('src/fundamentos/03-operadores-logicos/index.html'),
        tabelaVerdade: resolve('src/fundamentos/04-tabela-verdade/index.html'),
        estruturasCondicionais: resolve('src/fundamentos/05-estruturas-condicionais/index.html'),
        estruturasRepeticao: resolve('src/fundamentos/06-estruturas-repeticao/index.html'),
        funcoes: resolve('src/fundamentos/07-funcoes/index.html'),
        // Projetos
        analisador: resolve('src/projetos/analisador/index.html'),
        batalha: resolve('src/projetos/batalha/index.html'),
        clima: resolve('src/projetos/clima/index.html'),
        inventario: resolve('src/projetos/inventario/index.html'),
        labirinto: resolve('src/projetos/labirinto/index.html'),
      },
    },
  },
})