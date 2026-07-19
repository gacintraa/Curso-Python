"use server";

import { createClient } from "@/lib/supabase/server";
import type { Json } from "@/types/database";
import { rolar } from "@/lib/dados/roll";

/**
 * Rola dados a partir da aba Sessão e grava em `rolagens` (que chega a todos
 * via Realtime — não precisa de redirect). Jogadores só podem usar as notações
 * liberadas pelo mestre (mesas.dados_rapidos); o GM pode rolar qualquer coisa.
 */
export async function rolarSessaoAction(input: {
  mesaId: string;
  notacao: string;
  personagemId?: string | null;
  contexto?: string | null;
}): Promise<{ ok?: boolean; error?: string }> {
  const notacao = input.notacao.trim();
  if (!notacao) return { error: "Informe a notação." };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Sessão expirada. Entre novamente." };

  const { data: mesa } = await supabase
    .from("mesas")
    .select("gm_id, dados_rapidos")
    .eq("id", input.mesaId)
    .single();
  if (!mesa) return { error: "Mesa não encontrada." };

  const isGm = mesa.gm_id === user.id;
  if (!isGm && !mesa.dados_rapidos.includes(notacao)) {
    return { error: "Este dado não está liberado pelo mestre." };
  }

  let resultado;
  try {
    resultado = rolar(notacao);
  } catch {
    return { error: "Notação inválida. Exemplos: 3d20, 2d6+4, 4d6dl1." };
  }

  const { error } = await supabase.from("rolagens").insert({
    mesa_id: input.mesaId,
    autor_id: user.id,
    personagem_id: input.personagemId ?? null,
    notacao,
    resultado: { output: resultado.output } as Json,
    total: resultado.total,
    contexto: input.contexto?.trim() || null,
  });
  if (error) return { error: error.message };

  return { ok: true };
}
