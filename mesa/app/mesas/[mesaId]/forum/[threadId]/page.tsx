import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PostForm } from "./post-form";
import { MarkRead } from "./mark-read";

function formatarData(iso: string): string {
  return new Date(iso).toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

export default async function ThreadPage({
  params,
}: {
  params: Promise<{ mesaId: string; threadId: string }>;
}) {
  const { mesaId, threadId } = await params;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: thread } = await supabase
    .from("forum_threads")
    .select("id, titulo")
    .eq("id", threadId)
    .single();
  if (!thread) notFound();

  const { data: posts } = await supabase
    .from("forum_posts")
    .select("id, autor_id, personagem_id, tipo, conteudo, created_at")
    .eq("thread_id", threadId)
    .order("created_at", { ascending: true });

  // Nomes de autores e personagens (mapas simples, evita joins tipados).
  const autorIds = [...new Set(posts?.map((p) => p.autor_id) ?? [])];
  const persIds = [
    ...new Set(
      posts?.map((p) => p.personagem_id).filter((v): v is string => !!v) ?? [],
    ),
  ];

  const [{ data: perfis }, { data: personagens }, { data: meusPers }] =
    await Promise.all([
      supabase.from("profiles").select("id, display_name").in("id", autorIds),
      persIds.length
        ? supabase.from("personagens").select("id, nome").in("id", persIds)
        : Promise.resolve({ data: [] as { id: string; nome: string }[] }),
      supabase
        .from("personagens")
        .select("id, nome")
        .eq("mesa_id", mesaId)
        .eq("dono_id", user.id),
    ]);

  const nomeAutor = new Map(perfis?.map((p) => [p.id, p.display_name]));
  const nomePers = new Map(personagens?.map((p) => [p.id, p.nome]));

  return (
    <div className="flex flex-col gap-5">
      <MarkRead threadId={threadId} />

      <div>
        <Link
          href={`/mesas/${mesaId}/forum`}
          className="text-sm text-gray-500 hover:underline"
        >
          ← Fórum
        </Link>
        <h2 className="mt-1 text-lg font-semibold">{thread.titulo}</h2>
      </div>

      <ul className="flex flex-col gap-3">
        {posts?.map((post) => (
          <li
            key={post.id}
            className="rounded-lg border border-gray-200 p-3 dark:border-gray-800"
          >
            <div className="mb-1 flex items-center gap-2 text-sm">
              {post.tipo === "ic" ? (
                <span className="font-semibold">
                  {nomePers.get(post.personagem_id ?? "") ?? "Personagem"}
                </span>
              ) : (
                <span className="font-semibold text-gray-500">
                  {nomeAutor.get(post.autor_id) ?? "—"}{" "}
                  <span className="font-normal">(OOC)</span>
                </span>
              )}
              <span className="text-xs text-gray-400">
                {formatarData(post.created_at)}
              </span>
            </div>
            <p className="whitespace-pre-wrap text-sm">{post.conteudo}</p>
          </li>
        ))}
        {(!posts || posts.length === 0) && (
          <li className="text-sm text-gray-500">
            Nenhum post ainda. Escreva o primeiro.
          </li>
        )}
      </ul>

      <PostForm
        mesaId={mesaId}
        threadId={threadId}
        personagens={meusPers ?? []}
      />
    </div>
  );
}
