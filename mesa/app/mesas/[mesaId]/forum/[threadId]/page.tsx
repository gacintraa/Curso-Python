import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PostForm } from "./post-form";
import { PostsLive, type PostRow } from "./posts-live";
import { MarkRead } from "./mark-read";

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

  const { data: mesa } = await supabase
    .from("mesas")
    .select("gm_id")
    .eq("id", mesaId)
    .single();
  const isGm = mesa?.gm_id === user.id;

  const { data: posts } = await supabase
    .from("forum_posts")
    .select("id, autor_id, personagem_id, tipo, conteudo, created_at, edited_at")
    .eq("thread_id", threadId)
    .order("created_at", { ascending: true });

  // Mapas de nomes (todos os membros e personagens da mesa) para resolver
  // autor/personagem, inclusive nos posts que chegarem ao vivo.
  const { data: membros } = await supabase
    .from("mesa_membros")
    .select("user_id")
    .eq("mesa_id", mesaId);
  const memberIds = membros?.map((m) => m.user_id) ?? [];

  const [{ data: perfis }, { data: personagens }, { data: meusPers }] =
    await Promise.all([
      memberIds.length
        ? supabase.from("profiles").select("id, display_name").in("id", memberIds)
        : Promise.resolve({ data: [] as { id: string; display_name: string }[] }),
      supabase
        .from("personagens")
        .select("id, nome, avatar_url")
        .eq("mesa_id", mesaId),
      supabase
        .from("personagens")
        .select("id, nome")
        .eq("mesa_id", mesaId)
        .eq("dono_id", user.id),
    ]);

  const autorNomes = Object.fromEntries(
    (perfis ?? []).map((p) => [p.id, p.display_name]),
  );
  const persNomes = Object.fromEntries(
    (personagens ?? []).map((p) => [p.id, p.nome]),
  );
  const persAvatares = Object.fromEntries(
    (personagens ?? []).map((p) => [p.id, p.avatar_url]),
  );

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

      <PostsLive
        threadId={threadId}
        meuId={user.id}
        isGm={isGm}
        initial={(posts as PostRow[]) ?? []}
        autorNomes={autorNomes}
        persNomes={persNomes}
        persAvatares={persAvatares}
      />

      <PostForm
        mesaId={mesaId}
        threadId={threadId}
        personagens={meusPers ?? []}
      />
    </div>
  );
}
