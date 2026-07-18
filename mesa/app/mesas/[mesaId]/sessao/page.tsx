import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { BoardWrapper } from "../mapa/board-wrapper";
import type { TokenRow } from "../mapa/board";
import { InitiativeTracker, type CombatenteRow } from "../mapa/initiative-tracker";
import { ChatLive, type ChatRow } from "../chat/chat-live";
import { RolagensLive, type RolagemRow } from "../dados/rolagens-live";

export default async function SessaoPage({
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
    .select("id, gm_id")
    .eq("id", mesaId)
    .single();
  if (!mesa) notFound();
  const isGm = mesa.gm_id === user.id;

  // Mapa ativo + seus tokens.
  const { data: ativo } = await supabase
    .from("mapas")
    .select("id, imagem_url, grid_size, largura, altura")
    .eq("mesa_id", mesaId)
    .eq("ativo", true)
    .maybeSingle();

  const { data: membros } = await supabase
    .from("mesa_membros")
    .select("user_id")
    .eq("mesa_id", mesaId);
  const memberIds = membros?.map((m) => m.user_id) ?? [];

  const [
    { data: tokens },
    { data: combate },
    { data: perfis },
    { data: personagens },
    { data: mensagens },
    { data: rolagens },
  ] = await Promise.all([
    ativo
      ? supabase
          .from("tokens")
          .select("id, mapa_id, personagem_id, dono_id, label, cor, x, y")
          .eq("mapa_id", ativo.id)
      : Promise.resolve({ data: [] as TokenRow[] }),
    supabase
      .from("combate_iniciativa")
      .select("id, nome, iniciativa, atual, created_at")
      .eq("mesa_id", mesaId),
    memberIds.length
      ? supabase.from("profiles").select("id, display_name").in("id", memberIds)
      : Promise.resolve({ data: [] as { id: string; display_name: string }[] }),
    supabase
      .from("personagens")
      .select("id, nome, dono_id, avatar_url")
      .eq("mesa_id", mesaId),
    supabase
      .from("chat_mensagens")
      .select("id, autor_id, conteudo, created_at")
      .eq("mesa_id", mesaId)
      .order("created_at", { ascending: true })
      .limit(100),
    supabase
      .from("rolagens")
      .select(
        "id, autor_id, personagem_id, notacao, resultado, total, contexto, created_at",
      )
      .eq("mesa_id", mesaId)
      .order("created_at", { ascending: false })
      .limit(20),
  ]);

  const autorNomes = Object.fromEntries(
    (perfis ?? []).map((p) => [p.id, p.display_name]),
  );
  const persNomes = Object.fromEntries(
    (personagens ?? []).map((p) => [p.id, p.nome]),
  );

  // Roster: cada jogador com seu personagem (avatar + nome).
  const persDoDono = new Map(
    (personagens ?? []).map((p) => [p.dono_id, p]),
  );
  const roster = (perfis ?? []).map((p) => ({
    userId: p.id,
    nome: p.display_name,
    personagem: persDoDono.get(p.id) ?? null,
  }));

  return (
    <div className="flex flex-col gap-4">
      <h2 className="titulo-medieval text-xl font-semibold">Sessão</h2>

      {/* Iniciativa/turnos no topo — mostra "de quem é a vez". */}
      <InitiativeTracker
        mesaId={mesaId}
        initial={(combate as CombatenteRow[]) ?? []}
        isGm={isGm}
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-2">
          <div className="card p-3">
            <h3 className="titulo-medieval mb-2 text-sm font-semibold">Mapa</h3>
            {ativo ? (
              <div className="overflow-x-auto">
                <BoardWrapper
                  mapa={{
                    id: ativo.id,
                    imagem_url: ativo.imagem_url,
                    grid_size: ativo.grid_size,
                    largura: ativo.largura,
                    altura: ativo.altura,
                  }}
                  initialTokens={(tokens as TokenRow[]) ?? []}
                  meuId={user.id}
                  isGm={isGm}
                  maxWidth={640}
                />
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                Nenhum mapa ativo. {isGm ? "Ative um na aba Mapa." : ""}
              </p>
            )}
          </div>

          <div className="card p-3">
            <h3 className="titulo-medieval mb-2 text-sm font-semibold">
              Ações (rolagens ao vivo)
            </h3>
            <RolagensLive
              mesaId={mesaId}
              initial={(rolagens as RolagemRow[]) ?? []}
              autorNomes={autorNomes}
              persNomes={persNomes}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="card p-3">
            <h3 className="titulo-medieval mb-2 text-sm font-semibold">
              Jogadores
            </h3>
            <ul className="flex flex-col gap-2">
              {roster.map((r) => (
                <li key={r.userId} className="flex items-center gap-2 text-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={r.personagem?.avatar_url || "/window.svg"}
                    alt=""
                    className="h-8 w-8 rounded object-cover"
                  />
                  <span>
                    <span className="font-medium">
                      {r.personagem?.nome ?? "—"}
                    </span>
                    <span className="block text-xs text-gray-500">{r.nome}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-3">
            <h3 className="titulo-medieval mb-2 text-sm font-semibold">
              Chat de combate
            </h3>
            <ChatLive
              mesaId={mesaId}
              meuId={user.id}
              initial={(mensagens as ChatRow[]) ?? []}
              autorNomes={autorNomes}
              altura="h-72"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
