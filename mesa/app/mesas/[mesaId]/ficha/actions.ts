"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { Json } from "@/types/database";
import type { FichaDados } from "@/lib/ficha/types";
import { parseSchema, validarDados } from "@/lib/ficha/schema";

export async function saveFichaAction(input: {
  mesaId: string;
  personagemId: string | null;
  nome: string;
  dados: FichaDados;
  avatarUrl?: string | null;
  fichaMd?: string | null;
}): Promise<{ ok?: boolean; error?: string; id?: string }> {
  const nome = input.nome.trim();
  if (!nome) return { error: "Dê um nome ao personagem." };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Sessão expirada. Entre novamente." };

  // Backstop de validação no servidor (o cliente também valida).
  const { data: template } = await supabase
    .from("ficha_templates")
    .select("schema")
    .eq("mesa_id", input.mesaId)
    .maybeSingle();
  const schema = parseSchema(template?.schema);
  const erros = validarDados(schema, input.dados);
  if (Object.keys(erros).length > 0) {
    return { error: "Há campos obrigatórios em branco ou inválidos." };
  }

  const dados = input.dados as unknown as Json;

  // Campos opcionais só entram no payload se foram informados.
  const extras: { avatar_url?: string | null; ficha_md?: string | null } = {};
  if (input.avatarUrl !== undefined) extras.avatar_url = input.avatarUrl;
  if (input.fichaMd !== undefined) extras.ficha_md = input.fichaMd;

  if (input.personagemId) {
    // RLS garante que só o dono edita.
    const { error } = await supabase
      .from("personagens")
      .update({ nome, dados, ...extras })
      .eq("id", input.personagemId);
    if (error) return { error: error.message };
    revalidatePath(`/mesas/${input.mesaId}/ficha`);
    return { ok: true, id: input.personagemId };
  }

  const { data, error } = await supabase
    .from("personagens")
    .insert({ mesa_id: input.mesaId, dono_id: user.id, nome, dados, ...extras })
    .select("id")
    .single();
  if (error) return { error: error.message };
  revalidatePath(`/mesas/${input.mesaId}/ficha`);
  return { ok: true, id: data.id };
}

/** Salva apenas a ficha livre em Markdown de um personagem (RLS: só o dono). */
export async function saveFichaMdAction(
  mesaId: string,
  personagemId: string,
  fichaMd: string,
): Promise<{ ok?: boolean; error?: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Sessão expirada. Entre novamente." };

  const { error } = await supabase
    .from("personagens")
    .update({ ficha_md: fichaMd.trim() || null })
    .eq("id", personagemId);
  if (error) return { error: error.message };

  revalidatePath(`/mesas/${mesaId}/ficha`);
  return { ok: true };
}
