/* =========================================================================
   conteudo.js — SoHo Smart
   Dados de texto/conteúdo editorial da página. Separado do config.js
   (que é só configuração técnica: endpoints, flags, IDs).
   ========================================================================= */

export const conteudo = {
  /* -----------------------------------------------------------------
     Ficha Técnica — ordem é a ordem de exibição.
     - rotulo:       texto do dt (caixa alta no CSS). Encurtado conforme
                     aprovação em PENDENCIAS.md.
     - valor:        número ou texto de destaque. STRING VAZIA = item
                     ainda pendente; ele some da grade e a numeração
                     dos outros se ajusta sozinha.
     - complemento:  unidade/descrição que entra ao lado do valor na
                     mesma linha (ex.: "m²", "unidades", "torre").
     - nota:         linha menor opcional abaixo do valor (ex.: ressalva
                     dos elevadores comerciais).
     - semNumero:    true oculta a numeração "01 · " no dt. Usado em
                     Tipologia (não é um dado quantitativo).
     - largoFull:    true força a célula a ocupar as 2 colunas. Usado
                     para Tipologia por questão de hierarquia visual.
     Regra extra do layout: se o nº de itens visíveis for ímpar, o
     ÚLTIMO item ocupa as 2 colunas automaticamente (o módulo cuida).
     ----------------------------------------------------------------- */
  FICHA_TECNICA: [
    { rotulo: "Área do terreno",       valor: "3.928,50", complemento: "m²" },
    { rotulo: "Área construída total", valor: "",         complemento: "m²" },
    { rotulo: "Área privativa total",  valor: "",         complemento: "m²" },
    { rotulo: "Área comum construída", valor: "",         complemento: "m²" },
    { rotulo: "Pavimentos",            valor: "19",       complemento: "pavimentos tipo + térreo, rooftop e 3 subsolos" },
    { rotulo: "Total de unidades",     valor: "418",      complemento: "unidades" },
    { rotulo: "Unidades por andar",    valor: "22",       complemento: "unidades por andar" },
    { rotulo: "Torres",                valor: "1",        complemento: "torre" },
    { rotulo: "Elevadores",            valor: "3",        complemento: "elevadores na torre",
      nota: "+ 1 elevador exclusivo para as áreas comerciais (Subsolo 1 ao Térreo)" },
    { rotulo: "Tipologia",             valor: "Studios Residenciais",
      semNumero: true, largoFull: true },
  ],
};
