/**
 * Tipos do banco (schema `public`), no formato que o cliente Supabase espera.
 * Escritos à mão a partir de supabase/migrations/. Quando o projeto tiver a
 * Supabase CLI, dá para regenerar com:
 *   supabase gen types typescript --local > types/database.ts
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type PapelMesa = "gm" | "jogador";
export type TipoPost = "ic" | "ooc";

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string;
          avatar_url: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          display_name: string;
          avatar_url?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          display_name?: string;
          avatar_url?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      mesas: {
        Row: {
          id: string;
          nome: string;
          descricao: string | null;
          gm_id: string;
          invite_code: string;
          dados_rapidos: string[];
          created_at: string;
        };
        Insert: {
          id?: string;
          nome: string;
          descricao?: string | null;
          gm_id: string;
          invite_code?: string;
          dados_rapidos?: string[];
          created_at?: string;
        };
        Update: {
          id?: string;
          nome?: string;
          descricao?: string | null;
          gm_id?: string;
          invite_code?: string;
          dados_rapidos?: string[];
          created_at?: string;
        };
        Relationships: [];
      };
      mesa_membros: {
        Row: {
          id: string;
          mesa_id: string;
          user_id: string;
          papel: PapelMesa;
          joined_at: string;
        };
        Insert: {
          id?: string;
          mesa_id: string;
          user_id: string;
          papel?: PapelMesa;
          joined_at?: string;
        };
        Update: {
          id?: string;
          mesa_id?: string;
          user_id?: string;
          papel?: PapelMesa;
          joined_at?: string;
        };
        Relationships: [];
      };
      ficha_templates: {
        Row: {
          id: string;
          mesa_id: string;
          schema: Json;
          updated_at: string;
        };
        Insert: {
          id?: string;
          mesa_id: string;
          schema?: Json;
          updated_at?: string;
        };
        Update: {
          id?: string;
          mesa_id?: string;
          schema?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
      personagens: {
        Row: {
          id: string;
          mesa_id: string;
          dono_id: string;
          nome: string;
          avatar_url: string | null;
          dados: Json;
          ficha_md: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          mesa_id: string;
          dono_id: string;
          nome: string;
          avatar_url?: string | null;
          dados?: Json;
          ficha_md?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          mesa_id?: string;
          dono_id?: string;
          nome?: string;
          avatar_url?: string | null;
          dados?: Json;
          ficha_md?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      forum_threads: {
        Row: {
          id: string;
          mesa_id: string;
          titulo: string;
          criado_por: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          mesa_id: string;
          titulo: string;
          criado_por: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          mesa_id?: string;
          titulo?: string;
          criado_por?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      forum_posts: {
        Row: {
          id: string;
          thread_id: string;
          autor_id: string;
          personagem_id: string | null;
          tipo: TipoPost;
          conteudo: string;
          created_at: string;
          edited_at: string | null;
        };
        Insert: {
          id?: string;
          thread_id: string;
          autor_id: string;
          personagem_id?: string | null;
          tipo?: TipoPost;
          conteudo: string;
          created_at?: string;
          edited_at?: string | null;
        };
        Update: {
          id?: string;
          thread_id?: string;
          autor_id?: string;
          personagem_id?: string | null;
          tipo?: TipoPost;
          conteudo?: string;
          created_at?: string;
          edited_at?: string | null;
        };
        Relationships: [];
      };
      forum_leituras: {
        Row: {
          user_id: string;
          thread_id: string;
          last_read_at: string;
        };
        Insert: {
          user_id: string;
          thread_id: string;
          last_read_at?: string;
        };
        Update: {
          user_id?: string;
          thread_id?: string;
          last_read_at?: string;
        };
        Relationships: [];
      };
      rolagens: {
        Row: {
          id: string;
          mesa_id: string;
          autor_id: string;
          personagem_id: string | null;
          notacao: string;
          resultado: Json;
          total: number;
          contexto: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          mesa_id: string;
          autor_id: string;
          personagem_id?: string | null;
          notacao: string;
          resultado: Json;
          total: number;
          contexto?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          mesa_id?: string;
          autor_id?: string;
          personagem_id?: string | null;
          notacao?: string;
          resultado?: Json;
          total?: number;
          contexto?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      chat_mensagens: {
        Row: {
          id: string;
          mesa_id: string;
          autor_id: string;
          conteudo: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          mesa_id: string;
          autor_id: string;
          conteudo: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          mesa_id?: string;
          autor_id?: string;
          conteudo?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      mapas: {
        Row: {
          id: string;
          mesa_id: string;
          nome: string;
          imagem_url: string;
          grid_size: number;
          largura: number;
          altura: number;
          ativo: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          mesa_id: string;
          nome: string;
          imagem_url: string;
          grid_size?: number;
          largura?: number;
          altura?: number;
          ativo?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          mesa_id?: string;
          nome?: string;
          imagem_url?: string;
          grid_size?: number;
          largura?: number;
          altura?: number;
          ativo?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      inventario_itens: {
        Row: {
          id: string;
          mesa_id: string;
          personagem_id: string;
          nome: string;
          quantidade: number;
          descricao: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          mesa_id: string;
          personagem_id: string;
          nome: string;
          quantidade?: number;
          descricao?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          mesa_id?: string;
          personagem_id?: string;
          nome?: string;
          quantidade?: number;
          descricao?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      inimigos: {
        Row: {
          id: string;
          mesa_id: string;
          nome: string;
          descricao: string | null;
          atributos: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          mesa_id: string;
          nome: string;
          descricao?: string | null;
          atributos?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          mesa_id?: string;
          nome?: string;
          descricao?: string | null;
          atributos?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      combate_iniciativa: {
        Row: {
          id: string;
          mesa_id: string;
          nome: string;
          iniciativa: number;
          atual: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          mesa_id: string;
          nome: string;
          iniciativa?: number;
          atual?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          mesa_id?: string;
          nome?: string;
          iniciativa?: number;
          atual?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      tokens: {
        Row: {
          id: string;
          mapa_id: string;
          personagem_id: string | null;
          dono_id: string | null;
          label: string;
          cor: string;
          imagem_url: string | null;
          x: number;
          y: number;
          updated_at: string;
        };
        Insert: {
          id?: string;
          mapa_id: string;
          personagem_id?: string | null;
          dono_id?: string | null;
          label?: string;
          cor?: string;
          imagem_url?: string | null;
          x?: number;
          y?: number;
          updated_at?: string;
        };
        Update: {
          id?: string;
          mapa_id?: string;
          personagem_id?: string | null;
          dono_id?: string | null;
          label?: string;
          cor?: string;
          imagem_url?: string | null;
          x?: number;
          y?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      join_mesa: {
        Args: { p_invite_code: string };
        Returns: string;
      };
      is_member: {
        Args: { p_mesa_id: string };
        Returns: boolean;
      };
      is_gm: {
        Args: { p_mesa_id: string };
        Returns: boolean;
      };
    };
    Enums: {
      papel_mesa: PapelMesa;
      tipo_post: TipoPost;
    };
    CompositeTypes: Record<string, never>;
  };
};
