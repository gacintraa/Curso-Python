"use client";

import { useState } from "react";

/** Mostra um código e copia para a área de transferência ao clicar. */
export function CopyCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // navegador sem clipboard: o usuário copia manualmente.
    }
  }

  return (
    <button
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-md border border-gray-300 px-3 py-1.5 font-mono text-sm hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
      title="Copiar código"
    >
      <span>{code}</span>
      <span className="text-xs text-gray-500">{copied ? "copiado!" : "copiar"}</span>
    </button>
  );
}
