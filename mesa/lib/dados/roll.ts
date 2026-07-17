import { DiceRoll } from "@dice-roller/rpg-dice-roller";

export type ResultadoRolagem = {
  total: number;
  /** Texto legível com o detalhe, ex.: "4d6dl1: [5, 2d, 4, 6] = 15". */
  output: string;
};

/**
 * Rola dados a partir da notação padrão (3d20, 2d6+4, 4d6dl1, exploding/reroll…).
 * Usa o parser pronto @dice-roller/rpg-dice-roller. Lança se a notação for inválida.
 */
export function rolar(notacao: string): ResultadoRolagem {
  const roll = new DiceRoll(notacao);
  return { total: roll.total, output: roll.output };
}
