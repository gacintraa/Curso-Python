"use client";

import { useState, useTransition } from "react";
import { saveDadosRapidosAction } from "./actions";
import { rolar } from "@/lib/dados/roll";

/**
 * Editor dos "dados disponíveis": as notações que aparecem como botões de
 * rolagem rápida para os jogadores na aba Sessão.
 */
export function DadosConfig({
  mesaId,
  initial,
}: {
  mesaId: string;
  initial: string[];
}) {
  const [dados, setDados] = useState<string[]>(initial);
  const [novo, setNovo] = useState("");
  const [pending, startTransition] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);

  function adicionar(e: React.FormEvent) {
    e.preventDefault();
    const n = novo.trim();
    if (!n) return;
    // Valida a notação antes de adicionar (o parser roda no navegador).
    try {
      rolar(n);
    } catch {
      setMsg(`"${n}" não é uma notação válida.`);
      return;
    }
    if (!dados.includes(n)) setDados([...dados, n]);
    setNovo("");
    setMsg(null);
  }

  function salvar() {
    startTransition(async () => {
      const res = await saveDadosRapidosAction(mesaId, dados);
      setMsg(res.ok ? "Dados salvos!" : (res.error ?? "Erro ao salvar."));
    });
  }

  return (
    <section className="card p-4">
      <h2 className="titulo-medieval text-lg font-semibold">
        Dados disponíveis
      </h2>
      <p className="mb-3 text-sm text-gray-500">
        Estes dados aparecem como botões de rolagem rápida para os jogadores na
        aba Sessão. (O mestre pode rolar qualquer notação por lá.)
      </p>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {dados.map((d) => (
          <span
            key={d}
            className="inline-flex items-center gap-1 rounded-md border border-gray-300 px-2 py-1 font-mono text-sm dark:border-gray-700"
          >
            {d}
            <button
              onClick={() => setDados(dados.filter((x) => x !== d))}
              className="text-red-600 hover:font-bold"
              title="Remover"
            >
              ✕
            </button>
          </span>
        ))}
        {dados.length === 0 && (
          <span className="text-sm text-gray-500">Nenhum dado liberado.</span>
        )}
      </div>

      <form onSubmit={adicionar} className="flex flex-wrap items-center gap-2">
        <input
          value={novo}
          onChange={(e) => setNovo(e.target.value)}
          placeholder="Ex.: 1d20+5"
          className="w-36 rounded-md border border-gray-300 px-3 py-1.5 font-mono text-sm dark:border-gray-700 dark:bg-gray-900"
        />
        <button
          type="submit"
          className="rounded-md border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
        >
          Adicionar
        </button>
        <button
          type="button"
          onClick={salvar}
          disabled={pending}
          className="btn-primary px-4 py-1.5 text-sm disabled:opacity-50"
        >
          {pending ? "Salvando…" : "Salvar dados"}
        </button>
        {msg && (
          <span className="text-sm text-gray-600 dark:text-gray-300">{msg}</span>
        )}
      </form>
    </section>
  );
}
