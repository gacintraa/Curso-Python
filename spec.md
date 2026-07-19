# Mesa — Especificação Técnica

> App de RPG de mesa híbrido (assíncrono + síncrono) para uso privado de um grupo pequeno de amigos.
> Este documento é a fonte da verdade sobre **o que** vamos construir e **como** os dados são modelados. É atualizado conforme o projeto evolui.

---

## 1. Visão geral

Um web app onde um grupo joga RPG na **mesma mesa/campanha** de duas formas:

- **Assíncrono (durante a semana):** cada jogador entra quando pode, lê o histórico e posta ações/falas do personagem num fórum/log narrativo persistente (estilo *play-by-post*). Precisa de persistência + marcação visual de novidades.
- **Síncrono (fins de semana):** todos conectados ao mesmo tempo, com atualização em **tempo real** (mapa tático em grid com tokens, dados e chat ao vivo).

**Princípios:** simplicidade acima de tudo, uso privado (não multi-tenant comercial), sem over-engineering. Não criar abstrações/flexibilidade que não foram pedidas.

---

## 2. Papéis

| Papel | Pode |
|-------|------|
| **Mestre (GM)** | Cria a mesa/mundo; define o **template da ficha** (quais campos existem); cria NPCs, cenários, mapas; move qualquer token; modera o fórum; gera o código de convite. |
| **Jogador** | Tem sua própria ficha dentro da mesa; posta no fórum (in-character e out-of-character); rola dados; move apenas o próprio token. |

Papel é **por mesa** (a mesma pessoa poderia ser GM de uma mesa e jogador de outra), mas o uso esperado é uma mesa principal.

---

## 3. Requisito-chave: ficha CUSTOMIZÁVEL

O sistema de regras **não está decidido** (pode ser D&D 5e, Tormenta, PbtA, Vampiro ou homebrew). Portanto a ficha **não é fixa**: o mestre define os campos.

### Modelagem escolhida: JSONB + template JSON

- Colunas **normais** para o que é comum a todo personagem: `id`, `mesa_id`, `dono_id`, `nome`, `avatar_url`.
- Uma coluna **JSONB `dados`** para os campos específicos do sistema (variáveis).
- O **template da ficha** é um JSON associado à mesa (lista de seções e campos). A ficha do jogador é **renderizada e validada** a partir desse template. É, na prática, um "JSON schema dinâmico" configurável pelo mestre.

Escolhemos **JSONB em vez de EAV** (Entity-Attribute-Value) porque JSONB tem melhor desempenho e queries muito mais simples para atributos dinâmicos.

#### Formato do template da ficha (`ficha_templates.schema`)

```json
{
  "secoes": [
    {
      "id": "atributos",
      "titulo": "Atributos",
      "campos": [
        { "id": "forca",     "label": "Força",       "tipo": "numero",   "padrao": 10 },
        { "id": "destreza",  "label": "Destreza",    "tipo": "numero",   "padrao": 10 }
      ]
    },
    {
      "id": "geral",
      "titulo": "Geral",
      "campos": [
        { "id": "classe",    "label": "Classe",      "tipo": "texto" },
        { "id": "nivel",     "label": "Nível",       "tipo": "numero",   "padrao": 1 },
        { "id": "vivo",      "label": "Está vivo?",  "tipo": "booleano", "padrao": true },
        { "id": "tendencia", "label": "Tendência",   "tipo": "lista",    "opcoes": ["Leal", "Neutro", "Caótico"] },
        { "id": "notas",     "label": "Anotações",   "tipo": "texto_longo" }
      ]
    }
  ]
}
```

**Tipos de campo suportados:** `numero`, `texto`, `texto_longo`, `booleano`, `lista` (com `opcoes`).
Campos opcionais por campo: `padrao` (valor inicial), `obrigatorio` (bool), `opcoes` (só para `lista`).

#### Formato dos dados do personagem (`personagens.dados`)

Objeto plano com chave = `id` do campo, valor = valor preenchido:

```json
{ "forca": 16, "destreza": 12, "classe": "Guerreiro", "nivel": 3, "vivo": true, "tendencia": "Leal", "notas": "..." }
```

A validação (tipos, campos obrigatórios) é feita na aplicação a partir do template. Se o mestre alterar o template depois, os dados existentes são preservados; campos removidos ficam órfãos (ignorados na renderização) e campos novos aparecem vazios/com o padrão.

---

