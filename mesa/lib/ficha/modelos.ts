import type { FichaSchema } from "./types";

/**
 * Modelos de ficha prontos para sistemas populares. O mestre pode carregar um
 * destes no editor de template (aba Config) em vez de criar do zero, e depois
 * ajustar como quiser. Os ids dos campos são estáveis (sem sufixo aleatório)
 * para os dados preenchidos continuarem válidos.
 */
export type Modelo = { id: string; nome: string; schema: FichaSchema };

const dnd5e: FichaSchema = {
  secoes: [
    {
      id: "identidade",
      titulo: "Identidade",
      campos: [
        { id: "classe", label: "Classe", tipo: "texto" },
        { id: "nivel", label: "Nível", tipo: "numero", padrao: 1 },
        { id: "raca", label: "Raça", tipo: "texto" },
        { id: "antecedente", label: "Antecedente", tipo: "texto" },
        {
          id: "tendencia",
          label: "Tendência",
          tipo: "lista",
          opcoes: [
            "Leal e Bom",
            "Neutro e Bom",
            "Caótico e Bom",
            "Leal e Neutro",
            "Neutro",
            "Caótico e Neutro",
            "Leal e Mau",
            "Neutro e Mau",
            "Caótico e Mau",
          ],
        },
      ],
    },
    {
      id: "atributos",
      titulo: "Atributos",
      campos: [
        { id: "forca", label: "Força", tipo: "numero", padrao: 10 },
        { id: "destreza", label: "Destreza", tipo: "numero", padrao: 10 },
        { id: "constituicao", label: "Constituição", tipo: "numero", padrao: 10 },
        { id: "inteligencia", label: "Inteligência", tipo: "numero", padrao: 10 },
        { id: "sabedoria", label: "Sabedoria", tipo: "numero", padrao: 10 },
        { id: "carisma", label: "Carisma", tipo: "numero", padrao: 10 },
      ],
    },
    {
      id: "combate",
      titulo: "Combate",
      campos: [
        { id: "ca", label: "Classe de Armadura", tipo: "numero", padrao: 10 },
        { id: "iniciativa", label: "Iniciativa", tipo: "numero" },
        { id: "deslocamento", label: "Deslocamento", tipo: "numero", padrao: 9 },
        { id: "pv_max", label: "PV máximo", tipo: "numero" },
        { id: "pv_atual", label: "PV atual", tipo: "numero" },
        { id: "bonus_prof", label: "Bônus de proficiência", tipo: "numero", padrao: 2 },
      ],
    },
    {
      id: "extras",
      titulo: "Perícias e itens",
      campos: [
        { id: "pericias", label: "Perícias", tipo: "texto_longo" },
        { id: "idiomas", label: "Idiomas", tipo: "texto" },
        { id: "equipamento", label: "Equipamento", tipo: "texto_longo" },
        { id: "tracos", label: "Traços e habilidades", tipo: "texto_longo" },
      ],
    },
  ],
};

const coc7e: FichaSchema = {
  secoes: [
    {
      id: "investigador",
      titulo: "Investigador",
      campos: [
        { id: "ocupacao", label: "Ocupação", tipo: "texto" },
        { id: "idade", label: "Idade", tipo: "numero" },
        { id: "residencia", label: "Residência", tipo: "texto" },
        { id: "local_nasc", label: "Local de nascimento", tipo: "texto" },
      ],
    },
    {
      id: "caracteristicas",
      titulo: "Características (%)",
      campos: [
        { id: "for", label: "FOR", tipo: "numero" },
        { id: "con", label: "CON", tipo: "numero" },
        { id: "tam", label: "TAM", tipo: "numero" },
        { id: "des", label: "DES", tipo: "numero" },
        { id: "apa", label: "APA", tipo: "numero" },
        { id: "edu", label: "EDU", tipo: "numero" },
        { id: "int", label: "INT", tipo: "numero" },
        { id: "pod", label: "POD", tipo: "numero" },
      ],
    },
    {
      id: "derivados",
      titulo: "Atributos derivados",
      campos: [
        { id: "pv", label: "Pontos de Vida", tipo: "numero" },
        { id: "sanidade", label: "Sanidade", tipo: "numero" },
        { id: "magia", label: "Pontos de Magia", tipo: "numero" },
        { id: "sorte", label: "Sorte", tipo: "numero" },
      ],
    },
    {
      id: "pericias",
      titulo: "Perícias e história",
      campos: [
        { id: "pericias", label: "Perícias (%)", tipo: "texto_longo" },
        { id: "armas", label: "Armas", tipo: "texto" },
        { id: "historia", label: "História pessoal", tipo: "texto_longo" },
      ],
    },
  ],
};

const tormenta20: FichaSchema = {
  secoes: [
    {
      id: "identidade",
      titulo: "Identidade",
      campos: [
        { id: "raca", label: "Raça", tipo: "texto" },
        { id: "classe", label: "Classe", tipo: "texto" },
        { id: "origem", label: "Origem", tipo: "texto" },
        { id: "nivel", label: "Nível", tipo: "numero", padrao: 1 },
        { id: "divindade", label: "Divindade", tipo: "texto" },
      ],
    },
    {
      id: "atributos",
      titulo: "Atributos",
      campos: [
        { id: "forca", label: "Força", tipo: "numero", padrao: 0 },
        { id: "destreza", label: "Destreza", tipo: "numero", padrao: 0 },
        { id: "constituicao", label: "Constituição", tipo: "numero", padrao: 0 },
        { id: "inteligencia", label: "Inteligência", tipo: "numero", padrao: 0 },
        { id: "sabedoria", label: "Sabedoria", tipo: "numero", padrao: 0 },
        { id: "carisma", label: "Carisma", tipo: "numero", padrao: 0 },
      ],
    },
    {
      id: "combate",
      titulo: "Combate",
      campos: [
        { id: "defesa", label: "Defesa", tipo: "numero", padrao: 10 },
        { id: "pv", label: "Pontos de Vida", tipo: "numero" },
        { id: "pm", label: "Pontos de Mana", tipo: "numero" },
        { id: "deslocamento", label: "Deslocamento", tipo: "numero", padrao: 9 },
      ],
    },
    {
      id: "extras",
      titulo: "Perícias e poderes",
      campos: [
        { id: "pericias", label: "Perícias treinadas", tipo: "texto_longo" },
        { id: "poderes", label: "Poderes", tipo: "texto_longo" },
        { id: "equipamento", label: "Equipamento", tipo: "texto_longo" },
      ],
    },
  ],
};

export const MODELOS: Modelo[] = [
  { id: "dnd5e", nome: "D&D 5e", schema: dnd5e },
  { id: "coc7e", nome: "Call of Cthulhu 7e", schema: coc7e },
  { id: "tormenta20", nome: "Tormenta20", schema: tormenta20 },
];
