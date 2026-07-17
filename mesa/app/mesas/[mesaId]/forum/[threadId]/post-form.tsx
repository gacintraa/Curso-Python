"use client";

import { useActionState, useState } from "react";
import { createPostAction, type ForumState } from "../actions";

const initial: ForumState = {};

export function PostForm({
  mesaId,
  threadId,
  personagens,
}: {
  mesaId: string;
  threadId: string;
  /** Personagens do próprio usuário nesta mesa (para posts in-character). */
  personagens: { id: string; nome: string }[];
}) {
  const action = createPostAction.bind(null, mesaId, threadId);
  const [state, formAction, pending] = useActionState(action, initial);
  const [tipo, setTipo] = useState<"ic" | "ooc">(
    personagens.length > 0 ? "ic" : "ooc",
  );

  return (
    <form
      action={formAction}
      className="flex flex-col gap-2 rounded-lg border border-gray-200 p-4 dark:border-gray-800"
    >
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1 text-sm">
          <label className="flex items-center gap-1">
            <input
              type="radio"
              name="tipo"
              value="ic"
              checked={tipo === "ic"}
              onChange={() => setTipo("ic")}
              disabled={personagens.length === 0}
            />
            In-character
          </label>
          <label className="flex items-center gap-1">
            <input
              type="radio"
              name="tipo"
              value="ooc"
              checked={tipo === "ooc"}
              onChange={() => setTipo("ooc")}
            />
            Out-of-character
          </label>
        </div>

        {tipo === "ic" && (
          <select
            name="personagem"
            required
            className="rounded-md border border-gray-300 px-2 py-1 text-sm dark:border-gray-700 dark:bg-gray-900"
          >
            {personagens.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nome}
              </option>
            ))}
          </select>
        )}
      </div>

      <textarea
        name="conteudo"
        required
        rows={3}
        placeholder={
          tipo === "ic"
            ? "Fale/aja como seu personagem…"
            : "Comentário fora do personagem…"
        }
        className="rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
      />

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="self-start rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
      >
        {pending ? "Postando…" : "Postar"}
      </button>
    </form>
  );
}