## 4. Funcionalidades (entregues em fases)

1. **Ficha de personagem** por jogador, campos definidos pelo template do mestre.
2. **Rolagem de dados** com notação padrão (`3d20`, `2d6+4`, `4d6dl1`, exploding/reroll). Usa **biblioteca pronta** de parser (`@dice-roller/rpg-dice-roller`) — não escrevemos parser do zero. Rolagens ficam registradas; no modo síncrono aparecem em tempo real.
3. **Fórum/narrativa assíncrona:** threads por cena/tópico; posts *in-character* (como o personagem) e *out-of-character*; histórico persistente; marcação de posts novos desde a última visita.
4. **Mapa e combate tático em grid (síncrono):** mestre sobe imagem de mapa, define grid; mestre e jogadores arrastam tokens; posições sincronizam em tempo real. Usa **Konva.js + React-Konva**.

---

## 5. Stack tecnológica

- **Frontend/App:** Next.js (App Router) + React + TypeScript + Tailwind CSS.
- **Backend (tudo via Supabase):**
  - **Postgres** — dados.
  - **Auth** — login (magic link).
  - **Storage** — imagens de mapas/tokens/avatares.
  - **Realtime (WebSockets)** — Broadcast/Presence/Postgres Changes para o modo síncrono.
- **Tempo real:** **sempre Supabase Realtime** (serviço gerenciado). Não usar socket próprio na Vercel — o suporte a WebSocket da Vercel (beta) não oferece broadcast/presença nativos e prende a conexão à Function.
- **Dados dinâmicos:** JSONB (ficha) + template JSON (schema dinâmico).
- **Tabuleiro:** Konva.js + React-Konva (canvas 2D com drag-and-drop).
- **Hospedagem:** Next.js na **Vercel (Hobby/free)** + **Supabase (free tier)**.
- **Variáveis de ambiente:** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Segredos nunca commitados — usar `.env.local`, documentar no README.

---

## 6. Arquitetura assíncrono + síncrono

- **Assíncrono:** CRUD normal persistido no Postgres (fórum, fichas, histórico de rolagens).
- **Síncrono:** os **mesmos dados**, com **assinaturas Realtime do Supabase** refletindo mudanças instantaneamente entre os conectados (posições de tokens, chat ao vivo, rolagens ao vivo, presença de quem está online). Replicação habilitada nas tabelas assinadas.

O modo síncrono **não é uma feature separada** — é a mesma base de dados vista em tempo real. Isso mantém tudo consistente e simples.

---

## 7. Autenticação (simples)

- **Magic link** via Supabase Auth (sem senha).
- **Sem cadastro público aberto.** Acesso à mesa por **código de convite** gerado pelo mestre:
  - Mestre cria a mesa → recebe um `invite_code`.
  - Amigo faz login por magic link (qualquer e-mail) e usa o código para entrar como jogador na mesa.
  - Sem OAuth social, sem 2FA, sem recuperação elaborada.

> **Assunção adotada** (você pulou as perguntas de esclarecimento): magic link + código de convite. Se preferir *allowlist de e-mails* ou *e-mail+senha*, avise na aprovação.

---

## 8. Segurança — Row Level Security (RLS)

RLS **simples**, baseado em pertencimento à mesa:

- Só **membros da mesa** leem/escrevem dados daquela mesa.
- **Jogador** só edita a **própria ficha** e move o **próprio token**.
- **Mestre** tem permissões ampliadas **na sua mesa** (edita template, todos os mapas/tokens, modera fórum).

Funções auxiliares no Postgres:
- `is_member(mesa_id)` → o usuário atual pertence à mesa?
- `is_gm(mesa_id)` → o usuário atual é o GM da mesa?

---

## 9. Schema do banco (proposta)

Tipos enum: `papel_mesa` = `('gm','jogador')`; `tipo_post` = `('ic','ooc')`.

### `profiles` — perfil do usuário (espelha `auth.users`)
| coluna | tipo | notas |
|--------|------|-------|
| `id` | uuid PK | = `auth.users.id` |
| `display_name` | text | nome exibido |
| `avatar_url` | text null | |
| `created_at` | timestamptz | default now() |

### `mesas` — a mesa/campanha
| coluna | tipo | notas |
|--------|------|-------|
| `id` | uuid PK | |
| `nome` | text | |
| `descricao` | text null | |
| `gm_id` | uuid FK → profiles | o mestre |
| `invite_code` | text unique | código de convite |
| `created_at` | timestamptz | |

