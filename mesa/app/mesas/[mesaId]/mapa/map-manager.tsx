"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export type MapaResumo = {
  id: string;
  nome: string;
  ativo: boolean;
  grid_size: number;
};

function lerDimensoes(file: File): Promise<{ w: number; h: number }> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      resolve({ w: img.naturalWidth, h: img.naturalHeight });
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Imagem inválida."));
    };
    img.src = url;
  });
}

export function MapManager({
  mesaId,
  mapas,
}: {
  mesaId: string;
  mapas: MapaResumo[];
}) {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [gridSize, setGridSize] = useState(50);
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function criar(e: React.FormEvent) {
    e.preventDefault();
    if (!file || !nome.trim() || busy) return;
    setBusy(true);
    setErro(null);
    const supabase = createClient();
    try {
      const dims = await lerDimensoes(file);
      const ext = file.name.split(".").pop() || "png";
      const path = `${mesaId}/${crypto.randomUUID()}.${ext}`;

      const { error: upErr } = await supabase.storage
        .from("mapas")
        .upload(path, file);
      if (upErr) throw upErr;

      const {
        data: { publicUrl },
      } = supabase.storage.from("mapas").getPublicUrl(path);

      // O novo mapa entra como ativo; desativa os demais primeiro.
      await supabase.from("mapas").update({ ativo: false }).eq("mesa_id", mesaId);
      const { error } = await supabase.from("mapas").insert({
        mesa_id: mesaId,
        nome: nome.trim(),
        imagem_url: publicUrl,
        grid_size: gridSize,
        largura: dims.w,
        altura: dims.h,
        ativo: true,
      });
      if (error) throw error;

      setNome("");
      setFile(null);
      router.refresh();
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao subir o mapa.");
    } finally {
      setBusy(false);
    }
  }

  async function ativar(mapaId: string) {
    const supabase = createClient();
    await supabase.from("mapas").update({ ativo: false }).eq("mesa_id", mesaId);
    await supabase.from("mapas").update({ ativo: true }).eq("id", mapaId);
    router.refresh();
  }

  async function mudarGrid(mapaId: string, valor: number) {
    const supabase = createClient();
    await supabase.from("mapas").update({ grid_size: valor }).eq("id", mapaId);
    router.refresh();
  }

  async function remover(mapaId: string) {
    const supabase = createClient();
    await supabase.from("mapas").delete().eq("id", mapaId);
    router.refresh();
  }

  return (
    <section className="rounded-lg border border-gray-200 p-4 dark:border-gray-800">
      <h2 className="mb-3 text-sm font-semibold">Mapas (mestre)</h2>

      <form onSubmit={criar} className="mb-4 flex flex-col gap-2">
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Nome do mapa"
          className="rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
        />
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="text-sm"
          />
          <label className="text-sm text-gray-500">
            grid:
            <input
              type="number"
              min={10}
              value={gridSize}
              onChange={(e) => setGridSize(Number(e.target.value) || 50)}
              className="ml-1 w-16 rounded-md border border-gray-300 px-2 py-1 text-sm dark:border-gray-700 dark:bg-gray-900"
            />
            px
          </label>
          <button
            type="submit"
            disabled={busy || !file || !nome.trim()}
            className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
          >
            {busy ? "Subindo…" : "Subir mapa"}
          </button>
        </div>
        {erro && <p className="text-sm text-red-600">{erro}</p>}
      </form>

      {mapas.length > 0 && (
        <ul className="flex flex-col gap-1">
          {mapas.map((m) => (
            <li
              key={m.id}
              className="flex flex-wrap items-center gap-2 rounded-md border border-gray-100 px-3 py-2 text-sm dark:border-gray-800"
            >
              <span className="font-medium">{m.nome}</span>
              {m.ativo ? (
                <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700 dark:bg-green-950 dark:text-green-300">
                  ativo
                </span>
              ) : (
                <button
                  onClick={() => ativar(m.id)}
                  className="text-xs text-blue-600 hover:underline"
                >
                  ativar
                </button>
              )}
              <label className="ml-auto text-xs text-gray-500">
                grid:
                <input
                  type="number"
                  min={10}
                  defaultValue={m.grid_size}
                  onBlur={(e) => {
                    const v = Number(e.target.value) || m.grid_size;
                    if (v !== m.grid_size) mudarGrid(m.id, v);
                  }}
                  className="ml-1 w-16 rounded border border-gray-300 px-1 py-0.5 text-xs dark:border-gray-700 dark:bg-gray-900"
                />
              </label>
              <button
                onClick={() => remover(m.id)}
                className="text-xs text-red-600 hover:underline"
              >
                excluir
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
