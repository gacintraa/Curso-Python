"use client";

import { useState, useTransition } from "react";
import { MarkdownRender } from "@/components/ficha/markdown-render";
import { saveFichaMdAction } from "./actions";

export function MarkdownFicha({
  mesaId,
  personagemId,
  initial,
}: {
  mesaId: string;
  personagemId: string;
  initial: string | null;
}) {
  const [texto, setTexto] = useState(initial ?? "");
  const [editando, setEditando] = useState(false);
  const [pending, startTransition] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);

  async function importarArquivo(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const conteudo = await file.text();
    setTexto(conteudo);
    setEditando(true);
    setMsg(null);
  }

  function salvar() {
    startTransition(async () => {
      const res = await saveFichaMdAction(mesaId, personagemId, texto);
      setMsg(res.ok ? "Ficha (Markdown) salva!" : (res.error ?? "Erro ao salvar."));
      if (res.ok) setEditando(false);
    });
  }

  return (
    <section className="rounded-lg border border-gray-200 p-4 dark:border-gray-800">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold">Ficha em Markdown</h3>
        <div className="flex items-center gap-3 text-sm">
          <label className="cursor-pointer text-blue-600 hover:underline">
            importar .md
            <input
              type="file"
              accept=".md,text/markdown,text/plain"
              className="hidden"
              onChange={importarArquivo}
            />
          </label>
          <button
            onClick={() => setEditando((v) => !v)}
            className="text-gray-600 hover:underline dark:text-gray-300"
          >
            {editando ? "pré-visualizar" : "editar"}
          </button>
        </div>
      </div>

      {editando ? (
        <div className="flex flex-col gap-2">
          <textarea
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            rows={12}
            placeholder="# Meu personagem&#10;&#10;Escreva a ficha livremente em Markdown…"
            className="w-full rounded-md border border-gray-300 px-3 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900"
          />
          <div className="flex items-center gap-3">
            <button
              onClick={salvar}
              disabled={pending}
              className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
            >
              {pending ? "Salvando…" : "Salvar"}
            </button>
            {msg && (
              <span className="text-sm text-gray-600 dark:text-gray-300">
                {msg}
              </span>
            )}
          </div>
        </div>
      ) : texto.trim() ? (
        <MarkdownRender>{texto}</MarkdownRender>
      ) : (
        <p className="text-sm text-gray-500">
          Sem ficha em Markdown ainda. Clique em <strong>editar</strong> ou
          <strong> importar .md</strong>.
        </p>
      )}
    </section>
  );
}
