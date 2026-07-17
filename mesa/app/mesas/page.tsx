import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function MesasPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // O proxy já protege a rota, mas garantimos aqui também.
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name")
    .eq("id", user.id)
    .single();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-10">
      <header className="flex items-center justify-between border-b border-gray-200 pb-4 dark:border-gray-800">
        <div>
          <h1 className="text-2xl font-bold">Minhas mesas</h1>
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

      <p className="text-sm text-gray-500">
        (Em breve: lista de mesas, criar mesa e entrar por convite.)
      </p>
    </main>
  );
}
