import { afterEach, describe, expect, it, vi } from 'vitest';
import { Combatente } from './combatente';
import { iniciarBatalha } from './motor-batalha';
import { Heroi, Monstro } from './personagens';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Combatente', () => {
  it('aplica dano normal descontando a defesa', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);
    const atacante = new Combatente('Atacante', 100, 20, 0);
    const alvo = new Combatente('Alvo', 100, 10, 5);

    const resultado = atacante.atacar(alvo);

    expect(resultado).toEqual({ tipo: 'normal', dano: 15 });
    expect(alvo.vida).toBe(85);
  });

  it('nunca deixa o HP ficar negativo', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);
    const atacante = new Combatente('Atacante', 100, 50, 0);
    const alvo = new Combatente('Alvo', 10, 10, 0);

    atacante.atacar(alvo);
    atacante.atacar(alvo);

    expect(alvo.vida).toBe(0);
    expect(alvo.estaVivo).toBe(false);
  });

  it('aplica dano crítico dobrado', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.1);
    const atacante = new Combatente('Atacante', 100, 20, 0);
    const alvo = new Combatente('Alvo', 100, 10, 5);

    expect(atacante.atacar(alvo)).toEqual({ tipo: 'critico', dano: 35 });
  });

  it('zera o dano quando o ataque erra', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.95);
    const atacante = new Combatente('Atacante', 100, 20, 0);
    const alvo = new Combatente('Alvo', 100, 10, 5);

    expect(atacante.atacar(alvo)).toEqual({ tipo: 'erro', dano: 0 });
    expect(alvo.vida).toBe(100);
  });
});

describe('iniciarBatalha', () => {
  it('encerra com um vencedor e sem HP negativo', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);
    const heroi = new Heroi('Herói');
    const monstro = new Monstro('Monstro');

    const status = iniciarBatalha(heroi, monstro);

    expect(status.vencedor).toBe('Herói');
    expect(status.logs.length).toBeGreaterThan(0);
    expect(status.turnos).toBeGreaterThan(1);
    expect(heroi.vida).toBeGreaterThanOrEqual(0);
    expect(monstro.vida).toBeGreaterThanOrEqual(0);
  });
});
