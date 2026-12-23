import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright-core';

/**
 * Captura screenshots do LogicTS.Lab (desktop e mobile).
 * Pré-requisito: dev server rodando. Uso:
 *   npm run dev
 *   npm run screenshots
 * Variáveis: BASE_URL (default http://localhost:5173),
 *            CHROME_PATH (default: Chrome do Windows),
 *            SAIDA (default docs/screenshots).
 */
const BASE_URL = process.env.BASE_URL ?? 'http://localhost:5173';
const CHROME_PATH =
  process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const SAIDA = process.env.SAIDA ?? 'docs/screenshots';

const paginas = [
  { slug: 'hub', caminho: '/' },
  { slug: 'pedidos', caminho: '/projetos/pedidos/' },
  { slug: 'batalha', caminho: '/projetos/batalha/' },
  { slug: 'clima', caminho: '/projetos/clima/' },
  { slug: 'tabela-verdade', caminho: '/fundamentos/04-tabela-verdade/' },
];

const pedidosDemo = [
  {
    pedido: {
      status: 'criado',
      id: 'PED-1A2B3C4D',
      cliente: 'Ana Souza',
      valor: 189.9,
      criadoEm: '2026-12-20T10:00:00.000Z',
    },
    historico: [
      { status: 'criado', descricao: 'Pedido criado.', data: '2026-12-20T10:00:00.000Z' },
    ],
  },
  {
    pedido: {
      status: 'enviado',
      id: 'PED-5E6F7G8H',
      cliente: 'Bruno Lima',
      valor: 349.5,
      codigoRastreio: 'BR123456789TS',
      transportadora: 'Correios',
      enviadoEm: '2026-12-21T14:30:00.000Z',
    },
    historico: [
      { status: 'criado', descricao: 'Pedido criado.', data: '2026-12-21T09:00:00.000Z' },
      {
        status: 'pago',
        descricao: 'Pagamento confirmado via PIX.',
        data: '2026-12-21T10:15:00.000Z',
      },
      {
        status: 'enviado',
        descricao: 'Despachado pela Correios (rastreio BR123456789TS).',
        data: '2026-12-21T14:30:00.000Z',
      },
    ],
  },
  {
    pedido: {
      status: 'entregue',
      id: 'PED-9I0J1K2L',
      cliente: 'Carla Mendes',
      valor: 79.9,
      codigoRastreio: 'BR987654321TS',
      entregueEm: '2026-12-22T16:45:00.000Z',
    },
    historico: [
      { status: 'criado', descricao: 'Pedido criado.', data: '2026-12-19T08:00:00.000Z' },
      {
        status: 'pago',
        descricao: 'Pagamento confirmado via Cartão.',
        data: '2026-12-19T08:20:00.000Z',
      },
      {
        status: 'enviado',
        descricao: 'Despachado pela Correios (rastreio BR987654321TS).',
        data: '2026-12-20T11:00:00.000Z',
      },
      {
        status: 'entregue',
        descricao: 'Entrega confirmada ao cliente.',
        data: '2026-12-22T16:45:00.000Z',
      },
    ],
  },
];

async function prepararPagina(page, slug) {
  if (slug !== 'pedidos') return;
  await page.evaluate((dados) => {
    localStorage.setItem('logicts_pedidos_v1', JSON.stringify(dados));
  }, pedidosDemo);
  await page.reload({ waitUntil: 'networkidle' });
}

async function capturarDesktop(browser, pagina) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  await page.goto(`${BASE_URL}${pagina.caminho}`, { waitUntil: 'networkidle' });
  await prepararPagina(page, pagina.slug);
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${SAIDA}/${pagina.slug}-desktop.png`, fullPage: false });
  await context.close();
}

async function capturarMobile(browser, pagina) {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  await page.goto(`${BASE_URL}${pagina.caminho}`, { waitUntil: 'networkidle' });
  await prepararPagina(page, pagina.slug);

  // Emulação real de dispositivo via CDP.
  const client = await context.newCDPSession(page);
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
    screenWidth: 390,
    screenHeight: 844,
    screenOrientation: { angle: 0, type: 'portraitPrimary' },
    fromSurface: true,
    captureBeyondViewport: false,
  });

  await page.waitForTimeout(600);

  const metricas = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));

  if (metricas.scrollWidth > metricas.clientWidth) {
    throw new Error(
      `Overflow horizontal em ${pagina.slug} (mobile): ` +
        `scrollWidth=${metricas.scrollWidth} > clientWidth=${metricas.clientWidth}`,
    );
  }

  await page.screenshot({ path: `${SAIDA}/${pagina.slug}-mobile.png`, fullPage: false });
  console.log(`ok ${pagina.slug}-mobile (${metricas.scrollWidth} <= ${metricas.clientWidth})`);
  await context.close();
}

await mkdir(SAIDA, { recursive: true });
const browser = await chromium.launch({ executablePath: CHROME_PATH });

try {
  for (const pagina of paginas) {
    await capturarDesktop(browser, pagina);
    await capturarMobile(browser, pagina);
    console.log(`ok ${pagina.slug}`);
  }
} finally {
  await browser.close();
}
