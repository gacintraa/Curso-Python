"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { Json } from "@/types/database";
import type { FichaSchema } from "@/lib/ficha/types";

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
