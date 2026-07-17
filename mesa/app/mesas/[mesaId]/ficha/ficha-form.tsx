"use client";

import { useMemo, useState, useTransition } from "react";
import type {
  Campo,
  FichaDados,
  FichaSchema,
  ValorCampo,
} from "@/lib/ficha/types";
import { valorInicial, validarDados } from "@/lib/ficha/schema";
import { saveFichaAction } from "./actions";

function initDados(schema: FichaSchema, existentes?: FichaDados): FichaDados {
  const out: FichaDados = {};
  for (const secao of schema.secoes) {
    for (const campo of secao.campos) {
      out[campo.id] =
        existentes && campo.id in existentes
          ? existentes[campo.id]
          : valorInicial(campo);
    }
  }
  return out;
}

export function FichaForm({
  mesaId,
  schema,
  personagem,
}: {
  mesaId: string;
  schema: FichaSchema;
  personagem: { id: string; nome: string; dados: FichaDados } | null;
}) {
  const [nome, setNome] = useState(personagem?.nome ?? "");
  const [dados, setDados] = useState<FichaDados>(() =>
    initDados(schema, personagem?.dados),
  );
  const [pending, startTransition] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);
  const [mostrarErros, setMostrarErros] = useState(false);

  const erros = useMemo(() => validarDados(schema, dados), [schema, dados]);

  function setCampo(id: string, value: ValorCampo) {
    setDados((d) => ({ ...d, [id]: value }));
    setMsg(null);
  }

  function save() {
    if (!nome.trim() || Object.keys(erros).length > 0) {
      setMostrarErros(true);
      return;
    }
    startTransition(async () => {
      const res = await saveFichaAction({
        mesaId,
        personagemId: personagem?.id ?? null,
        nome,
        dados,
      });
      setMsg(res.ok ? "Ficha salva!" : (res.error ?? "Erro ao salvar."));
    });
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <label className="mb-1 block text-sm font-medium">Nome do personagem</label>
        <input
          value={nome}
          onChange={(e) => {
            setNome(e.target.value);
            setMsg(null);
          }}
          placeholder="Ex.: Aragorn"
          className="w-full max-w-sm rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
        />
        {mostrarErros && !nome.trim() && (
          <p className="mt-1 text-sm text-red-600">Dê um nome ao personagem.</p>
        )}
      </div>

      {schema.secoes.map((secao) => (
        <section
          key={secao.id}
          className="rounded-lg border border-gray-200 p-4 dark:border-gray-800"
        >
          <h3 className="mb-3 font-semibold">{secao.titulo}</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {secao.campos.map((campo) => (
              <CampoInput
                key={campo.id}
                campo={campo}
                valor={dados[campo.id]}
                erro={mostrarErros ? erros[campo.id] : undefined}
                onChange={(v) => setCampo(campo.id, v)}
              />
            ))}
          </div>
        </section>
      ))}

      <div className="flex items-center gap-3 border-t border-gray-200 pt-4 dark:border-gray-800">
        <button
          onClick={save}
          disabled={pending}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
        >
          {pending ? "Salvando…" : personagem ? "Salvar ficha" : "Criar ficha"}
        </button>
        {msg && (
          <span className="text-sm text-gray-600 dark:text-gray-300">{msg}</span>
        )}
      </div>
    </div>
  );
}

function CampoInput({
  campo,
  valor,
  erro,
  onChange,
}: {
  campo: Campo;
  valor: ValorCampo;
  erro?: string;
  onChange: (v: ValorCampo) => void;
}) {
  const label = (
    <label className="mb-1 block text-sm font-medium">
      {campo.label || <span className="text-gray-400">(sem nome)</span>}
      {campo.obrigatorio && <span className="text-red-500"> *</span>}
    </label>
  );

  const inputClass =
    "w-full rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900";

  if (campo.tipo === "booleano") {
    return (
      <div>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={valor === true}
            onChange={(e) => onChange(e.target.checked)}
          />
          {campo.label || "(sem nome)"}
        </label>
      </div>
    );
  }

  return (
    <div>
      {label}
      {campo.tipo === "texto_longo" ? (
        <textarea
          rows={3}
          value={typeof valor === "string" ? valor : ""}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        />
      ) : campo.tipo === "lista" ? (
        <select
          value={typeof valor === "string" ? valor : ""}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        >
          <option value="">—</option>
          {(campo.opcoes ?? []).map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : campo.tipo === "numero" ? (
        <input
          type="number"
          value={typeof valor === "number" ? valor : ""}
          onChange={(e) => {
            const raw = e.target.value;
            if (raw === "") return onChange(null);
            const n = Number(raw);
            onChange(Number.isNaN(n) ? null : n);
          }}
          className={inputClass}
        />
      ) : (
        <input
          type="text"
          value={typeof valor === "string" ? valor : ""}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        />
      )}
      {erro && <p className="mt-1 text-sm text-red-600">{erro}</p>}
    </div>
  );
}
