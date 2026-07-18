import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { parseSchema } from "@/lib/ficha/schema";
import type { FichaDados } from "@/lib/ficha/types";
import { FichaView } from "@/components/ficha/ficha-view";
import { FichaForm } from "./ficha-form";

export default async function FichaPage({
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

  const { data: template } = await supabase
    .from("ficha_templates")
    .select("schema")
    .eq("mesa_id", mesaId)
    .maybeSingle();
  const schema = parseSchema(template?.schema);

  const { data: personagens } = await supabase
    .from("personagens")
    .select("id, nome, dados, dono_id, avatar_url")
    .eq("mesa_id", mesaId)
    .order("created_at", { ascending: true });

  const minha = personagens?.find((p) => p.dono_id === user.id) ?? null;
  const outras = personagens?.filter((p) => p.dono_id !== user.id) ?? [];

  if (schema.secoes.length === 0) {
    return (
      <p className="text-sm text-gray-500">
        O mestre ainda não definiu o template da ficha desta mesa. Assim que ele
        configurar (aba Config), os campos aparecerão aqui.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <section>
        <h2 className="mb-3 text-lg font-semibold">Minha ficha</h2>
        <FichaForm
          mesaId={mesaId}
          schema={schema}
          personagem={
            minha
              ? {
                  id: minha.id,
                  nome: minha.nome,
                  dados: (minha.dados as FichaDados) ?? {},
                  avatarUrl: minha.avatar_url,
                }
              : null
          }
        />
      </section>

      {outras.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-semibold">Outros personagens</h2>
          <div className="flex flex-col gap-4">
            {outras.map((p) => (
              <details
                key={p.id}
                className="rounded-lg border border-gray-200 p-4 dark:border-gray-800"
              >
                <summary className="flex cursor-pointer items-center gap-2 font-medium">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.avatar_url || "/window.svg"}
                    alt=""
                    className="h-8 w-8 rounded object-cover"
                  />
                  {p.nome}
                </summary>
                <div className="mt-3">
                  <FichaView
                    schema={schema}
                    dados={(p.dados as FichaDados) ?? {}}
                  />
                </div>
              </details>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
