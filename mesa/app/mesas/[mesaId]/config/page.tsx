import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { parseSchema } from "@/lib/ficha/schema";
import { TemplateEditor } from "./template-editor";
import { DadosConfig } from "./dados-config";

export default async function ConfigPage({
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
    .select("id, gm_id, dados_rapidos")
    .eq("id", mesaId)
    .single();
  if (!mesa) notFound();

  // Config é só do GM.
  if (mesa.gm_id !== user.id) {
    return (
      <p className="text-sm text-gray-500">
        Apenas o mestre pode configurar o template da ficha.
      </p>
    );
  }

  const { data: template } = await supabase
    .from("ficha_templates")
    .select("schema")
    .eq("mesa_id", mesaId)
    .maybeSingle();

  const schema = parseSchema(template?.schema);

  return (
    <div className="flex flex-col gap-6">
      <DadosConfig mesaId={mesaId} initial={mesa.dados_rapidos} />

      <div>
        <h2 className="titulo-medieval text-lg font-semibold">
          Template da ficha
        </h2>
        <p className="text-sm text-gray-500">
          Defina as seções e campos que toda ficha desta mesa terá. Os jogadores
          preenchem esses campos na aba Ficha.
        </p>
      </div>
      <TemplateEditor mesaId={mesaId} schema={schema} />
    </div>
  );
}
