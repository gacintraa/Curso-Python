"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export type InimigoRow = {
  id: string;
  nome: string;
  descricao: string | null;
  atributos: Record<string, string | number>;
};

/** Ficha de inimigos do mestre: atributos livres (chave → valor). */
export function InimigosManager({
  mesaId,
  inimigos,
}: {
  mesaId: string;
  inimigos: InimigoRow[];
}) {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [busy, setBusy] = useState(false);

  async function criar(e: React.FormEvent) {
    e.preventDefault();
    if (!nome.trim() || busy) return;
    setBusy(true);
    const supabase = createClient();
    await supabase.from("inimigos").insert({
      mesa_id: mesaId,
      nome: nome.trim(),
      atributos: { PV: 10 },
    });
    setBusy(false);
    setNome("");
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-4">
      <form onSubmit={criar} className="flex gap-2">
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Nome do inimigo (ex.: Goblin arqueiro)"
          className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
        />
        <button
          type="submit"
          disabled={busy || !nome.trim()}
          className="btn-primary px-4 py-2 text-sm disabled:opacity-50"
        >
          Criar inimigo
        </button>
      </form>

      {inimigos.length === 0 ? (
        <p className="text-sm text-gray-500">
          Nenhum inimigo ainda. Os jogadores não veem esta aba.
        </p>
      ) : (
        inimigos.map((i) => (
          <InimigoCard key={i.id} mesaId={mesaId} inimigo={i} />
        ))
      )}
    </div>
  );
}

function InimigoCard({
  mesaId,
  inimigo,
}: {
  mesaId: string;
  inimigo: InimigoRow;
}) {
  const router = useRouter();
  const [chave, setChave] = useState("");
  const [valor, setValor] = useState("");
  const [init, setInit] = useState(10);
  const [msg, setMsg] = useState<string | null>(null);

  async function salvarAtributos(atributos: Record<string, string | number>) {
    const supabase = createClient();
    await supabase.from("inimigos").update({ atributos }).eq("id", inimigo.id);
    router.refresh();
  }

  function addAtributo(e: React.FormEvent) {
    e.preventDefault();
    const k = chave.trim();
    if (!k) return;
    const v = valor.trim();
    const num = Number(v);
    salvarAtributos({
      ...inimigo.atributos,
      [k]: v !== "" && !Number.isNaN(num) ? num : v,
    });
    setChave("");
    setValor("");
  }

  async function remover() {
    if (!confirm(`Excluir "${inimigo.nome}"?`)) return;
    const supabase = createClient();
    await supabase.from("inimigos").delete().eq("id", inimigo.id);
    router.refresh();
  }

  async function enviarIniciativa() {
    const supabase = createClient();
    const { error } = await supabase.from("combate_iniciativa").insert({
      mesa_id: mesaId,
      nome: inimigo.nome,
      iniciativa: init,
    });
    setMsg(error ? "Erro ao enviar." : "Na iniciativa!");
    setTimeout(() => setMsg(null), 2000);
  }

  return (
    <section className="card p-4">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <h3 className="font-semibold">{inimigo.nome}</h3>
        <div className="ml-auto flex items-center gap-2 text-sm">
          <label className="flex items-center gap-1 text-xs text-gray-500">
            init:
            <input
              type="number"
              value={init}
              onChange={(e) => setInit(Number(e.target.value) || 0)}
              className="w-14 rounded border border-gray-300 px-1 py-0.5 text-xs dark:border-gray-700 dark:bg-gray-900"
            />
          </label>
          <button
            onClick={enviarIniciativa}
            className="rounded-md border border-gray-300 px-2 py-1 text-xs hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
            title="Adicionar à iniciativa da Sessão"
          >
            → iniciativa
          </button>
          <button
            onClick={remover}
            className="text-xs text-red-600 hover:underline"
          >
            excluir
          </button>
          {msg && <span className="text-xs text-gray-500">{msg}</span>}
        </div>
      </div>

      <div className="mb-2 flex flex-wrap gap-1.5">
        {Object.entries(inimigo.atributos).map(([k, v]) => (
          <span
            key={k}
            className="inline-flex items-center gap-1 rounded-md border border-gray-300 px-2 py-1 text-sm dark:border-gray-700"
          >
            <span className="text-gray-500">{k}:</span>
            <span className="font-medium">{String(v)}</span>
            <button
              onClick={() => {
                const rest = { ...inimigo.atributos };
                delete rest[k];
                salvarAtributos(rest);
              }}
              className="text-red-600 hover:font-bold"
              title="Remover atributo"
            >
              ✕
            </button>
          </span>
        ))}
      </div>

      <form onSubmit={addAtributo} className="flex flex-wrap items-center gap-2">
        <input
          value={chave}
          onChange={(e) => setChave(e.target.value)}
          placeholder="Atributo (ex.: PV, CA, Ataque)"
          className="w-44 rounded-md border border-gray-300 px-2 py-1 text-sm dark:border-gray-700 dark:bg-gray-900"
        />
        <input
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          placeholder="Valor (ex.: 12 ou +4)"
          className="w-36 rounded-md border border-gray-300 px-2 py-1 text-sm dark:border-gray-700 dark:bg-gray-900"
        />
        <button
          type="submit"
          className="rounded-md border border-gray-300 px-2 py-1 text-sm hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
        >
          + atributo
        </button>
      </form>
    </section>
  );
}
