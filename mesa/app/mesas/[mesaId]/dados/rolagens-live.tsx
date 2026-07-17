"use client";

import { useState } from "react";
import { useRealtimeInserts } from "@/lib/realtime/use-realtime-inserts";

export type RolagemRow = {
  id: string;
  autor_id: string;
  personagem_id: string | null;
  notacao: string;
  resultado: unknown;
  total: number | string;
  contexto: string | null;
  created_at: string;
};

function formatarData(iso: string): string {
  return new Date(iso).toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

function outputDe(resultado: unknown, fallback: string): string {
  if (
    resultado &&
    typeof resultado === "object" &&
    "output" in resultado &&
    typeof (resultado as { output: unknown }).output === "string"
  ) {
    return (resultado as { output: string }).output;
  }
  return fallback;
}

export function RolagensLive({
  mesaId,
  initial,
  autorNomes,
  persNomes,
}: {
  mesaId: string;
  initial: RolagemRow[];
  autorNomes: Record<string, string>;
  persNomes: Record<string, string>;
}) {
  const [rows, setRows] = useState<RolagemRow[]>(initial);

  useRealtimeInserts<RolagemRow>({
    table: "rolagens",
    filter: `mesa_id=eq.${mesaId}`,
    channelName: `rt:rolagens:${mesaId}`,
    onInsert: (row) =>
      setRows((prev) =>
        prev.some((r) => r.id === row.id) ? prev : [row, ...prev],
      ),
  });

  if (rows.length === 0) {
    return <p className="text-sm text-gray-500">Nenhuma rolagem ainda.</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {rows.map((r) => {
        const quem = r.personagem_id
          ? (persNomes[r.personagem_id] ?? "Personagem")
          : (autorNomes[r.autor_id] ?? "—");
        return (
          <li
            key={r.id}
            className="rounded-lg border border-gray-200 p-3 text-sm dark:border-gray-800"
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">{quem}</span>
              <span className="text-xs text-gray-400">
                {formatarData(r.created_at)}
              </span>
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-mono text-gray-600 dark:text-gray-300">
                {outputDe(r.resultado, r.notacao)}
              </span>
              <span className="text-lg font-bold">= {Number(r.total)}</span>
            </div>
            {r.contexto && (
              <p className="mt-0.5 text-xs text-gray-500">{r.contexto}</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