### `mesa_membros` — quem participa e com qual papel
| coluna | tipo | notas |
|--------|------|-------|
| `id` | uuid PK | |
| `mesa_id` | uuid FK → mesas | |
| `user_id` | uuid FK → profiles | |
| `papel` | papel_mesa | `gm` / `jogador` |
| `joined_at` | timestamptz | |
| — | unique(`mesa_id`,`user_id`) | um papel por pessoa por mesa |

### `ficha_templates` — template da ficha definido pelo GM (schema dinâmico)
| coluna | tipo | notas |
|--------|------|-------|
| `id` | uuid PK | |
| `mesa_id` | uuid FK → mesas, unique | 1 template por mesa |
| `schema` | jsonb | seções + campos (ver §3) |
| `updated_at` | timestamptz | |

### `personagens` — ficha do jogador
| coluna | tipo | notas |
|--------|------|-------|
| `id` | uuid PK | |
| `mesa_id` | uuid FK → mesas | |
| `dono_id` | uuid FK → profiles | dono da ficha |
| `nome` | text | comum a todo personagem |
| `avatar_url` | text null | |
| `dados` | jsonb | campos do template (ver §3) |
| `created_at` / `updated_at` | timestamptz | |

### `forum_threads` — cenas/tópicos do fórum
| coluna | tipo | notas |
|--------|------|-------|
| `id` | uuid PK | |
| `mesa_id` | uuid FK → mesas | |
| `titulo` | text | |
| `criado_por` | uuid FK → profiles | |
| `created_at` / `updated_at` | timestamptz | `updated_at` = último post (ordenação) |

### `forum_posts` — posts dentro de uma thread
| coluna | tipo | notas |
|--------|------|-------|
| `id` | uuid PK | |
| `thread_id` | uuid FK → forum_threads | |
| `autor_id` | uuid FK → profiles | |
| `personagem_id` | uuid FK → personagens null | preenchido em posts *in-character* |
| `tipo` | tipo_post | `ic` / `ooc` |
| `conteudo` | text | |
| `created_at` / `edited_at` | timestamptz | |

### `forum_leituras` — controle de "posts novos" por usuário
| coluna | tipo | notas |
|--------|------|-------|
| `user_id` | uuid FK → profiles | |
| `thread_id` | uuid FK → forum_threads | |
| `last_read_at` | timestamptz | última visita à thread |
| — | PK(`user_id`,`thread_id`) | |

### `rolagens` — histórico de rolagens de dados
| coluna | tipo | notas |
|--------|------|-------|
| `id` | uuid PK | |
| `mesa_id` | uuid FK → mesas | |
| `autor_id` | uuid FK → profiles | |
| `personagem_id` | uuid FK → personagens null | opcional |
| `notacao` | text | ex.: `2d6+4` |
| `resultado` | jsonb | detalhe (dados individuais, descartes) |
| `total` | int | resultado final |
| `contexto` | text null | ex.: "ataque com espada" |
| `created_at` | timestamptz | |

### `chat_mensagens` — chat ao vivo (usado a partir da Fase 2)
| coluna | tipo | notas |
|--------|------|-------|
| `id` | uuid PK | |
| `mesa_id` | uuid FK → mesas | |
| `autor_id` | uuid FK → profiles | |
| `conteudo` | text | |
| `created_at` | timestamptz | |

### `mapas` — mapas táticos (Fase 3)
| coluna | tipo | notas |
|--------|------|-------|
| `id` | uuid PK | |
| `mesa_id` | uuid FK → mesas | |
| `nome` | text | |
| `imagem_url` | text | Storage |
| `grid_size` | int | tamanho da célula (px) |
| `largura` / `altura` | int | dimensões em px |
| `ativo` | bool | mapa em uso na sessão |
| `created_at` | timestamptz | |

### `tokens` — peças no mapa (Fase 3)
| coluna | tipo | notas |
|--------|------|-------|
| `id` | uuid PK | |
| `mapa_id` | uuid FK → mapas | |
| `personagem_id` | uuid FK → personagens null | token de um personagem |
| `dono_id` | uuid FK → profiles | quem pode mover (jogador move o seu; GM move tudo) |
| `label` | text | rótulo (ex.: "Goblin 1") |
| `cor` | text | cor do token |
| `imagem_url` | text null | opcional |
| `x` / `y` | int | posição na grid |
| `updated_at` | timestamptz | |

