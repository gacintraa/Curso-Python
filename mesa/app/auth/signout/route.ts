import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Logout. Encerra a sessão e volta para a landing.
 * Usado por um <form method="post" action="/auth/signout">.
 */
export async function POST(request: Request) {
  const supabase = await createClient();
  await supabase.auth.signOut();
  // 303 para o POST virar um GET na landing.
  return NextResponse.redirect(new URL("/", request.url), { status: 303 });
}
