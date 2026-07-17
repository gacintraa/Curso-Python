"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type ActionState = { error?: string };

/** Cria uma mesa nova; o autor vira GM (trigger adiciona a membresia). */
export async function createMesaAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const nome = String(formData.get("nome") ?? "").trim();
  const descricao = String(formData.get("descricao") ?? "").trim() || null;
  if (!nome) return { error: "Dê um nome à mesa." };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data, error } = await supabase
    .from("mesas")
    .insert({ nome, descricao, gm_id: user.id })
    .select("id")
    .single();

  if (error) return { error: error.message };

  revalidatePath("/mesas");
  redirect(`/mesas/${data.id}`);
}

/** Entra numa mesa pelo código de convite (via função join_mesa). */
export async function joinMesaAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const code = String(formData.get("code") ?? "").trim();
  if (!code) return { error: "Informe o código de convite." };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data, error } = await supabase.rpc("join_mesa", {
    p_invite_code: code,
  });

  if (error || !data) return { error: "Código de convite inválido." };

  revalidatePath("/mesas");
  redirect(`/mesas/${data}`);
}
