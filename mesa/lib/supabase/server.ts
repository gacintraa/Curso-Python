import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "@/types/database";

/**
 * Client Supabase para uso no servidor (Server Components, Server Actions,
 * Route Handlers). No Next 16, `cookies()` é assíncrono — por isso a função
 * é `async` e precisa de `await createClient()`.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // `setAll` foi chamado de um Server Component (onde não se pode
            // escrever cookies). Pode ser ignorado: o proxy.ts cuida de
            // renovar a sessão a cada request.
          }
        },
      },
    },
  );
}
