"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Json } from "@/types/database";
import { rolar } from "@/lib/dados/roll";

export type DadosState = { error?: string };

/** Rola dados e registra em `rolagens`. Usar com .bind(null, mesaId). */
export async function rolarAction(
  mesaId: string,
  _prev: DadosState,
  formData: FormData,
): Promise<DadosState> {
  const notacao = String(formData.get("notacao") ?? "").trim();
  if (!notacao) return { error: "Informe a notação (ex.: 2d6+4)." };

  const contexto = String(formData.get("contexto") ?? "").trim() || null;
  const personagemId = String(formData.get("personagem") ?? "").trim() || null;

  let resultado;
  try {
    resultado = rolar(notacao);
  } catch {
    return { error: "Notação inválida. Exemplos: 3d20, 2d6+4, 4d6dl1." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { error } = await supabase.from("rolagens").insert({
    mesa_id: mesaId,
    autor_id: user.id,
    personagem_id: personagemId,
    notacao,
    resultado: { output: resultado.output } as Json,
    total: resultado.total,
    contexto,
  });
  if (error) return { error: error.message };

  // Recarrega a página: limpa o formulário e mostra a rolagem no histórico.
  redirect(`/mesas/${mesaId}/dados`);
}
