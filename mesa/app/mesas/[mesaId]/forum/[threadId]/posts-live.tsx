"use client";

import { useState } from "react";
import { useRealtimeInserts } from "@/lib/realtime/use-realtime-inserts";

export type PostRow = {
  id: string;
  autor_id: string;
  personagem_id: string | null;
  tipo: "ic" | "ooc";
  conteudo: string;
  created_at: string;
};

function formatarData(iso: string): string {
  return new Date(iso).toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

export function PostsLive({
  threadId,
  initial,
  autorNomes,
  persNomes,
}: {
  threadId: string;
  initial: PostRow[];
  autorNomes: Record<string, string>;
  persNomes: Record<string, string>;
}) {
  const [posts, setPosts] = useState<PostRow[]>(initial);

  useRealtimeInserts<PostRow>({
    table: "forum_posts",
    filter: `thread_id=eq.${threadId}`,
    channelName: `rt:forum_posts:${threadId}`,
    onInsert: (row) =>
      setPosts((prev) =>
        prev.some((p) => p.id === row.id) ? prev : [...prev, row],
      ),
  });

  if (posts.length === 0) {
    return (
      <p className="text-sm text-gray-500">
        Nenhum post ainda. Escreva o primeiro.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {posts.map((post) => (
        <li
          key={post.id}
          className="rounded-lg border border-gray-200 p-3 dark:border-gray-800"
        >
          <div className="mb-1 flex items-center gap-2 text-sm">
            {post.tipo === "ic" ? (
              <span className="font-semibold">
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
            </span>
          </div>
          <p className="whitespace-pre-wrap text-sm">{post.conteudo}</p>
        </li>
      ))}
    </ul>
  );
}
