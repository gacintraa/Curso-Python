"use client";

import { useState, useTransition } from "react";
import {
  LABEL_TIPO,
  TIPOS_CAMPO,
  type Campo,
  type CampoTipo,
  type FichaSchema,
  type Secao,
} from "@/lib/ficha/types";
import { gerarId } from "@/lib/ficha/schema";
import { MODELOS } from "@/lib/ficha/modelos";
import { saveTemplateAction } from "./actions";

function move<T>(arr: T[], from: number, to: number): T[] {
  if (to < 0 || to >= arr.length) return arr;
  const copy = [...arr];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
}

export function TemplateEditor({
  mesaId,
  schema,
}: {
  mesaId: string;
  schema: FichaSchema;
}) {
  const [secoes, setSecoes] = useState<Secao[]>(schema.secoes);
  const [pending, startTransition] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);

  function update(next: Secao[]) {
    setSecoes(next);
    setMsg(null);
  }

  function updateSecao(i: number, patch: Partial<Secao>) {
    update(secoes.map((s, idx) => (idx === i ? { ...s, ...patch } : s)));
  }

  function updateCampo(si: number, ci: number, patch: Partial<Campo>) {
    update(
      secoes.map((s, idx) =>
        idx === si
          ? {
              ...s,
              campos: s.campos.map((c, j) =>
                j === ci ? { ...c, ...patch } : c,
              ),
            }
          : s,
      ),
    );
  }

  function addSecao() {
    update([...secoes, { id: gerarId("secao"), titulo: "Nova seção", campos: [] }]);
  }

  function addCampo(si: number) {
    const campo: Campo = { id: gerarId("campo"), label: "", tipo: "texto" };
    update(
      secoes.map((s, idx) =>
        idx === si ? { ...s, campos: [...s.campos, campo] } : s,
      ),
    );
  }

  function carregarModelo(modeloId: string) {
    const modelo = MODELOS.find((m) => m.id === modeloId);
    if (!modelo) return;
    if (
      secoes.length > 0 &&
      !confirm(
        `Isto substitui o template atual pelo modelo "${modelo.nome}". Continuar?`,
      )
    ) {
      return;
    }
    // Cópia profunda para não alterar o modelo compartilhado.
    update(JSON.parse(JSON.stringify(modelo.schema.secoes)));
  }

  function save() {
    startTransition(async () => {
      const res = await saveTemplateAction(mesaId, { secoes });
      setMsg(res.ok ? "Template salvo!" : (res.error ?? "Erro ao salvar."));
    });
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-dashed border-gray-300 p-3 text-sm dark:border-gray-700">
        <span className="text-gray-600 dark:text-gray-300">
          Começar de um modelo pronto:
        </span>
        <select
          defaultValue=""
          onChange={(e) => {
            carregarModelo(e.target.value);
            e.target.value = "";
          }}
          className="rounded-md border border-gray-300 px-2 py-1 dark:border-gray-700 dark:bg-gray-900"
        >
          <option value="" disabled>
            escolher…
          </option>
          {MODELOS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.nome}
            </option>
          ))}
        </select>
        <span className="text-xs text-gray-400">
          (você pode ajustar tudo depois)
        </span>
      </div>

      {secoes.map((secao, si) => (
        <section
          key={secao.id}
          className="rounded-lg border border-gray-200 p-4 dark:border-gray-800"
        >
          <div className="mb-3 flex items-center gap-2">
            <input
              value={secao.titulo}
              onChange={(e) => updateSecao(si, { titulo: e.target.value })}
              className="flex-1 rounded-md border border-gray-300 px-2 py-1.5 font-semibold dark:border-gray-700 dark:bg-gray-900"
              placeholder="Título da seção"
            />
            <button
              onClick={() => update(move(secoes, si, si - 1))}
              className="rounded px-2 py-1 text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
              title="Mover para cima"
            >
              ↑
            </button>
            <button
              onClick={() => update(move(secoes, si, si + 1))}
              className="rounded px-2 py-1 text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
              title="Mover para baixo"
            >
              ↓
            </button>
            <button
              onClick={() => update(secoes.filter((_, idx) => idx !== si))}
              className="rounded px-2 py-1 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
              title="Remover seção"
            >
              ✕
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {secao.campos.map((campo, ci) => (
              <div
                key={campo.id}
                className="flex flex-wrap items-center gap-2 rounded-md border border-gray-100 bg-gray-50 p-2 dark:border-gray-800 dark:bg-gray-900/50"
              >
                <input
                  value={campo.label}
                  onChange={(e) =>
                    updateCampo(si, ci, { label: e.target.value })
                  }
                  placeholder="Nome do campo"
                  className="min-w-40 flex-1 rounded border border-gray-300 px-2 py-1 text-sm dark:border-gray-700 dark:bg-gray-900"
                />
                <select
                  value={campo.tipo}
                  onChange={(e) =>
                    updateCampo(si, ci, {
                      tipo: e.target.value as CampoTipo,
                      // limpa opções se deixar de ser lista
                      opcoes:
                        e.target.value === "lista"
                          ? (campo.opcoes ?? [])
                          : undefined,
                    })
                  }
                  className="rounded border border-gray-300 px-2 py-1 text-sm dark:border-gray-700 dark:bg-gray-900"
                >
                  {TIPOS_CAMPO.map((t) => (
                    <option key={t} value={t}>
                      {LABEL_TIPO[t]}
                    </option>
                  ))}
                </select>

                {campo.tipo === "lista" && (
                  <input
                    value={(campo.opcoes ?? []).join(", ")}
                    onChange={(e) =>
                      updateCampo(si, ci, {
                        opcoes: e.target.value
                          .split(",")
                          .map((o) => o.trim())
                          .filter(Boolean),
                      })
                    }
                    placeholder="opções separadas por vírgula"
                    className="min-w-40 flex-1 rounded border border-gray-300 px-2 py-1 text-sm dark:border-gray-700 dark:bg-gray-900"
                  />
                )}

                <label className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-300">
                  <input
                    type="checkbox"
                    checked={campo.obrigatorio ?? false}
                    onChange={(e) =>
                      updateCampo(si, ci, { obrigatorio: e.target.checked })
                    }
                  />
                  obrigatório
                </label>

                <button
                  onClick={() =>
                    updateSecao(si, { campos: move(secao.campos, ci, ci - 1) })
                  }
                  className="rounded px-1.5 py-1 text-xs hover:bg-gray-200 dark:hover:bg-gray-800"
                  title="Mover para cima"
                >
                  ↑
                </button>
                <button
                  onClick={() =>
                    updateSecao(si, { campos: move(secao.campos, ci, ci + 1) })
                  }
                  className="rounded px-1.5 py-1 text-xs hover:bg-gray-200 dark:hover:bg-gray-800"
                  title="Mover para baixo"
                >
                  ↓
                </button>
                <button
                  onClick={() =>
                    updateSecao(si, {
                      campos: secao.campos.filter((_, j) => j !== ci),
                    })
                  }
                  className="rounded px-1.5 py-1 text-xs text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
                  title="Remover campo"
                >
                  ✕
                </button>
              </div>
            ))}

            <button
              onClick={() => addCampo(si)}
              className="self-start rounded-md border border-dashed border-gray-300 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              + Adicionar campo
            </button>
          </div>
        </section>
      ))}

      <button
        onClick={addSecao}
        className="self-start rounded-md border border-dashed border-gray-300 px-4 py-2 text-sm hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
      >
        + Adicionar seção
      </button>

      <div className="flex items-center gap-3 border-t border-gray-200 pt-4 dark:border-gray-800">
        <button
          onClick={save}
          disabled={pending}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
        >
          {pending ? "Salvando…" : "Salvar template"}
        </button>
        {msg && <span className="text-sm text-gray-600 dark:text-gray-300">{msg}</span>}
      </div>
    </div>
  );
}
