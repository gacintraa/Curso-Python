"use client";

import { useActionState } from "react";
import { createThreadAction, type ForumState } from "./actions";

const initial: ForumState = {};

export function ThreadForm({ mesaId }: { mesaId: string }) {
  const action = createThreadAction.bind(null, mesaId);
  const [state, formAction, pending] = useActionState(action, initial);

  return (
    <form
      action={formAction}
      className="flex flex-col gap-2 rounded-lg border border-gray-200 p-4 dark:border-gray-800"
    >
      <h2 className="text-sm font-semibold">Nova thread</h2>
      <div className="flex gap-2">
        <input
          name="titulo"
          required
          placeholder="Título da cena/tópico"
          className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
        >
          {pending ? "Criando…" : "Criar"}
        </button>
      </div>
      {state.error && <p className="text-sm text-red-600">{state.error}</p>}
    </form>
  );
}
