// Chant de cercle ISIC
// Auteurs : Krashoulz et Mad Ben

export const CHANT_ISIC = {
  title: "Chant de Cercle ISIC",
  subtitle: "École Supérieur Hainaut - Institut Supérieur Catholique du Hainaut (ISIC)",
  authors: "Krashoulz et Mad Ben",

  verses: [
    // Couplet 1
    {
      type: 'verse',
      number: 1,
      lines: [
        "Nous vivons la guindaille",
        "En étudiants montois",
        "Qui jamais ne défaillent",
        "Et savez-vous pourquoi ?",
        "Nos mères dans le biberon",
        "Distillaient le houblon,",
        "Disaient : \"fils d'alcoolique,",
        "",
        "Tu iras à l'ISIC.\"",
      ]
    },

    // Refrain (après couplet 1)
    {
      type: 'chorus',
      lines: [
        "Les gars d'chez nous",
        "Sont pas des mous,",
        "Il suffit de les voir",
        "Le soir comme ils peuv'nt boire,",
        "Coule la bière, comm'la rivière",
        "Ils ont ça dans le sang,",
        "Ils sont loin d'être innocents.",
        "",
        "Et ... quand l'ISIC arrive,",
        "Le bar ... subit l'offensive,",
        "Les ... p'tits buveurs se tirent",
        "Tant pis pour les tout p'tits",
        "Qui ne savent pas suivre,",
        "Ce soir ils seront ivres.",
      ]
    },

    // Couplet 2
    {
      type: 'verse',
      number: 2,
      lines: [
        "Nous buvons de la bière",
        "De toutes les manières,",
        "La guindaille, c'est ici",
        "Quarante fûts, c'est parti.",
        "Le barman ne suit pas,",
        "Nous servir le tuera ;",
        "L'ISIC est de sortie,",
        "La nuit n'est pas finie.",
      ]
    },

    // Refrain (après couplet 2)
    {
      type: 'chorus',
      lines: [
        "Les gars d'chez nous",
        "Sont pas des mous,",
        "Il suffit de les voir",
        "Le soir comme ils peuv'nt boire,",
        "Coule la bière, comm'la rivière",
        "Ils ont ça dans le sang,",
        "Ils sont loin d'être innocents.",
        "",
        "Et ... quand l'ISIC arrive,",
        "Le bar ... subit l'offensive,",
        "Les ... p'tits buveurs se tirent",
        "Tant pis pour les tout p'tits",
        "Qui ne savent pas suivre,",
        "Ce soir ils seront ivres.",
      ]
    },

    // Couplet 3
    {
      type: 'verse',
      number: 3,
      lines: [
        "Allez là, du balai,",
        "Ils dorment, qu'ils sont laids",
        "Ils étaient prévenus,",
        "Et les voilà bitus.",
        "Mais l'ISIC elle s'en sort",
        "Et nous buvons encore ;",
        "Nous tiendrons comm' toujours",
        "Jusqu'au lever du jour.",
      ]
    },
  ],

  copyright: "Copyright (c) 2000-2015 Academicus Sanctae Barbae Ordo"
};

/**
 * Format the song for display
 */
export function formatChantForDisplay(): string {
  let output = `${CHANT_ISIC.title}\n`;
  output += `${CHANT_ISIC.subtitle}\n`;
  output += `Auteurs : ${CHANT_ISIC.authors}\n\n`;

  CHANT_ISIC.verses.forEach((verse) => {
    if (verse.type === 'verse') {
      output += `Couplet ${verse.number} :\n`;
    } else {
      output += `Refrain :\n`;
    }

    verse.lines.forEach((line) => {
      output += line ? `${line}\n` : '\n';
    });

    output += '\n';
  });

  output += `\n${CHANT_ISIC.copyright}`;

  return output;
}
