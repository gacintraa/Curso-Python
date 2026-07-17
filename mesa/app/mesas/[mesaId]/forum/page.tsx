import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ThreadForm } from "./thread-form";

export default async function ForumPage({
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

  const { data: threads } = await supabase
    .from("forum_threads")
    .select("id, titulo, updated_at")
    .eq("mesa_id", mesaId)
    .order("updated_at", { ascending: false });

  const { data: leituras } = await supabase
    .from("forum_leituras")
    .select("thread_id, last_read_at")
    .eq("user_id", user.id);

  const lidoEm = new Map(leituras?.map((l) => [l.thread_id, l.last_read_at]));

  function temNovidade(threadId: string, updatedAt: string): boolean {
    const lido = lidoEm.get(threadId);
    return !lido || updatedAt > lido;
  }

  return (
    <div className="flex flex-col gap-6">
      <ThreadForm mesaId={mesaId} />

      {threads && threads.length > 0 ? (
        <ul className="flex flex-col gap-2">
          {threads.map((t) => {
            const novo = temNovidade(t.id, t.updated_at);
            return (
              <li key={t.id}>
                <Link
                  href={`/mesas/${mesaId}/forum/${t.id}`}
                  className="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-3 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900"
                >
                  <span className="font-medium">{t.titulo}</span>
                  {novo && (
                    <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                      novidades
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="text-sm text-gray-500">
          Nenhuma thread ainda. Crie a primeira acima.
        </p>
      )}
    </div>
  );
}
