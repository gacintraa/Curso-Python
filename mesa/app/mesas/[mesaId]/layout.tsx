import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PresenceBar } from "./presence-bar";

export default async function MesaLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ mesaId: string }>;
}) {
  const { mesaId } = await params;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // RLS: só volta se o usuário for membro desta mesa.
  const { data: mesa } = await supabase
    .from("mesas")
    .select("id, nome, gm_id")
    .eq("id", mesaId)
    .single();
  if (!mesa) notFound();

  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name")
    .eq("id", user.id)
    .single();

  const isGm = mesa.gm_id === user.id;

  // Contador de threads do fórum com novidades (para o badge no menu).
  const [{ data: threads }, { data: leituras }] = await Promise.all([
    supabase.from("forum_threads").select("id, updated_at").eq("mesa_id", mesaId),
    supabase.from("forum_leituras").select("thread_id, last_read_at").eq("user_id", user.id),
  ]);
  const lidoEm = new Map(leituras?.map((l) => [l.thread_id, l.last_read_at]));
  const naoLidas =
    threads?.filter((t) => {
      const lido = lidoEm.get(t.id);
      return !lido || t.updated_at > lido;
    }).length ?? 0;

  const nav: {
    href: string;
    label: string;
    badge?: number;
    destaque?: boolean;
  }[] = [
    { href: `/mesas/${mesaId}`, label: "Visão geral" },
    { href: `/mesas/${mesaId}/sessao`, label: "⚔ Sessão", destaque: true },
    { href: `/mesas/${mesaId}/ficha`, label: "Ficha" },
    { href: `/mesas/${mesaId}/forum`, label: "Fórum", badge: naoLidas },
    { href: `/mesas/${mesaId}/chat`, label: "Chat" },
    { href: `/mesas/${mesaId}/mapa`, label: "Mapa" },
    { href: `/mesas/${mesaId}/dados`, label: "Dados" },
    ...(isGm ? [{ href: `/mesas/${mesaId}/config`, label: "Config" }] : []),
  ];

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-8">
      <header className="card mb-4 p-4">
        <Link href="/mesas" className="text-sm opacity-60 hover:underline">
          ← Minhas mesas
        </Link>
        <h1 className="titulo-medieval mt-1 text-3xl font-bold">{mesa.nome}</h1>
        <nav className="mt-3 flex flex-wrap gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                item.destaque
                  ? "btn-primary flex items-center gap-1.5 px-3 py-1.5 text-sm"
                  : "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
              }
            >
              {item.label}
              {item.badge ? (
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-semibold text-white">
                  {item.badge}
                </span>
              ) : null}
            </Link>
          ))}
        </nav>
        <PresenceBar
          mesaId={mesaId}
          meuId={user.id}
          displayName={profile?.display_name ?? "Alguém"}
        />
      </header>

      <div className="py-6">{children}</div>
    </div>
  );
}
