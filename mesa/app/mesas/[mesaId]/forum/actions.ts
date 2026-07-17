"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type ForumState = { error?: string };

/** Cria uma thread (cena/tópico). Usar com .bind(null, mesaId). */
export async function createThreadAction(
  mesaId: string,
  _prev: ForumState,
  formData: FormData,
): Promise<ForumState> {
  const titulo = String(formData.get("titulo") ?? "").trim();
  if (!titulo) return { error: "Dê um título à thread." };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data, error } = await supabase
    .from("forum_threads")
    .insert({ mesa_id: mesaId, titulo, criado_por: user.id })
    .select("id")
    .single();
  if (error) return { error: error.message };

  revalidatePath(`/mesas/${mesaId}/forum`);
  redirect(`/mesas/${mesaId}/forum/${data.id}`);
}

/** Cria um post numa thread. Usar com .bind(null, mesaId, threadId). */
export async function createPostAction(
  mesaId: string,
  threadId: string,
  _prev: ForumState,
  formData: FormData,
): Promise<ForumState> {
  const conteudo = String(formData.get("conteudo") ?? "").trim();
  if (!conteudo) return { error: "Escreva algo." };

  const tipo = formData.get("tipo") === "ooc" ? "ooc" : "ic";
  const personagemId = String(formData.get("personagem") ?? "").trim() || null;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Post in-character precisa de um personagem que seja do próprio autor.
  if (tipo === "ic") {
    if (!personagemId) return { error: "Escolha o personagem (post in-character)." };
    const { data: pers } = await supabase
      .from("personagens")
      .select("id, dono_id")
      .eq("id", personagemId)
      .single();
    if (!pers || pers.dono_id !== user.id) {
      return { error: "Personagem inválido." };
    }
  }

  const { error } = await supabase.from("forum_posts").insert({
    thread_id: threadId,
    autor_id: user.id,
    personagem_id: tipo === "ic" ? personagemId : null,
    tipo,
    conteudo,
  });
  if (error) return { error: error.message };

  // Redireciona para a própria thread: atualiza a lista e limpa o formulário.
  redirect(`/mesas/${mesaId}/forum/${threadId}`);
}

/** Marca a thread como lida agora (chamado ao abrir a thread). */
export async function markReadAction(threadId: string): Promise<void> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  await supabase.from("forum_leituras").upsert(
    {
      user_id: user.id,
      thread_id: threadId,
      last_read_at: new Date().toISOString(),
    },
    { onConflict: "user_id,thread_id" },
  );
}
