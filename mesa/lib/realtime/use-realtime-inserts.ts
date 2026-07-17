"use client";

import { useEffect, useRef } from "react";
import { createClient } from "@/lib/supabase/client";

/**
 * Assina inserts de uma tabela via Supabase Realtime (Postgres Changes) e
 * chama `onInsert` a cada linha nova. A RLS continua valendo: o cliente só
 * recebe mudanças das linhas que teria permissão de ler.
 *
 * `filter` usa a sintaxe do Realtime, ex.: `mesa_id=eq.<uuid>` ou
 * `thread_id=eq.<uuid>`.
 */
export function useRealtimeInserts<T>({
  table,
  filter,
  channelName,
  onInsert,
}: {
  table: string;
  filter: string;
  channelName: string;
  onInsert: (row: T) => void;
}) {
  // Mantém o callback atual sem re-assinar o canal a cada render.
  const cb = useRef(onInsert);
  useEffect(() => {
    cb.current = onInsert;
  });

  useEffect(() => {
    const supabase = createClient();
    const channel = supabase
      .channel(channelName)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table, filter },
        (payload) => cb.current(payload.new as T),
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [table, filter, channelName]);
}
