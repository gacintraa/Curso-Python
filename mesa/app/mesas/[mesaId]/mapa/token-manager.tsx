"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function TokenManager({
  mapaId,
  gridSize,
  membros,
  tokens,
}: {
  mapaId: string;
  gridSize: number;
  membros: { id: string; nome: string }[];
  tokens: { id: string; label: string; dono_id: string | null }[];
}) {
  const router = useRouter();
  const [label, setLabel] = useState("");
  const [cor, setCor] = useState("#3b82f6");
  const [donoId, setDonoId] = useState("");
  const [busy, setBusy] = useState(false);

  async function adicionar(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    const supabase = createClient();
    await supabase.from("tokens").insert({
      mapa_id: mapaId,
      label: label.trim(),
      cor,
      dono_id: donoId || null,
      x: Math.floor(gridSize / 2),
      y: Math.floor(gridSize / 2),
    });
    setBusy(false);
    setLabel("");
    router.refresh();
  }

  async function remover(id: string) {
    const supabase = createClient();
    await supabase.from("tokens").delete().eq("id", id);
    router.refresh();
  }

  const nomePorId = new Map(membros.map((m) => [m.id, m.nome]));

  return (
    <section className="rounded-lg border border-gray-200 p-4 dark:border-gray-800">
      <h2 className="mb-3 text-sm font-semibold">Tokens (mestre)</h2>

      <form onSubmit={adicionar} className="mb-3 flex flex-wrap items-center gap-2">
        <input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Rótulo (ex.: Goblin 1)"
          className="rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
        />
        <input
          type="color"
          value={cor}
          onChange={(e) => setCor(e.target.value)}
          className="h-9 w-12 rounded border border-gray-300 dark:border-gray-700"
          title="Cor do token"
        />
        <select
          value={donoId}
          onChange={(e) => setDonoId(e.target.value)}
          className="rounded-md border border-gray-300 px-2 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
          title="Quem pode mover"
        >
          <option value="">Só o mestre move</option>
          {membros.map((m) => (
            <option key={m.id} value={m.id}>
              {m.nome} move
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={busy}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
        >
          Adicionar
        </button>
      </form>

      {tokens.length > 0 && (
        <ul className="flex flex-col gap-1">
          {tokens.map((t) => (
            <li
              key={t.id}
              className="flex items-center gap-2 rounded-md border border-gray-100 px-3 py-1.5 text-sm dark:border-gray-800"
            >
              <span className="font-medium">{t.label || "(sem rótulo)"}</span>
              <span className="text-xs text-gray-500">
                {t.dono_id ? `move: ${nomePorId.get(t.dono_id) ?? "—"}` : "só mestre"}
              </span>
              <button
                onClick={() => remover(t.id)}
                className="ml-auto text-xs text-red-600 hover:underline"
              >
                excluir
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
