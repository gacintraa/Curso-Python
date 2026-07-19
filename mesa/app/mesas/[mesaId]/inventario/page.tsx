import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { InventarioList, type ItemRow } from "./inventario-list";

export default async function InventarioPage({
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
  const isGm = mesa.gm_id === user.id;

  const [{ data: personagens }, { data: itens }] = await Promise.all([
    supabase
      .from("personagens")
      .select("id, nome, dono_id, avatar_url")
      .eq("mesa_id", mesaId)
      .order("created_at", { ascending: true }),
    supabase
      .from("inventario_itens")
      .select("id, personagem_id, nome, quantidade, descricao")
      .eq("mesa_id", mesaId)
      .order("created_at", { ascending: true }),
  ]);

  const itensPorPers = new Map<string, ItemRow[]>();
  for (const item of (itens as ItemRow[]) ?? []) {
    const lista = itensPorPers.get(item.personagem_id) ?? [];
    lista.push(item);
    itensPorPers.set(item.personagem_id, lista);
  }

  // Meu personagem primeiro; depois os demais.
  const ordenados = [...(personagens ?? [])].sort((a, b) => {
    if (a.dono_id === user.id) return -1;
    if (b.dono_id === user.id) return 1;
    return 0;
  });

  if (ordenados.length === 0) {
    return (
      <p className="text-sm text-gray-500">
        Nenhum personagem na mesa ainda. Crie o seu na aba Ficha — o inventário
        aparece aqui.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="titulo-medieval text-xl font-semibold">Inventário</h2>
        <p className="text-sm text-gray-500">
          {isGm
            ? "Como mestre, você pode editar o inventário de todos."
            : "Você pode editar o inventário do seu personagem; os demais são somente leitura."}
        </p>
      </div>

      {ordenados.map((p) => {
        const podeEditar = isGm || p.dono_id === user.id;
        return (
          <section key={p.id} className="card p-4">
            <h3 className="mb-2 flex items-center gap-2 font-semibold">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.avatar_url || "/window.svg"}
                alt=""
                className="h-8 w-8 rounded object-cover"
              />
              {p.nome}
              {p.dono_id === user.id && (
                <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                  meu
                </span>
              )}
            </h3>
            <InventarioList
              mesaId={mesaId}
              personagemId={p.id}
              itens={itensPorPers.get(p.id) ?? []}
              podeEditar={podeEditar}
            />
          </section>
        );
      })}
    </div>
  );
}
