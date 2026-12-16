import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'

/** Rota curta -> pasta real (sem `index.html`). */
const ROTAS_CURTAS: Record<string, string> = {
  // Fundamentos
  '/hello-world': 'fundamentos/00-hello-world',
  '/variaveis': 'fundamentos/01-variaveis',
  '/tipos-primitivos': 'fundamentos/02-tipos-primitivos',
  '/operadores-logicos': 'fundamentos/03-operadores-logicos',
  '/tabela-verdade': 'fundamentos/04-tabela-verdade',
  '/estruturas-condicionais': 'fundamentos/05-estruturas-condicionais',
  '/estruturas-repeticao': 'fundamentos/06-estruturas-repeticao',
  '/funcoes': 'fundamentos/07-funcoes',
  '/arrays': 'fundamentos/08-arrays',
  '/estrutura-dados': 'fundamentos/09-estrutura-dados',
  '/manipulacao-dom': 'fundamentos/10-manipulacao-dom',
  '/consumo-api': 'fundamentos/11-consumo-api',
  '/armazenamento-local': 'fundamentos/12-armazenamento-local',
  '/generics-narrowing': 'fundamentos/13-generics-narrowing',
  '/classes-poo': 'fundamentos/14-classes-poo',
  // Projetos
  '/analisador': 'projetos/analisador',
  '/batalha': 'projetos/batalha',
  '/clima': 'projetos/clima',
  '/inventario': 'projetos/inventario',
  '/labirinto': 'projetos/labirinto',
}

/**
 * Serve as rotas curtas a partir do HTML real, injetando `<base href>` com o
 * diretório verdadeiro para que CSS, JS, favicon e imagens relativos continuem
 * resolvendo na URL curta. Funciona em dev e em preview.
 */
function mpaShortRoutes(): Plugin {
  const criarHandler = (baseDir: string, dev: boolean) =>
    (req: IncomingMessage, res: ServerResponse, next: () => void): void => {
      const method = req.method ?? 'GET'
      if (method !== 'GET' && method !== 'HEAD') return next()

      const accept = req.headers.accept ?? ''
      if (!accept.includes('text/html')) return next()

      const url = new URL(req.url ?? '/', 'http://localhost')
      const pathname = url.pathname.replace(/\/+$/, '') || '/'
      const destino = ROTAS_CURTAS[pathname]
      if (!destino) return next()

      let html: string
      try {
        html = readFileSync(resolve(baseDir, destino, 'index.html'), 'utf8')
      } catch {
        return next()
      }

      const injecao = [
        `<base href="/${destino}/">`,
        dev ? '<script type="module" src="/@vite/client"></script>' : '',
      ]
        .filter(Boolean)
        .join('\n    ')

      html = html.replace(/<head([^>]*)>/i, (match) => `${match}\n    ${injecao}`)

      res.statusCode = 200
      res.setHeader('Content-Type', 'text/html; charset=utf-8')
      if (method === 'HEAD') return void res.end()
      res.end(html)
    }

  return {
    name: 'mpa-short-routes',
    configureServer(server) {
      server.middlewares.use(criarHandler(server.config.root, true))
    },
    configurePreviewServer(server) {
      server.middlewares.use(criarHandler(resolve(server.config.build.outDir), false))
    },
  }
}

/**
 * Garante paridade com GitHub Pages/Vercel: URLs de diretório sem barra final
 * e sem extensão são redirecionadas (301) para a versão com barra.
 * Ex.: /fundamentos/00-hello-world -> /fundamentos/00-hello-world/
 */
function mpaTrailingSlash(): Plugin {
  const handler = (req: IncomingMessage, res: ServerResponse, next: () => void): void => {
    const method = req.method ?? 'GET'
    if (method !== 'GET' && method !== 'HEAD') return next()

    const accept = req.headers.accept ?? ''
    if (!accept.includes('text/html')) return next()

    const url = new URL(req.url ?? '/', 'http://localhost')
    const { pathname, search } = url

    if (pathname.endsWith('/')) return next()
    if (pathname.startsWith('/@') || pathname.startsWith('/__') || pathname.startsWith('/node_modules/')) return next()

    const segmento = pathname.split('/').pop() ?? ''
    if (segmento.includes('.')) return next()

    res.statusCode = 301
    res.setHeader('Location', `${pathname}/${search}`)
    res.end()
  }

  return {
    name: 'mpa-trailing-slash',
    configureServer(server) {
      server.middlewares.use(handler)
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler)
    },
  }
}

export default defineConfig({
  root: 'src',
  base: './',
  appType: 'mpa',
  // public/ continua na raiz do repositório.
  publicDir: resolve('public'),
  plugins: [tailwindcss(), mpaShortRoutes(), mpaTrailingSlash()],
  build: {
    outDir: resolve('dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        hub: resolve('src/index.html'),
        // Fundamentos
        helloWorld: resolve('src/fundamentos/00-hello-world/index.html'),
        variaveis: resolve('src/fundamentos/01-variaveis/index.html'),
        tiposPrimitivos: resolve('src/fundamentos/02-tipos-primitivos/index.html'),
        operadoresLogicos: resolve('src/fundamentos/03-operadores-logicos/index.html'),
        tabelaVerdade: resolve('src/fundamentos/04-tabela-verdade/index.html'),
        estruturasCondicionais: resolve('src/fundamentos/05-estruturas-condicionais/index.html'),
        estruturasRepeticao: resolve('src/fundamentos/06-estruturas-repeticao/index.html'),
        funcoes: resolve('src/fundamentos/07-funcoes/index.html'),
        arrays: resolve('src/fundamentos/08-arrays/index.html'),
        estruturaDados: resolve('src/fundamentos/09-estrutura-dados/index.html'),
        manipulacaoDom: resolve('src/fundamentos/10-manipulacao-dom/index.html'),
        consumoApi: resolve('src/fundamentos/11-consumo-api/index.html'),
        armazenamentoLocal: resolve('src/fundamentos/12-armazenamento-local/index.html'),
        genericsNarrowing: resolve('src/fundamentos/13-generics-narrowing/index.html'),
        classesPoo: resolve('src/fundamentos/14-classes-poo/index.html'),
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
