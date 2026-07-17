import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DadosForm } from "./dados-form";
import { RolagensLive, type RolagemRow } from "./rolagens-live";

export default async function DadosPage({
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
    .select("id")
    .eq("id", mesaId)
    .single();
  if (!mesa) notFound();

  // Personagens do usuário (para o seletor do formulário).
  const { data: meusPers } = await supabase
    .from("personagens")
    .select("id, nome")
    .eq("mesa_id", mesaId)
    .eq("dono_id", user.id);

  // Mapas de nomes para resolver autor/personagem (inclusive nas rolagens que
  // chegarem ao vivo). Cobre todos os membros e personagens da mesa.
  const { data: membros } = await supabase
    .from("mesa_membros")
    .select("user_id")
    .eq("mesa_id", mesaId);
  const memberIds = membros?.map((m) => m.user_id) ?? [];

  const [{ data: perfis }, { data: personagens }, { data: rolagens }] =
    await Promise.all([
      memberIds.length
        ? supabase.from("profiles").select("id, display_name").in("id", memberIds)
        : Promise.resolve({ data: [] as { id: string; display_name: string }[] }),
      supabase.from("personagens").select("id, nome").eq("mesa_id", mesaId),
      supabase
        .from("rolagens")
        .select(
          "id, autor_id, personagem_id, notacao, resultado, total, contexto, created_at",
        )
        .eq("mesa_id", mesaId)
        .order("created_at", { ascending: false })
        .limit(30),
    ]);

  const autorNomes = Object.fromEntries(
    (perfis ?? []).map((p) => [p.id, p.display_name]),
  );
  const persNomes = Object.fromEntries(
    (personagens ?? []).map((p) => [p.id, p.nome]),
  );

  return (
    <div className="flex flex-col gap-6">
      <DadosForm mesaId={mesaId} personagens={meusPers ?? []} />

      <section>
        <h2 className="mb-2 text-sm font-semibold">Histórico</h2>
        <RolagensLive
          mesaId={mesaId}
          initial={(rolagens as RolagemRow[]) ?? []}
          autorNomes={autorNomes}
          persNomes={persNomes}
        />
      </section>
    </div>
  );
}
