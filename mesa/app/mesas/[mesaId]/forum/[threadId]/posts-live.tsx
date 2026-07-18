"use client";

import { useState, useTransition } from "react";
import { useRealtimeInserts } from "@/lib/realtime/use-realtime-inserts";
import { editPostAction } from "../actions";

export type PostRow = {
  id: string;
  autor_id: string;
  personagem_id: string | null;
  tipo: "ic" | "ooc";
  conteudo: string;
  created_at: string;
  edited_at: string | null;
};

function formatarData(iso: string): string {
  return new Date(iso).toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

export function PostsLive({
  threadId,
  meuId,
  isGm,
  initial,
  autorNomes,
  persNomes,
  persAvatares,
}: {
  threadId: string;
  meuId: string;
  isGm: boolean;
  initial: PostRow[];
  autorNomes: Record<string, string>;
  persNomes: Record<string, string>;
  persAvatares: Record<string, string | null>;
}) {
  const [posts, setPosts] = useState<PostRow[]>(initial);
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [texto, setTexto] = useState("");
  const [pending, startTransition] = useTransition();
  const [erro, setErro] = useState<string | null>(null);

  useRealtimeInserts<PostRow>({
    table: "forum_posts",
    filter: `thread_id=eq.${threadId}`,
    channelName: `rt:forum_posts:${threadId}`,
    onInsert: (row) =>
      setPosts((prev) =>
        prev.some((p) => p.id === row.id) ? prev : [...prev, row],
      ),
  });

  function iniciarEdicao(post: PostRow) {
    setEditandoId(post.id);
    setTexto(post.conteudo);
    setErro(null);
  }

  function salvar(postId: string) {
    startTransition(async () => {
      const res = await editPostAction(postId, texto);
      if (res.ok) {
        setPosts((prev) =>
          prev.map((p) =>
            p.id === postId
              ? { ...p, conteudo: texto.trim(), edited_at: res.edited_at ?? p.edited_at }
              : p,
          ),
        );
        setEditandoId(null);
      } else {
        setErro(res.error ?? "Erro ao editar.");
      }
    });
  }

  if (posts.length === 0) {
    return (
      <p className="text-sm text-gray-500">
        Nenhum post ainda. Escreva o primeiro.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {posts.map((post) => {
        const podeEditar = isGm || post.autor_id === meuId;
        const editando = editandoId === post.id;
        return (
          <li
            key={post.id}
            className="rounded-lg border border-gray-200 p-3 dark:border-gray-800"
          >
            <div className="mb-1 flex items-center gap-2 text-sm">
              {post.tipo === "ic" ? (
                <span className="flex items-center gap-1.5 font-semibold">
                  {persAvatares[post.personagem_id ?? ""] && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={persAvatares[post.personagem_id ?? ""] as string}
                      alt=""
                      className="h-6 w-6 rounded-full object-cover"
                    />
                  )}
                  {persNomes[post.personagem_id ?? ""] ?? "Personagem"}
                </span>
              ) : (
                <span className="font-semibold text-gray-500">
                  {autorNomes[post.autor_id] ?? "—"}{" "}
                  <span className="font-normal">(OOC)</span>
                </span>
              )}
              <span className="text-xs text-gray-400">
                {formatarData(post.created_at)}
                {post.edited_at && " · editado"}
              </span>
              {podeEditar && !editando && (
                <button
                  onClick={() => iniciarEdicao(post)}
                  className="ml-auto text-xs text-gray-400 hover:underline"
                >
                  editar
                </button>
              )}
            </div>

            {editando ? (
              <div className="flex flex-col gap-2">
                <textarea
                  value={texto}
                  onChange={(e) => setTexto(e.target.value)}
                  rows={3}
                  className="rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
                />
                {erro && <p className="text-sm text-red-600">{erro}</p>}
                <div className="flex gap-2">
                  <button
                    onClick={() => salvar(post.id)}
                    disabled={pending}
                    className="rounded-md bg-gray-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
                  >
                    {pending ? "Salvando…" : "Salvar"}
                  </button>
                  <button
                    onClick={() => setEditandoId(null)}
                    className="rounded-md border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <p className="whitespace-pre-wrap text-sm">{post.conteudo}</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
