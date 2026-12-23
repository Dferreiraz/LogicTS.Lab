import { getById } from '../../shared/dom';

interface GeoLocal {
  name: string;
  admin1?: string;
  country: string;
  latitude: number;
  longitude: number;
}

interface GeoResponse {
  results?: GeoLocal[];
}

interface ForecastResponse {
  current: {
    temperature_2m: number;
    wind_speed_10m: number;
    weather_code: number;
  };
}

interface ClimaAtual {
  localFormatado: string;
  condicao: string;
  temperatura: number;
  vento: number;
}

function isRecord(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null;
}

/** Valida em runtime um item da resposta de geolocalização. */
function isGeoLocal(valor: unknown): valor is GeoLocal {
  if (!isRecord(valor)) return false;
  return (
    typeof valor.name === 'string' &&
    typeof valor.country === 'string' &&
    typeof valor.latitude === 'number' &&
    typeof valor.longitude === 'number' &&
    (valor.admin1 === undefined || typeof valor.admin1 === 'string')
  );
}

/** Valida em runtime o payload de geolocalização da Open-Meteo. */
function isGeoResponse(valor: unknown): valor is GeoResponse {
  if (!isRecord(valor)) return false;
  if (valor.results === undefined) return true;
  return Array.isArray(valor.results) && valor.results.every(isGeoLocal);
}

/** Valida em runtime o payload de previsão da Open-Meteo. */
function isForecastResponse(valor: unknown): valor is ForecastResponse {
  if (!isRecord(valor) || !isRecord(valor.current)) return false;
  const { current } = valor;
  return (
    typeof current.temperature_2m === 'number' &&
    typeof current.wind_speed_10m === 'number' &&
    typeof current.weather_code === 'number'
  );
}

const descreverCodigoClima = (codigo: number): string => {
  if (codigo === 0) return 'Céu limpo';
  if (codigo <= 3) return 'Parcialmente nublado';
  if (codigo <= 48) return 'Nevoeiro';
  if (codigo <= 67) return 'Chuva';
  if (codigo <= 77) return 'Neve';
  if (codigo <= 82) return 'Pancadas de chuva';
  return 'Tempestade';
};

const buscarClimaPorCidade = async (cidade: string): Promise<ClimaAtual> => {
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=1&language=pt`;
  const geoRes = await fetch(geoUrl);

  if (!geoRes.ok) {
    throw new Error(`Erro HTTP na geolocalização: ${geoRes.status}`);
  }

  const geoDados: unknown = await geoRes.json();

  if (!isGeoResponse(geoDados)) {
    throw new Error('Resposta de geolocalização inválida.');
  }

  const primeiroLocal: GeoLocal | undefined = geoDados.results?.[0];

  if (!primeiroLocal) {
    throw new Error(`Cidade "${cidade}" não encontrada.`);
  }

  const { name, admin1, country, latitude, longitude } = primeiroLocal;
  const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code`;
  const forecastRes = await fetch(forecastUrl);

  if (!forecastRes.ok) {
    throw new Error(`Erro HTTP na previsão: ${forecastRes.status}`);
  }

  const forecastDados: unknown = await forecastRes.json();

  if (!isForecastResponse(forecastDados)) {
    throw new Error('Resposta de previsão inválida.');
  }

  const regiao = admin1 ? `${name} - ${admin1} (${country})` : `${name} (${country})`;

  return {
    localFormatado: regiao,
    condicao: descreverCodigoClima(forecastDados.current.weather_code),
    temperatura: forecastDados.current.temperature_2m,
    vento: forecastDados.current.wind_speed_10m,
  };
};

const formClima = getById<HTMLFormElement>('form-clima');
const inputCidade = getById<HTMLInputElement>('input-cidade');
const btnBuscar = getById<HTMLButtonElement>('btn-buscar');
const saidaLocal = getById<HTMLParagraphElement>('saida-local');
const saidaCondicao = getById<HTMLParagraphElement>('saida-condicao');
const saidaTemperatura = getById<HTMLParagraphElement>('saida-temperatura');
const saidaVento = getById<HTMLParagraphElement>('saida-vento');

if (
  formClima &&
  inputCidade &&
  btnBuscar &&
  saidaLocal &&
  saidaCondicao &&
  saidaTemperatura &&
  saidaVento
) {
  formClima.addEventListener('submit', async (event: SubmitEvent) => {
    event.preventDefault();

    const cidade: string = inputCidade.value.trim();
    if (cidade === '') return;

    btnBuscar.disabled = true;
    btnBuscar.textContent = 'Buscando...';
    saidaLocal.textContent = 'Local: Consultando API...';
    saidaCondicao.textContent = 'Condição: —';
    saidaTemperatura.textContent = 'Temperatura: —';
    saidaVento.textContent = 'Vento: —';

    try {
      const clima: ClimaAtual = await buscarClimaPorCidade(cidade);

      saidaLocal.textContent = `Local: ${clima.localFormatado}`;
      saidaCondicao.textContent = `Condição: ${clima.condicao}`;
      saidaTemperatura.textContent = `Temperatura: ${clima.temperatura.toFixed(1)} °C`;
      saidaVento.textContent = `Vento: ${clima.vento.toFixed(1)} km/h`;
    } catch (erro: unknown) {
      const mensagem = erro instanceof Error ? erro.message : 'Falha desconhecida na requisição.';
      saidaLocal.textContent = `Erro: ${mensagem}`;
    } finally {
      btnBuscar.disabled = false;
      btnBuscar.textContent = 'Buscar';
    }
  });
}
