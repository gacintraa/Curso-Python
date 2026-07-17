"use client";

import { useActionState } from "react";
import {
  createMesaAction,
  joinMesaAction,
  type ActionState,
} from "./actions";

const initial: ActionState = {};

export function MesaForms() {
  const [createState, createAction, creating] = useActionState(
    createMesaAction,
    initial,
  );
  const [joinState, joinAction, joining] = useActionState(
    joinMesaAction,
    initial,
  );

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {/* Criar mesa (vira GM) */}
      <form
        action={createAction}
        className="flex flex-col gap-3 rounded-lg border border-gray-200 p-4 dark:border-gray-800"
      >
        <h2 className="font-semibold">Criar uma mesa</h2>
        <p className="text-sm text-gray-500">Você será o mestre (GM).</p>
        <input
          name="nome"
          required
          placeholder="Nome da mesa"
          className="rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
        />
        <textarea
          name="descricao"
          rows={2}
          placeholder="Descrição (opcional)"
          className="rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
        />
        {createState.error && (
          <p className="text-sm text-red-600">{createState.error}</p>
        )}
        <button
          type="submit"
          disabled={creating}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
        >
          {creating ? "Criando…" : "Criar mesa"}
        </button>
      </form>

      {/* Entrar por convite */}
      <form
        action={joinAction}
        className="flex flex-col gap-3 rounded-lg border border-gray-200 p-4 dark:border-gray-800"
      >
        <h2 className="font-semibold">Entrar por convite</h2>
        <p className="text-sm text-gray-500">
          Cole o código que o mestre te passou.
        </p>
        <input
          name="code"
          required
          placeholder="Código de convite"
          className="rounded-md border border-gray-300 px-3 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900"
        />
        {joinState.error && (
          <p className="text-sm text-red-600">{joinState.error}</p>
        )}
        <button
          type="submit"
          disabled={joining}
          className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100 disabled:opacity-50 dark:border-gray-700 dark:hover:bg-gray-800"
        >
          {joining ? "Entrando…" : "Entrar na mesa"}
        </button>
      </form>
    </div>
  );
}
