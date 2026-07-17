"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

/**
 * Indicador de presença (quem está online na mesa), via Supabase Realtime
 * Presence. Cada cliente "publica" seu nome no canal da mesa e recebe a lista
 * consolidada de quem está conectado.
 */
export function PresenceBar({
  mesaId,
  meuId,
  displayName,
}: {
  mesaId: string;
  meuId: string;
  displayName: string;
}) {
  const [online, setOnline] = useState<{ id: string; nome: string }[]>([]);

  useEffect(() => {
    const supabase = createClient();
    const channel = supabase.channel(`presence:mesa:${mesaId}`, {
      config: { presence: { key: meuId } },
    });

    channel.on("presence", { event: "sync" }, () => {
      const state = channel.presenceState<{ display_name: string }>();
      const list = Object.entries(state).map(([id, metas]) => ({
        id,
        nome: metas[0]?.display_name ?? "—",
      }));
      setOnline(list);
    });

    channel.subscribe(async (status) => {
      if (status === "SUBSCRIBED") {
        await channel.track({ display_name: displayName });
      }
    });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [mesaId, meuId, displayName]);

  if (online.length === 0) return null;

  return (
    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-gray-500">
      <span>Online:</span>
      {online.map((u) => (
        <span key={u.id} className="inline-flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          {u.nome}
        </span>
      ))}
    </div>
  );
}
