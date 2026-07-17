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

  if (input.personagemId) {
    // RLS garante que só o dono edita.
    const { error } = await supabase
      .from("personagens")
      .update({ nome, dados })
      .eq("id", input.personagemId);
    if (error) return { error: error.message };
    revalidatePath(`/mesas/${input.mesaId}/ficha`);
    return { ok: true, id: input.personagemId };
  }

  const { data, error } = await supabase
    .from("personagens")
    .insert({ mesa_id: input.mesaId, dono_id: user.id, nome, dados })
    .select("id")
    .single();
  if (error) return { error: error.message };
  revalidatePath(`/mesas/${input.mesaId}/ficha`);
  return { ok: true, id: data.id };
}
