import { describe, expect, it } from 'vitest';
import { calcularEstatisticas, gerarDadosMock } from './processador';

describe('calcularEstatisticas', () => {
  it('retorna zeros para uma lista vazia', () => {
    expect(calcularEstatisticas([])).toEqual({
      mediaTemp: 0,
      maxTemp: 0,
      minTemp: 0,
      totalRegistros: 0,
    });
  });

  it('calcula média, máxima, mínima e total', () => {
    const registros = [
      { dia: 'Seg', temperatura: 20, umidade: 50 },
      { dia: 'Ter', temperatura: 30, umidade: 60 },
      { dia: 'Qua', temperatura: 25, umidade: 70 },
    ];

    expect(calcularEstatisticas(registros)).toEqual({
      mediaTemp: 25,
      maxTemp: 30,
      minTemp: 20,
      totalRegistros: 3,
    });
  });

  it('arredonda a média para uma casa decimal', () => {
    const registros = [
      { dia: 'Seg', temperatura: 20, umidade: 50 },
      { dia: 'Ter', temperatura: 21, umidade: 60 },
      { dia: 'Qua', temperatura: 21, umidade: 70 },
    ];

    expect(calcularEstatisticas(registros).mediaTemp).toBe(20.7);
  });
});

describe('gerarDadosMock', () => {
  it('gera 7 registros para a semana', () => {
    const dados = gerarDadosMock('semana');
    expect(dados).toHaveLength(7);
    expect(dados[0]?.dia).toBe('Dom');
  });

  it('gera 30 registros para o mês', () => {
    const dados = gerarDadosMock('mes');
    expect(dados).toHaveLength(30);
    expect(dados.every((registro) => registro.temperatura >= 10)).toBe(true);
  });
});
