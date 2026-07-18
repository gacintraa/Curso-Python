"use client";

import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRealtimeInserts } from "@/lib/realtime/use-realtime-inserts";

export type ChatRow = {
  id: string;
  autor_id: string;
  conteudo: string;
  created_at: string;
};

function hora(iso: string): string {
  return new Date(iso).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function ChatLive({
  mesaId,
  meuId,
  initial,
  autorNomes,
  altura = "h-[60vh]",
}: {
  mesaId: string;
  meuId: string;
  initial: ChatRow[];
  autorNomes: Record<string, string>;
  altura?: string;
}) {
  const [msgs, setMsgs] = useState<ChatRow[]>(initial);
  const [texto, setTexto] = useState("");
  const [enviando, setEnviando] = useState(false);
  const fimRef = useRef<HTMLDivElement>(null);

  useRealtimeInserts<ChatRow>({
    table: "chat_mensagens",
    filter: `mesa_id=eq.${mesaId}`,
    channelName: `rt:chat:${mesaId}`,
    onInsert: (row) =>
      setMsgs((prev) =>
        prev.some((m) => m.id === row.id) ? prev : [...prev, row],
      ),
  });

  // Rola para o fim quando chegam mensagens.
  useEffect(() => {
    fimRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs.length]);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    const conteudo = texto.trim();
    if (!conteudo || enviando) return;
    setEnviando(true);
    const supabase = createClient();
    const { error } = await supabase
      .from("chat_mensagens")
      .insert({ mesa_id: mesaId, autor_id: meuId, conteudo });
    setEnviando(false);
    if (!error) setTexto("");
    // A própria mensagem volta pelo Realtime e é anexada (com dedupe por id).
  }

  return (
    <div className="flex flex-col gap-3">
      <div
        className={`flex ${altura} flex-col gap-2 overflow-y-auto rounded-lg border border-gray-200 p-3 dark:border-gray-800`}
      >
        {msgs.length === 0 ? (
          <p className="m-auto text-sm text-gray-500">
            Sem mensagens. Diga oi!
          </p>
        ) : (
          msgs.map((m) => {
            const meu = m.autor_id === meuId;
            return (
              <div
                key={m.id}
                className={`max-w-[80%] rounded-lg px-3 py-1.5 text-sm ${
                  meu
                    ? "self-end bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                    : "self-start bg-gray-100 dark:bg-gray-800"
                }`}
              >
                {!meu && (
                  <div className="text-xs font-semibold text-gray-500">
                    {autorNomes[m.autor_id] ?? "—"}
                  </div>
                )}
                <div className="whitespace-pre-wrap">{m.conteudo}</div>
                <div
                  className={`text-right text-[10px] ${
                    meu ? "text-gray-300 dark:text-gray-500" : "text-gray-400"
                  }`}
                >
                  {hora(m.created_at)}
                </div>
              </div>
            );
          })
        )}
        <div ref={fimRef} />
      </div>

      <form onSubmit={enviar} className="flex gap-2">
        <input
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Mensagem…"
          className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
        />
        <button
          type="submit"
          disabled={enviando}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
        >
          Enviar
        </button>
      </form>
    </div>
  );
}
