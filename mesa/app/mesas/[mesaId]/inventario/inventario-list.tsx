"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export type ItemRow = {
  id: string;
  personagem_id: string;
  nome: string;
  quantidade: number;
  descricao: string | null;
};

/**
 * Lista de itens de UM personagem. Quem pode editar (dono ou GM) ganha os
 * controles de adicionar/quantidade/remover — a RLS reforça no banco.
 */
export function InventarioList({
  mesaId,
  personagemId,
  itens,
  podeEditar,
}: {
  mesaId: string;
  personagemId: string;
  itens: ItemRow[];
  podeEditar: boolean;
}) {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [qtd, setQtd] = useState(1);
  const [descricao, setDescricao] = useState("");
  const [busy, setBusy] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function adicionar(e: React.FormEvent) {
    e.preventDefault();
    if (!nome.trim() || busy) return;
    setBusy(true);
    setErro(null);
    const supabase = createClient();
    const { error } = await supabase.from("inventario_itens").insert({
      mesa_id: mesaId,
      personagem_id: personagemId,
      nome: nome.trim(),
      quantidade: qtd,
      descricao: descricao.trim() || null,
    });
    setBusy(false);
    if (error) {
      setErro("Não consegui adicionar o item.");
      return;
    }
    setNome("");
    setQtd(1);
    setDescricao("");
    router.refresh();
  }

  async function mudarQtd(id: string, quantidade: number) {
    if (quantidade < 0) return;
    const supabase = createClient();
    if (quantidade === 0) {
      await supabase.from("inventario_itens").delete().eq("id", id);
    } else {
      await supabase
        .from("inventario_itens")
        .update({ quantidade })
        .eq("id", id);
    }
    router.refresh();
  }

  async function remover(id: string) {
    const supabase = createClient();
    await supabase.from("inventario_itens").delete().eq("id", id);
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-2">
      {itens.length > 0 ? (
        <ul className="flex flex-col gap-1">
          {itens.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-2 rounded-md border border-gray-200 px-3 py-2 text-sm dark:border-gray-800"
            >
              <span className="font-medium">{item.nome}</span>
              {item.descricao && (
                <span className="text-xs text-gray-500">{item.descricao}</span>
              )}
              <span className="ml-auto flex items-center gap-1">
                {podeEditar ? (
                  <>
                    <button
                      onClick={() => mudarQtd(item.id, item.quantidade - 1)}
                      className="rounded border border-gray-300 px-1.5 text-xs hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
                      title="Diminuir (0 remove)"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-mono">
                      {item.quantidade}
                    </span>
                    <button
                      onClick={() => mudarQtd(item.id, item.quantidade + 1)}
                      className="rounded border border-gray-300 px-1.5 text-xs hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
                      title="Aumentar"
                    >
                      +
                    </button>
                    <button
                      onClick={() => remover(item.id)}
                      className="ml-2 text-xs text-red-600 hover:underline"
                    >
                      remover
                    </button>
                  </>
                ) : (
                  <span className="font-mono">×{item.quantidade}</span>
                )}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-gray-500">Inventário vazio.</p>
      )}

      {podeEditar && (
        <form onSubmit={adicionar} className="flex flex-wrap items-center gap-2">
          <input
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Item (ex.: Poção de cura)"
            className="min-w-40 flex-1 rounded-md border border-gray-300 px-3 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-900"
          />
          <input
            type="number"
            min={1}
            value={qtd}
            onChange={(e) => setQtd(Math.max(1, Number(e.target.value) || 1))}
            className="w-16 rounded-md border border-gray-300 px-2 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-900"
            title="Quantidade"
          />
          <input
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Descrição (opcional)"
            className="min-w-40 flex-1 rounded-md border border-gray-300 px-3 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-900"
          />
          <button
            type="submit"
            disabled={busy}
            className="btn-primary px-3 py-1.5 text-sm disabled:opacity-50"
          >
            Adicionar
          </button>
          {erro && <span className="text-sm text-red-600">{erro}</span>}
        </form>
      )}
    </div>
  );
}
