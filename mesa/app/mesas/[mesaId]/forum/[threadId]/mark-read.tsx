"use client";

import { useEffect } from "react";
import { markReadAction } from "../actions";

/** Marca a thread como lida quando a página abre no navegador. */
export function MarkRead({ threadId }: { threadId: string }) {
  useEffect(() => {
    markReadAction(threadId);
  }, [threadId]);
  return null;
}
