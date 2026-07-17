"use client";

import { useActionState } from "react";
import { rolarAction, type DadosState } from "./actions";

const initial: DadosState = {};

export function DadosForm({
  mesaId,
  personagens,
}: {
  mesaId: string;
  personagens: { id: string; nome: string }[];
}) {
  const action = rolarAction.bind(null, mesaId);
  const [state, formAction, pending] = useActionState(action, initial);

  return (
    <form
      action={formAction}
      className="flex flex-col gap-3 rounded-lg border border-gray-200 p-4 dark:border-gray-800"
    >
      <div className="flex flex-wrap gap-2">
        <input
          name="notacao"
          required
          placeholder="Ex.: 2d6+4"
          className="w-32 rounded-md border border-gray-300 px-3 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900"
        />
        <input
          name="contexto"
          placeholder="Contexto (opcional): ataque com espada…"
          className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {personagens.length > 0 && (
          <select
            name="personagem"
            defaultValue=""
            className="rounded-md border border-gray-300 px-2 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-900"
          >
            <option value="">Sem personagem</option>
            {personagens.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nome}
              </option>
            ))}
          </select>
        )}
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
        >
          {pending ? "Rolando…" : "Rolar"}
        </button>
        <span className="text-xs text-gray-400">
          notação: 3d20, 2d6+4, 4d6dl1, 2d6!…
        </span>
      </div>

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}
    </form>
  );
}
