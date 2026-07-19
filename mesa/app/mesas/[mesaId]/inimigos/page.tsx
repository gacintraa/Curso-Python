import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { InimigosManager, type InimigoRow } from "./inimigos-manager";

export default async function InimigosPage({
  params,
}: {
  params: Promise<{ mesaId: string }>;
}) {
  const { mesaId } = await params;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: mesa } = await supabase
    .from("mesas")
    .select("id, gm_id")
    .eq("id", mesaId)
    .single();
  if (!mesa) notFound();

  // Fichas de inimigos são segredo do mestre (a RLS também garante isso).
  if (mesa.gm_id !== user.id) {
    return (
      <p className="text-sm text-gray-500">
        Apenas o mestre pode ver os inimigos da mesa.
      </p>
    );
  }

  const { data: inimigos } = await supabase
    .from("inimigos")
    .select("id, nome, descricao, atributos")
    .eq("mesa_id", mesaId)
    .order("created_at", { ascending: true });

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="titulo-medieval text-xl font-semibold">Inimigos</h2>
        <p className="text-sm text-gray-500">
          Fichas rápidas de inimigos (só o mestre vê). Use &quot;→ iniciativa&quot;
          para colocá-los no combate da Sessão.
        </p>
      </div>
      <InimigosManager
        mesaId={mesaId}
        inimigos={(inimigos as InimigoRow[]) ?? []}
      />
    </div>
  );
}
