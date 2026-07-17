import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { CopyCode } from "@/components/copy-code";

export default async function MesaOverviewPage({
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
    .select("id, nome, descricao, gm_id, invite_code")
    .eq("id", mesaId)
    .single();
  if (!mesa) notFound();

  const isGm = mesa.gm_id === user.id;

  // Membros + nomes (duas queries simples; profiles é legível por membros).
  const { data: membros } = await supabase
    .from("mesa_membros")
    .select("user_id, papel")
    .eq("mesa_id", mesaId);

  const ids = membros?.map((m) => m.user_id) ?? [];
  const { data: perfis } = await supabase
    .from("profiles")
    .select("id, display_name")
    .in("id", ids);

  const nomePorId = new Map(perfis?.map((p) => [p.id, p.display_name]));

  return (
    <div className="flex flex-col gap-6">
      {mesa.descricao && (
        <p className="text-gray-600 dark:text-gray-300">{mesa.descricao}</p>
      )}

      {isGm && (
        <section className="rounded-lg border border-gray-200 p-4 dark:border-gray-800">
          <h2 className="text-sm font-semibold">Convite</h2>
          <p className="mb-2 text-sm text-gray-500">
            Compartilhe este código para outros jogadores entrarem na mesa.
          </p>
          <CopyCode code={mesa.invite_code} />
        </section>
      )}

      <section>
        <h2 className="mb-2 text-sm font-semibold">
          Membros ({membros?.length ?? 0})
        </h2>
        <ul className="flex flex-col gap-1">
          {membros?.map((m) => (
            <li
              key={m.user_id}
              className="flex items-center justify-between rounded-md border border-gray-200 px-3 py-2 text-sm dark:border-gray-800"
            >
              <span>{nomePorId.get(m.user_id) ?? "—"}</span>
              <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                {m.papel === "gm" ? "Mestre" : "Jogador"}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
