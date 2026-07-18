import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { MesaForms } from "./mesa-forms";

export default async function MesasPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name")
    .eq("id", user.id)
    .single();

  // A RLS de `mesas` já devolve só as mesas de que o usuário é membro.
  const { data: mesas } = await supabase
    .from("mesas")
    .select("id, nome, descricao, gm_id")
    .order("created_at", { ascending: false });

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-10">
      <header className="flex items-center justify-between border-b border-gray-200 pb-4 dark:border-gray-800">
        <div>
          <h1 className="titulo-medieval text-3xl font-bold">Minhas mesas</h1>
          <p className="text-sm text-gray-500">
            Logado como {profile?.display_name ?? user.email}
          </p>
        </div>
        <form action="/auth/signout" method="post">
          <button className="rounded-md border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800">
            Sair
          </button>
        </form>
      </header>

      {mesas && mesas.length > 0 ? (
        <ul className="flex flex-col gap-2">
          {mesas.map((mesa) => (
            <li key={mesa.id}>
              <Link
                href={`/mesas/${mesa.id}`}
                className="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-3 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900"
              >
                <span>
                  <span className="font-medium">{mesa.nome}</span>
                  {mesa.descricao && (
                    <span className="block text-sm text-gray-500">
                      {mesa.descricao}
                    </span>
                  )}
                </span>
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                  {mesa.gm_id === user.id ? "Mestre" : "Jogador"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-gray-500">
          Você ainda não participa de nenhuma mesa. Crie uma ou entre por
          convite abaixo.
        </p>
      )}

      <MesaForms />
    </main>
  );
}
