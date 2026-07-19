/**
 * Tipos do template de ficha (schema dinâmico definido pelo GM) e dos dados
 * preenchidos pelo jogador. Ver §3 de spec.md.
 */

export const TIPOS_CAMPO = [
  "numero",
  "texto",
  "texto_longo",
  "booleano",
  "lista",
] as const;

export type CampoTipo = (typeof TIPOS_CAMPO)[number];

export const LABEL_TIPO: Record<CampoTipo, string> = {
  numero: "Número",
  texto: "Texto",
  texto_longo: "Texto longo",
  booleano: "Sim/Não",
  lista: "Lista de opções",
};

export type ValorCampo = string | number | boolean | null;

export type Campo = {
  id: string;
  label: string;
  tipo: CampoTipo;
  obrigatorio?: boolean;
  /** Só para tipo "lista". */
  opcoes?: string[];
  /** Valor inicial sugerido. */
  padrao?: ValorCampo;
};

export type Secao = {
  id: string;
  titulo: string;
  campos: Campo[];
};

export type FichaSchema = {
  secoes: Secao[];
};

/** Valores preenchidos numa ficha, indexados pelo `id` do campo. */
export type FichaDados = Record<string, ValorCampo>;
