"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { Json } from "@/types/database";
import type { FichaSchema } from "@/lib/ficha/types";

/** Salva a lista de dados que os jogadores podem rolar (RLS: só o GM). */
export async function saveDadosRapidosAction(
  mesaId: string,
  dados: string[],
): Promise<{ ok?: boolean; error?: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Sessão expirada. Entre novamente." };

  const limpos = [...new Set(dados.map((d) => d.trim()).filter(Boolean))];

  const { error } = await supabase
    .from("mesas")
    .update({ dados_rapidos: limpos })
    .eq("id", mesaId);
  if (error) return { error: error.message };

  revalidatePath(`/mesas/${mesaId}/config`);
  revalidatePath(`/mesas/${mesaId}/sessao`);
  return { ok: true };
}

export async function saveTemplateAction(
  mesaId: string,
  schema: FichaSchema,
): Promise<{ ok?: boolean; error?: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Sessão expirada. Entre novamente." };

  // A RLS (templates_write = is_gm) garante que só o GM salva.
  const { error } = await supabase
    .from("ficha_templates")
    .upsert(
      { mesa_id: mesaId, schema: schema as unknown as Json },
      { onConflict: "mesa_id" },
    );

  if (error) return { error: error.message };

  revalidatePath(`/mesas/${mesaId}/config`);
  revalidatePath(`/mesas/${mesaId}/ficha`);
  return { ok: true };
}
