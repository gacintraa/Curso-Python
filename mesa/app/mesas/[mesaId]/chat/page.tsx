import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ChatLive, type ChatRow } from "./chat-live";

export default async function ChatPage({
  params,
}: {
  params: Promise<{ mesaId: string }>;
}) {
  const { mesaId } = await params;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: mesa } = await supabase
    .from("mesas")
    .select("id")
    .eq("id", mesaId)
    .single();
  if (!mesa) notFound();

  const { data: membros } = await supabase
    .from("mesa_membros")
    .select("user_id")
    .eq("mesa_id", mesaId);
  const memberIds = membros?.map((m) => m.user_id) ?? [];

  const [{ data: perfis }, { data: mensagens }] = await Promise.all([
    memberIds.length
      ? supabase.from("profiles").select("id, display_name").in("id", memberIds)
      : Promise.resolve({ data: [] as { id: string; display_name: string }[] }),
    supabase
      .from("chat_mensagens")
      .select("id, autor_id, conteudo, created_at")
      .eq("mesa_id", mesaId)
      .order("created_at", { ascending: true })
      .limit(100),
  ]);

  const autorNomes = Object.fromEntries(
    (perfis ?? []).map((p) => [p.id, p.display_name]),
  );

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-gray-500">
        Chat ao vivo da mesa — ideal para as sessões síncronas.
      </p>
      <ChatLive
        mesaId={mesaId}
        meuId={user.id}
        initial={(mensagens as ChatRow[]) ?? []}
        autorNomes={autorNomes}
      />
    </div>
  );
}
