import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { parseSchema } from "@/lib/ficha/schema";
import type { FichaDados } from "@/lib/ficha/types";
import { FichaView } from "@/components/ficha/ficha-view";
import { MarkdownRender } from "@/components/ficha/markdown-render";
import { FichaForm } from "./ficha-form";
import { MarkdownFicha } from "./markdown-ficha";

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
  const temTemplate = schema.secoes.length > 0;

  const { data: personagens } = await supabase
    .from("personagens")
    .select("id, nome, dados, dono_id, avatar_url, ficha_md")
    .eq("mesa_id", mesaId)
    .order("created_at", { ascending: true });

  const minha = personagens?.find((p) => p.dono_id === user.id) ?? null;
  const outras = personagens?.filter((p) => p.dono_id !== user.id) ?? [];

  return (
    <div className="flex flex-col gap-8">
      <section>
        <h2 className="titulo-medieval mb-3 text-xl font-semibold">
          Minha ficha
        </h2>

        {!temTemplate && (
          <p className="mb-3 text-sm text-gray-500">
            O mestre ainda não definiu um template estruturado. Você pode
            preencher só o nome/foto e usar a <strong>ficha em Markdown</strong>{" "}
            abaixo.
          </p>
        )}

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

        {minha && (
          <div className="mt-4">
            <MarkdownFicha
              mesaId={mesaId}
              personagemId={minha.id}
              initial={minha.ficha_md}
            />
          </div>
        )}
      </section>

      {outras.length > 0 && (
        <section>
          <h2 className="titulo-medieval mb-3 text-xl font-semibold">
            Outros personagens
          </h2>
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
                <div className="mt-3 flex flex-col gap-3">
                  {temTemplate && (
                    <FichaView
                      schema={schema}
                      dados={(p.dados as FichaDados) ?? {}}
                    />
                  )}
                  {p.ficha_md && <MarkdownRender>{p.ficha_md}</MarkdownRender>}
                </div>
              </details>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
