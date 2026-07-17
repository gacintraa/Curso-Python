import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DadosForm } from "./dados-form";

function formatarData(iso: string): string {
  return new Date(iso).toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

function outputDe(resultado: unknown): string | null {
  if (
    resultado &&
    typeof resultado === "object" &&
    "output" in resultado &&
    typeof (resultado as { output: unknown }).output === "string"
  ) {
    return (resultado as { output: string }).output;
  }
  return null;
}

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

  const { data: meusPers } = await supabase
    .from("personagens")
    .select("id, nome")
    .eq("mesa_id", mesaId)
    .eq("dono_id", user.id);

  const { data: rolagens } = await supabase
    .from("rolagens")
    .select("id, autor_id, personagem_id, notacao, resultado, total, contexto, created_at")
    .eq("mesa_id", mesaId)
    .order("created_at", { ascending: false })
    .limit(30);

  // Nomes de autores e personagens.
  const autorIds = [...new Set(rolagens?.map((r) => r.autor_id) ?? [])];
  const persIds = [
    ...new Set(
      rolagens?.map((r) => r.personagem_id).filter((v): v is string => !!v) ??
        [],
    ),
  ];
  const [{ data: perfis }, { data: personagens }] = await Promise.all([
    supabase.from("profiles").select("id, display_name").in("id", autorIds),
    persIds.length
      ? supabase.from("personagens").select("id, nome").in("id", persIds)
      : Promise.resolve({ data: [] as { id: string; nome: string }[] }),
  ]);
  const nomeAutor = new Map(perfis?.map((p) => [p.id, p.display_name]));
  const nomePers = new Map(personagens?.map((p) => [p.id, p.nome]));

  return (
    <div className="flex flex-col gap-6">
      <DadosForm mesaId={mesaId} personagens={meusPers ?? []} />

      <section>
        <h2 className="mb-2 text-sm font-semibold">Histórico</h2>
        {rolagens && rolagens.length > 0 ? (
          <ul className="flex flex-col gap-2">
            {rolagens.map((r) => {
              const quem = r.personagem_id
                ? (nomePers.get(r.personagem_id) ?? "Personagem")
                : (nomeAutor.get(r.autor_id) ?? "—");
              const output = outputDe(r.resultado);
              return (
                <li
                  key={r.id}
                  className="rounded-lg border border-gray-200 p-3 text-sm dark:border-gray-800"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{quem}</span>
                    <span className="text-xs text-gray-400">
                      {formatarData(r.created_at)}
                    </span>
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-mono text-gray-600 dark:text-gray-300">
                      {output ?? r.notacao}
                    </span>
                    <span className="text-lg font-bold">= {r.total}</span>
                  </div>
                  {r.contexto && (
                    <p className="mt-0.5 text-xs text-gray-500">{r.contexto}</p>
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-sm text-gray-500">Nenhuma rolagem ainda.</p>
        )}
      </section>
    </div>
  );
}
