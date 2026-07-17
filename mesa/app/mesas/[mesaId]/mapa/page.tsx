import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { MapManager, type MapaResumo } from "./map-manager";
import { BoardWrapper } from "./board-wrapper";
import { TokenManager } from "./token-manager";
import { InitiativeTracker, type CombatenteRow } from "./initiative-tracker";
import type { TokenRow } from "./board";

export default async function MapaPage({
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

  const { data: mapas } = await supabase
    .from("mapas")
    .select("id, nome, ativo, grid_size, imagem_url, largura, altura")
    .eq("mesa_id", mesaId)
    .order("created_at", { ascending: true });

  const ativo = mapas?.find((m) => m.ativo) ?? null;

  const { data: tokens } = ativo
    ? await supabase
        .from("tokens")
        .select("id, mapa_id, personagem_id, dono_id, label, cor, x, y")
        .eq("mapa_id", ativo.id)
    : { data: [] as TokenRow[] };

  // Membros (para o seletor de "quem move" no gerenciador de tokens).
  const { data: membros } = await supabase
    .from("mesa_membros")
    .select("user_id")
    .eq("mesa_id", mesaId);
  const memberIds = membros?.map((m) => m.user_id) ?? [];
  const { data: perfis } = memberIds.length
    ? await supabase.from("profiles").select("id, display_name").in("id", memberIds)
    : { data: [] as { id: string; display_name: string }[] };
  const membrosLista = (perfis ?? []).map((p) => ({
    id: p.id,
    nome: p.display_name,
  }));

  const resumos: MapaResumo[] = (mapas ?? []).map((m) => ({
    id: m.id,
    nome: m.nome,
    ativo: m.ativo,
    grid_size: m.grid_size,
  }));

  const { data: combate } = await supabase
    .from("combate_iniciativa")
    .select("id, nome, iniciativa, atual, created_at")
    .eq("mesa_id", mesaId);

  return (
    <div className="flex flex-col gap-5">
      <InitiativeTracker
        mesaId={mesaId}
        initial={(combate as CombatenteRow[]) ?? []}
        isGm={isGm}
      />

      {isGm && <MapManager mesaId={mesaId} mapas={resumos} />}

      {ativo ? (
        <>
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
          />
          {isGm && (
            <TokenManager
              mapaId={ativo.id}
              gridSize={ativo.grid_size}
              membros={membrosLista}
              tokens={(tokens as TokenRow[]) ?? []}
            />
          )}
        </>
      ) : (
        <p className="text-sm text-gray-500">
          {isGm
            ? "Nenhum mapa ativo. Suba um mapa acima para começar."
            : "O mestre ainda não ativou nenhum mapa."}
        </p>
      )}
    </div>
  );
}
