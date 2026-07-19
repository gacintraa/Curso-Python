"use client";

import { useState, useTransition } from "react";
import { rolarSessaoAction } from "./actions";

/**
 * Painel de rolagem da Sessão: botões com os dados liberados pelo mestre
 * (clicou, rolou) + campo livre para o GM. O resultado aparece no log de
 * rolagens via Realtime.
 */
export function RollPanel({
  mesaId,
  isGm,
  dadosRapidos,
  meuPersonagemId,
}: {
  mesaId: string;
  isGm: boolean;
  dadosRapidos: string[];
  meuPersonagemId: string | null;
}) {
  const [pending, startTransition] = useTransition();
  const [livre, setLivre] = useState("");
  const [erro, setErro] = useState<string | null>(null);

  function rolar(notacao: string) {
    setErro(null);
    startTransition(async () => {
      const res = await rolarSessaoAction({
        mesaId,
        notacao,
        personagemId: meuPersonagemId,
      });
      if (!res.ok) setErro(res.error ?? "Erro ao rolar.");
    });
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-1.5">
        {dadosRapidos.map((d) => (
          <button
            key={d}
            onClick={() => rolar(d)}
            disabled={pending}
            className="btn-primary px-3 py-1.5 font-mono text-sm disabled:opacity-50"
            title={`Rolar ${d}`}
          >
            {d}
          </button>
        ))}
        {dadosRapidos.length === 0 && (
          <p className="text-sm text-gray-500">
            O mestre ainda não liberou dados (aba Config).
          </p>
        )}
      </div>

      {isGm && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (livre.trim()) rolar(livre);
          }}
          className="flex gap-2"
        >
          <input
            value={livre}
            onChange={(e) => setLivre(e.target.value)}
            placeholder="Rolagem livre do mestre (ex.: 4d6dl1)"
            className="flex-1 rounded-md border border-gray-300 px-3 py-1.5 font-mono text-sm dark:border-gray-700 dark:bg-gray-900"
          />
          <button
            type="submit"
            disabled={pending}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-100 disabled:opacity-50 dark:border-gray-700 dark:hover:bg-gray-800"
          >
            Rolar
          </button>
        </form>
      )}

      {erro && <p className="text-sm text-red-600">{erro}</p>}
    </div>
  );
}
