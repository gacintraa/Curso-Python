"use client";

import { useEffect, useState } from "react";
import { Stage, Layer, Image as KonvaImage, Line, Circle, Text } from "react-konva";
import type Konva from "konva";
import { createClient } from "@/lib/supabase/client";

export type TokenRow = {
  id: string;
  mapa_id: string;
  personagem_id: string | null;
  dono_id: string | null;
  label: string;
  cor: string;
  x: number;
  y: number;
};

export type MapaBoard = {
  id: string;
  imagem_url: string;
  grid_size: number;
  largura: number;
  altura: number;
};

const MAX_LARGURA_PADRAO = 760; // largura máxima de exibição (px)

export function Board({
  mapa,
  initialTokens,
  meuId,
  isGm,
  maxWidth = MAX_LARGURA_PADRAO,
}: {
  mapa: MapaBoard;
  initialTokens: TokenRow[];
  meuId: string;
  isGm: boolean;
  maxWidth?: number;
}) {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [tokens, setTokens] = useState<TokenRow[]>(initialTokens);

  // Carrega a imagem do mapa.
  useEffect(() => {
    const image = new window.Image();
    image.crossOrigin = "anonymous";
    image.src = mapa.imagem_url;
    image.onload = () => setImg(image);
  }, [mapa.imagem_url]);

  // Sincroniza tokens em tempo real (insert/update/delete).
  useEffect(() => {
    const supabase = createClient();
    const channel = supabase
      .channel(`rt:tokens:${mapa.id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "tokens",
          filter: `mapa_id=eq.${mapa.id}`,
        },
        (payload) => {
          if (payload.eventType === "INSERT") {
            const row = payload.new as TokenRow;
            setTokens((prev) =>
              prev.some((t) => t.id === row.id) ? prev : [...prev, row],
            );
          } else if (payload.eventType === "UPDATE") {
            const row = payload.new as TokenRow;
            setTokens((prev) => prev.map((t) => (t.id === row.id ? row : t)));
          } else if (payload.eventType === "DELETE") {
            const oldId = (payload.old as { id: string }).id;
            setTokens((prev) => prev.filter((t) => t.id !== oldId));
          }
        },
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [mapa.id]);

  const largura = mapa.largura || img?.naturalWidth || maxWidth;
  const altura = mapa.altura || img?.naturalHeight || maxWidth;
  const scale = Math.min(1, maxWidth / largura);
  const grid = mapa.grid_size;

  async function moverToken(id: string, x: number, y: number) {
    setTokens((prev) => prev.map((t) => (t.id === id ? { ...t, x, y } : t)));
    const supabase = createClient();
    await supabase.from("tokens").update({ x, y }).eq("id", id);
  }

  // Linhas do grid.
  const linhas: number[][] = [];
  for (let gx = 0; gx <= largura; gx += grid) linhas.push([gx, 0, gx, altura]);
  for (let gy = 0; gy <= altura; gy += grid) linhas.push([0, gy, largura, gy]);

  if (!img) {
    return (
      <div className="flex h-64 items-center justify-center rounded-lg border border-gray-200 text-sm text-gray-500 dark:border-gray-800">
        Carregando mapa…
      </div>
    );
  }

  return (
    <div className="inline-block rounded-lg border border-gray-200 dark:border-gray-800">
      <Stage
        width={largura * scale}
        height={altura * scale}
        scaleX={scale}
        scaleY={scale}
      >
        <Layer>
          <KonvaImage image={img} width={largura} height={altura} />
          {linhas.map((pts, i) => (
            <Line key={i} points={pts} stroke="rgba(0,0,0,0.25)" strokeWidth={1} />
          ))}
        </Layer>
        <Layer>
          {tokens.map((t) => {
            const podeMover = isGm || t.dono_id === meuId;
            return (
              <TokenShape
                key={t.id}
                token={t}
                raio={grid * 0.4}
                draggable={podeMover}
                onMove={(x, y) => {
                  // "Encaixa" o centro do token na célula do grid.
                  const cx = Math.floor(x / grid) * grid + grid / 2;
                  const cy = Math.floor(y / grid) * grid + grid / 2;
                  moverToken(t.id, cx, cy);
                }}
              />
            );
          })}
        </Layer>
      </Stage>
    </div>
  );
}

function TokenShape({
  token,
  raio,
  draggable,
  onMove,
}: {
  token: TokenRow;
  raio: number;
  draggable: boolean;
  onMove: (x: number, y: number) => void;
}) {
  return (
    <>
      <Circle
        x={token.x}
        y={token.y}
        radius={raio}
        fill={token.cor}
        stroke="white"
        strokeWidth={2}
        draggable={draggable}
        onDragEnd={(e: Konva.KonvaEventObject<DragEvent>) =>
          onMove(e.target.x(), e.target.y())
        }
      />
      {token.label && (
        <Text
          x={token.x - raio}
          y={token.y + raio + 2}
          width={raio * 2}
          align="center"
          text={token.label}
          fontSize={12}
          fill="#111"
          listening={false}
        />
      )}
    </>
  );
}
