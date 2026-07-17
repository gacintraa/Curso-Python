"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export type CombatenteRow = {
  id: string;
  nome: string;
  iniciativa: number;
  atual: boolean;
  created_at: string;
};

function ordenar(list: CombatenteRow[]): CombatenteRow[] {
  return [...list].sort(
    (a, b) => b.iniciativa - a.iniciativa || a.created_at.localeCompare(b.created_at),
  );
}

export function InitiativeTracker({
  mesaId,
  initial,
  isGm,
}: {
  mesaId: string;
  initial: CombatenteRow[];
  isGm: boolean;
}) {
  const [lista, setLista] = useState<CombatenteRow[]>(ordenar(initial));
  const [nome, setNome] = useState("");
  const [valor, setValor] = useState<number | "">("");

  // Sincroniza a iniciativa em tempo real (todos veem o turno atual).
  useEffect(() => {
    const supabase = createClient();
    const channel = supabase
      .channel(`rt:combate:${mesaId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "combate_iniciativa",
          filter: `mesa_id=eq.${mesaId}`,
        },
        (payload) => {
          if (payload.eventType === "INSERT") {
            const row = payload.new as CombatenteRow;
            setLista((prev) =>
              prev.some((c) => c.id === row.id) ? prev : ordenar([...prev, row]),
            );
          } else if (payload.eventType === "UPDATE") {
            const row = payload.new as CombatenteRow;
            setLista((prev) =>
              ordenar(prev.map((c) => (c.id === row.id ? row : c))),
            );
          } else if (payload.eventType === "DELETE") {
            const oldId = (payload.old as { id: string }).id;
            setLista((prev) => prev.filter((c) => c.id !== oldId));
          }
        },
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [mesaId]);

  async function adicionar(e: React.FormEvent) {
    e.preventDefault();
    if (!nome.trim()) return;
    const supabase = createClient();
    await supabase.from("combate_iniciativa").insert({
      mesa_id: mesaId,
      nome: nome.trim(),
      iniciativa: valor === "" ? 0 : valor,
    });
    setNome("");
    setValor("");
  }

  async function remover(id: string) {
    const supabase = createClient();
    await supabase.from("combate_iniciativa").delete().eq("id", id);
  }

  async function proximoTurno() {
    if (lista.length === 0) return;
    const ordenada = ordenar(lista);
    const idxAtual = ordenada.findIndex((c) => c.atual);
    const proximo = ordenada[(idxAtual + 1) % ordenada.length];
    const supabase = createClient();
    // Zera o atual e marca o próximo.
    await supabase
      .from("combate_iniciativa")
      .update({ atual: false })
      .eq("mesa_id", mesaId);
    await supabase
      .from("combate_iniciativa")
      .update({ atual: true })
      .eq("id", proximo.id);
  }

  async function limpar() {
    const supabase = createClient();
    await supabase.from("combate_iniciativa").delete().eq("mesa_id", mesaId);
  }

  if (!isGm && lista.length === 0) return null;

  return (
    <section className="rounded-lg border border-gray-200 p-4 dark:border-gray-800">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold">Iniciativa</h2>
        {isGm && lista.length > 0 && (
          <div className="flex gap-2">
            <button
              onClick={proximoTurno}
              className="rounded-md bg-gray-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
            >
              Próximo turno →
            </button>
            <button
              onClick={limpar}
              className="rounded-md border border-gray-300 px-3 py-1.5 text-xs hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
            >
              Limpar
            </button>
          </div>
        )}
      </div>

      {lista.length > 0 ? (
        <ol className="flex flex-col gap-1">
          {lista.map((c) => (
            <li
              key={c.id}
              className={`flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm ${
                c.atual
                  ? "border-blue-400 bg-blue-50 dark:border-blue-700 dark:bg-blue-950"
                  : "border-gray-100 dark:border-gray-800"
              }`}
            >
              <span className="w-8 font-mono text-gray-500">{c.iniciativa}</span>
              <span className="font-medium">{c.nome}</span>
              {c.atual && (
                <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                  turno
                </span>
              )}
              {isGm && (
                <button
                  onClick={() => remover(c.id)}
                  className="ml-auto text-xs text-red-600 hover:underline"
                >
                  remover
                </button>
              )}
            </li>
          ))}
        </ol>
      ) : (
        <p className="text-sm text-gray-500">Combate não iniciado.</p>
      )}

      {isGm && (
        <form onSubmit={adicionar} className="mt-3 flex flex-wrap items-center gap-2">
          <input
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Combatente"
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-900"
          />
          <input
            type="number"
            value={valor}
            onChange={(e) =>
              setValor(e.target.value === "" ? "" : Number(e.target.value))
            }
            placeholder="init"
            className="w-20 rounded-md border border-gray-300 px-2 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-900"
          />
          <button
            type="submit"
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
          >
            Adicionar
          </button>
        </form>
      )}
    </section>
  );
}
