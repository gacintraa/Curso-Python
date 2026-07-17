import type { FichaDados, FichaSchema, ValorCampo } from "@/lib/ficha/types";

function formatarValor(v: ValorCampo, tipo: string): string {
  if (v === null || v === undefined || v === "") return "—";
  if (tipo === "booleano") return v ? "Sim" : "Não";
  return String(v);
}

/** Renderização somente-leitura de uma ficha a partir do template. */
export function FichaView({
  schema,
  dados,
}: {
  schema: FichaSchema;
  dados: FichaDados;
}) {
  return (
    <div className="flex flex-col gap-4">
      {schema.secoes.map((secao) => (
        <div key={secao.id}>
          <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-500">
            {secao.titulo}
          </h4>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
            {secao.campos.map((campo) => (
              <div key={campo.id} className="flex justify-between gap-2">
                <dt className="text-gray-500">{campo.label}</dt>
                <dd className="font-medium">
                  {formatarValor(dados[campo.id], campo.tipo)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
