import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

/**
 * No Next 16 o antigo "middleware" chama-se "proxy". Roda antes de cada
 * request para renovar a sessão do Supabase e proteger rotas internas.
 */
export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Roda em todas as rotas, exceto arquivos estáticos e imagens:
     * - _next/static, _next/image
     * - favicon.ico e arquivos de imagem comuns
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
