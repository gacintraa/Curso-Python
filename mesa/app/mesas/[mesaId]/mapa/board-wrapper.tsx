"use client";

import dynamic from "next/dynamic";
import type { MapaBoard, TokenRow } from "./board";

// Konva usa canvas do navegador — nunca renderiza no servidor.
const Board = dynamic(() => import("./board").then((m) => m.Board), {
  ssr: false,
  loading: () => (
    <div className="flex h-64 items-center justify-center rounded-lg border border-gray-200 text-sm text-gray-500 dark:border-gray-800">
      Carregando tabuleiro…
    </div>
  ),
});

export function BoardWrapper(props: {
  mapa: MapaBoard;
  initialTokens: TokenRow[];
  meuId: string;
  isGm: boolean;
  maxWidth?: number;
}) {
  return <Board {...props} />;
}