**Replicação em tempo real (Realtime)** habilitada a partir das fases correspondentes em: `chat_mensagens`, `rolagens`, `forum_posts`, `tokens` (e presença via canal).

---

## 10. Estrutura de pastas (proposta)

App scaffolded em **`/mesa`** (isolado do restante do repositório).

```
/mesa
├── app/                      # Next.js App Router
│   ├── (auth)/login/         # tela de login (magic link)
│   ├── mesas/                # lista/criação de mesas
│   │   └── [mesaId]/         # área da mesa
│   │       ├── ficha/        # ficha do personagem
│   │       ├── forum/        # threads e posts
│   │       ├── dados/        # rolador de dados + histórico
│   │       ├── mapa/         # tabuleiro (Fase 3)
│   │       └── config/       # config da mesa + editor de template (GM)
│   ├── layout.tsx
│   └── page.tsx
├── components/               # componentes de UI reutilizáveis
│   ├── ficha/                # renderizador de ficha a partir do template
│   ├── forum/
│   └── dados/
├── lib/
│   ├── supabase/             # clients (browser + server) e helpers de auth
│   ├── ficha/                # tipos do template + validação
│   └── dados/                # wrapper do parser de dados (rpg-dice-roller)
├── supabase/
│   ├── migrations/           # SQL versionado (tabelas, RLS, enums, triggers)
│   └── seed.sql              # dados de exemplo (opcional)
├── types/                    # tipos TypeScript (inclui tipos gerados do banco)
├── .env.local.example        # nomes das variáveis (sem valores)
├── README.md                 # setup passo a passo
└── package.json
```

---

## 11. Fases de desenvolvimento

- **Fase 0 — Planejamento**: `spec.md`, `todo.md`, `CLAUDE.md`, schema, estrutura de pastas. **Concluída.**
- **Fase 1 — MVP assíncrono (sem tempo real):** setup Next.js + Supabase; auth por convite; criar mesa; GM define template; jogador cria/edita ficha; fórum/threads persistente; rolador que grava resultados. **Código implementado**; validação num Supabase real em `VALIDACOES.md`.
- **Fase 2 — Tempo real:** Supabase Realtime nas rolagens, no fórum e no chat ao vivo + indicador de presença. **Código implementado**; validação em `VALIDACOES.md`.
- **Fase 3 — Mapa/combate tático:** upload de mapa (Storage), grid configurável, tokens arrastáveis (Konva) sincronizados; controle de quem move cada token. **Código implementado** (fatias 3.0–3.3); validação num Supabase real em `VALIDACOES.md`.
- **Fase 4 (opcional) — Polimento:** notificações de novos posts, iniciativa/turnos, tema visual, deploy na Vercel com README. **Código implementado** (fatias 4.1–4.4); validação num Supabase real em `VALIDACOES.md`.
- **Fase 5 (melhorias) — UX/visual e fichas:** tema medieval (CSS/SVG), aba **Sessão** unificada (mapa + iniciativa + chat + rolagens + jogadores ao vivo), fichas prontas (D&D 5e, Call of Cthulhu, Tormenta20) + ficha livre em **Markdown**, e **fotos de personagem** (Storage). **Código implementado** (fatias 5.1–5.5); validação em `VALIDACOES.md`.
- **Fase 6 (reorganização) — navegação simples + inventário/inimigos:** abas **Fórum** e **Dados** removidas (comunicação = Chat; rolagem = Sessão); mestre configura os **dados disponíveis** no Config (jogador rola só o liberado; GM rola livre); Sessão com **mapa em meia tela** e Chat/dados/rolagens à direita; novas abas **Inventário** (itens por personagem; jogador edita o seu, GM edita todos) e **Inimigos** (fichas com atributos livres, só o GM vê, com "→ iniciativa"). Tabelas novas: `inventario_itens`, `inimigos`; coluna `mesas.dados_rapidos`. **Código implementado** (fatias 6.0–6.4); validação em `VALIDACOES.md`.

---

## 12. Não-objetivos (fora de escopo)

- Multi-tenant comercial / mesas de terceiros.
- OAuth social, 2FA, recuperação de senha elaborada, cadastro público.
- App mobile nativo.
- Motor de regras automatizado de um sistema específico (a ficha é genérica por design).
- Socket próprio na Vercel para tempo real.
