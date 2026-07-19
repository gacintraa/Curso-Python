import {
  TIPOS_CAMPO,
  type Campo,
  type CampoTipo,
  type FichaDados,
  type FichaSchema,
  type Secao,
  type ValorCampo,
} from "./types";

/** Gera um id estável e legível a partir de um label. */
export function gerarId(base: string): string {
  const slug = base
    .toLowerCase()
    .normalize("NFD")
    // remove marcas de acento (combining diacritical marks U+0300–U+036F)
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 24);
  const sufixo = Math.random().toString(36).slice(2, 6);
  return `${slug || "campo"}_${sufixo}`;
}

function isTipo(v: unknown): v is CampoTipo {
  return typeof v === "string" && (TIPOS_CAMPO as readonly string[]).includes(v);
}

/**
 * Converte um JSON qualquer (coluna `schema` JSONB) num FichaSchema válido,
 * descartando com segurança o que estiver malformado. Nunca lança.
 */
export function parseSchema(json: unknown): FichaSchema {
  const secoesRaw =
    json && typeof json === "object" && "secoes" in json
      ? (json as { secoes: unknown }).secoes
      : null;
  if (!Array.isArray(secoesRaw)) return { secoes: [] };

  const secoes: Secao[] = secoesRaw.flatMap((s) => {
    if (!s || typeof s !== "object") return [];
    const obj = s as Record<string, unknown>;
    const camposRaw = Array.isArray(obj.campos) ? obj.campos : [];
    const campos: Campo[] = camposRaw.flatMap((c) => {
      if (!c || typeof c !== "object") return [];
      const co = c as Record<string, unknown>;
      if (typeof co.id !== "string" || !isTipo(co.tipo)) return [];
      const campo: Campo = {
        id: co.id,
        label: typeof co.label === "string" ? co.label : co.id,
        tipo: co.tipo,
        obrigatorio: co.obrigatorio === true,
      };
      if (co.tipo === "lista" && Array.isArray(co.opcoes)) {
        campo.opcoes = co.opcoes.filter(
          (o): o is string => typeof o === "string",
        );
      }
      if (
        typeof co.padrao === "string" ||
        typeof co.padrao === "number" ||
        typeof co.padrao === "boolean"
      ) {
        campo.padrao = co.padrao;
      }
      return [campo];
    });
    return [
      {
        id: typeof obj.id === "string" ? obj.id : gerarId("secao"),
        titulo: typeof obj.titulo === "string" ? obj.titulo : "Seção",
        campos,
      },
    ];
  });

  return { secoes };
}

/** Valor inicial de um campo, respeitando o `padrao` do template. */
export function valorInicial(campo: Campo): ValorCampo {
  if (campo.padrao !== undefined) return campo.padrao;
  switch (campo.tipo) {
    case "numero":
      return null;
    case "booleano":
      return false;
    default:
      return "";
  }
}

/** Todos os campos do schema, achatados (com a seção de origem). */
export function todosOsCampos(schema: FichaSchema): Campo[] {
  return schema.secoes.flatMap((s) => s.campos);
}

/**
 * Valida os dados de uma ficha contra o template. Retorna um mapa
 * campoId -> mensagem de erro (vazio = tudo certo).
 */
export function validarDados(
  schema: FichaSchema,
  dados: FichaDados,
): Record<string, string> {
  const erros: Record<string, string> = {};
  for (const campo of todosOsCampos(schema)) {
    const v = dados[campo.id];
    const vazio = v === undefined || v === null || v === "";

    if (campo.obrigatorio && vazio && campo.tipo !== "booleano") {
      erros[campo.id] = "Campo obrigatório.";
      continue;
    }
    if (vazio) continue;

    if (campo.tipo === "numero" && typeof v !== "number") {
      erros[campo.id] = "Deve ser um número.";
    }
    if (
      campo.tipo === "lista" &&
      campo.opcoes &&
      typeof v === "string" &&
      !campo.opcoes.includes(v)
    ) {
      erros[campo.id] = "Opção inválida.";
    }
  }
  return erros;
}
