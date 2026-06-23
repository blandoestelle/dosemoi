// ===========================================================
// DoseMoi - Base de donnees
// Compléments, symptômes (avec conseils direct) et recettes
// Sources : ANSES, EFSA - À titre informatif uniquement
// ===========================================================

// ---------- CATEGORIES COMPLEMENTS --------------------------
const CATEGORIES_COMPLEMENTS = {
  vitamines:   { nom: "Vitamines",                 emoji: "💊", description: "Co-facteurs essentiels du métabolisme." },
  mineraux:    { nom: "Minéraux & Oligoéléments",  emoji: "🪨", description: "Briques du fonctionnement cellulaire." },
  digestion:   { nom: "Probiotiques & Digestion",  emoji: "🌿", description: "Pour le microbiote et le confort digestif." },
  plantes:     { nom: "Plantes & Adaptogènes",     emoji: "🌱", description: "La phytothérapie pour soutenir l'organisme." },
  sport:       { nom: "Sport & Performance",       emoji: "💪", description: "Force, endurance, récupération." },
  sommeil:     { nom: "Sommeil & Stress",          emoji: "🌙", description: "Pour s'endormir, se détendre, lâcher prise." },
  beaute:      { nom: "Beauté & Peau",             emoji: "✨", description: "Peau, cheveux, ongles." },
  longevite:   { nom: "Longévité & Biohacking",    emoji: "🔬", description: "Antioxydants, énergie cellulaire, vieillissement." }
};

// ---------- COMPLEMENTS (fiches detaillees) ----------------
const COMPLEMENTS = {
  magnesium: {
    nom: "Magnésium",
    emoji: "🌿",
    famille: "Minéral",
    categorie: "mineraux",
    souventUtilise: "Stress, sommeil, fatigue",
    description: "Minéral essentiel impliqué dans plus de 300 réactions enzymatiques.",
    formes: "Bisglycinate (le mieux toléré), citrate, malate. Éviter l'oxyde.",
    posologie: "300 à 400 mg/jour pour un adulte.",
    moment: "Le soir (effet relaxant) ou pendant le repas.",
    duree: "Cure de 1 à 3 mois, renouvelable.",
    interactions: "À espacer de 2h avec calcium, fer et antibiotiques.",
    contreIndications: "Insuffisance rénale sévère."
  },
  vitamineD3: {
    nom: "Vitamine D3",
    emoji: "☀️",
    famille: "Vitamine liposoluble",
    categorie: "vitamines",
    souventUtilise: "Os, immunité, humeur",
    description: "Essentielle à la fixation du calcium, à l'immunité et à l'humeur.",
    formes: "D3 (cholécalciférol), d'origine animale ou végétale (lichen).",
    posologie: "1000 à 2000 UI/jour en entretien.",
    moment: "Avec un repas contenant des matières grasses.",
    duree: "Toute l'année si carence, sinon d'octobre à avril.",
    interactions: "À associer à la vitamine K2. À espacer des corticoïdes.",
    contreIndications: "Hypercalcémie, sarcoïdose, calculs rénaux."
  },
  omega3: {
    nom: "Oméga 3 (EPA/DHA)",
    emoji: "🐟",
    famille: "Acide gras essentiel",
    categorie: "longevite",
    souventUtilise: "Cœur, cerveau, peau",
    description: "Indispensables au cerveau, au cœur et à la peau. Anti-inflammatoires reconnus.",
    formes: "Huile de poisson (triglycérides) ou huile d'algue (végan). TOTOX < 10.",
    posologie: "500 à 1000 mg/jour d'EPA + DHA combinés.",
    moment: "Pendant un repas.",
    duree: "Cure de 3 mois minimum.",
    interactions: "Effet fluidifiant : prudence avec anticoagulants.",
    contreIndications: "Allergie au poisson (préférer l'algue)."
  },
  vitamineC: {
    nom: "Vitamine C",
    emoji: "🍊",
    famille: "Vitamine hydrosoluble",
    categorie: "vitamines",
    souventUtilise: "Immunité, fatigue",
    description: "Antioxydant majeur. Soutient l'immunité et la synthèse du collagène.",
    formes: "Acide ascorbique, ascorbate de sodium, liposomale.",
    posologie: "200 à 500 mg/jour. Jusqu'à 1000 mg en cas d'infection.",
    moment: "Le matin ou le midi. Éviter le soir.",
    duree: "Cure de 1 à 2 mois en automne / hiver.",
    interactions: "Améliore l'absorption du fer.",
    contreIndications: "Calculs rénaux d'oxalate à forte dose."
  },
  fer: {
    nom: "Fer",
    emoji: "🩸",
    famille: "Minéral",
    categorie: "mineraux",
    souventUtilise: "Carences, énergie",
    description: "Indispensable au transport de l'oxygène. Carence fréquente chez la femme menstruée.",
    formes: "Bisglycinate (bien toléré), gluconate.",
    posologie: "14 à 16 mg/jour pour une femme menstruée.",
    moment: "Le matin à jeun avec un jus d'orange.",
    duree: "2 à 3 mois. Refaire un bilan sanguin avant de prolonger.",
    interactions: "À espacer de calcium, thé, café, magnésium.",
    contreIndications: "Hémochromatose. NE PAS prendre sans bilan sanguin."
  },
  zinc: {
    nom: "Zinc",
    emoji: "🦴",
    famille: "Oligo-élément",
    categorie: "mineraux",
    souventUtilise: "Immunité, peau",
    description: "Essentiel à l'immunité, à la cicatrisation, à la peau, aux cheveux.",
    formes: "Bisglycinate, picolinate, citrate.",
    posologie: "10 à 15 mg/jour.",
    moment: "À distance des repas si toléré.",
    duree: "1 à 2 mois maximum.",
    interactions: "À espacer du fer et du calcium.",
    contreIndications: "Aucune à dose physiologique."
  },
  vitamineB12: {
    nom: "Vitamine B12",
    emoji: "💊",
    famille: "Vitamine hydrosoluble",
    categorie: "vitamines",
    souventUtilise: "Énergie, système nerveux",
    description: "Formation des globules rouges, système nerveux, énergie.",
    formes: "Méthylcobalamine ou hydroxocobalamine, sublinguale.",
    posologie: "250 à 1000 µg/jour.",
    moment: "Le matin.",
    duree: "Cure de 2 à 3 mois. À vie si végétalien.",
    interactions: "Aucune majeure.",
    contreIndications: "Allergie connue."
  },
  probiotiques: {
    nom: "Probiotiques",
    emoji: "🦠",
    famille: "Bactéries lactiques",
    categorie: "digestion",
    souventUtilise: "Microbiote, équilibre intestinal",
    description: "Bactéries bénéfiques à la flore intestinale. Digestion, immunité, humeur.",
    formes: "Souches multiples (Lactobacillus, Bifidobacterium), 5 à 10 milliards d'UFC.",
    posologie: "1 gélule/jour.",
    moment: "Le matin à jeun ou au coucher.",
    duree: "Cure de 1 à 3 mois, surtout après antibiotiques.",
    interactions: "À espacer de 2h des antibiotiques.",
    contreIndications: "Immunodépression sévère."
  },
  collagene: {
    nom: "Collagène",
    emoji: "✨",
    famille: "Protéine",
    categorie: "beaute",
    souventUtilise: "Peau, articulations",
    description: "Structure de la peau, articulations, os, cheveux. Diminue après 25 ans.",
    formes: "Peptides hydrolysés (marin ou bovin).",
    posologie: "5 à 10 g/jour.",
    moment: "Le matin à jeun ou le soir, avec vitamine C.",
    duree: "Cure de 3 mois minimum.",
    interactions: "Aucune majeure.",
    contreIndications: "Allergie au poisson (selon source)."
  },
  curcuma: {
    nom: "Curcuma (curcumine)",
    emoji: "🌶️",
    famille: "Plante",
    categorie: "plantes",
    souventUtilise: "Inflammation",
    description: "Anti-inflammatoire et antioxydant puissant.",
    formes: "Extrait standardisé en curcumine (95 %), avec pipérine ou liposomale.",
    posologie: "500 à 1000 mg/jour.",
    moment: "Pendant un repas.",
    duree: "Cure de 1 à 3 mois.",
    interactions: "Prudence avec anticoagulants.",
    contreIndications: "Calculs biliaires, grossesse."
  },
  melatonine: {
    nom: "Mélatonine",
    emoji: "🌙",
    famille: "Hormone du sommeil",
    categorie: "sommeil",
    souventUtilise: "Endormissement",
    description: "Régule le cycle veille-sommeil.",
    formes: "Libération immédiate ou prolongée.",
    posologie: "0,5 à 1,9 mg/jour.",
    moment: "30 à 60 minutes avant le coucher.",
    duree: "Usage ponctuel ou quelques semaines.",
    interactions: "Antidépresseurs, anticoagulants : avis médical.",
    contreIndications: "Grossesse, allaitement, enfants."
  },
  ashwagandha: {
    nom: "Ashwagandha",
    emoji: "🪷",
    famille: "Plante adaptogène",
    categorie: "plantes",
    souventUtilise: "Stress",
    description: "Gestion du stress et de la fatigue chronique.",
    formes: "Extrait standardisé KSM-66 ou Sensoril.",
    posologie: "300 à 600 mg/jour.",
    moment: "Matin ou soir selon l'effet ressenti.",
    duree: "Cure de 2 à 3 mois.",
    interactions: "Sédatifs, thyroïde : avis médical.",
    contreIndications: "Grossesse, hyperthyroïdie, auto-immunité."
  },
  spiruline: {
    nom: "Spiruline",
    emoji: "🌱",
    famille: "Micro-algue",
    categorie: "plantes",
    souventUtilise: "Vitalité, fer végétal",
    description: "Protéines, fer, B12 partielle, antioxydants.",
    formes: "Spiruline française ou européenne, comprimés ou poudre.",
    posologie: "2 à 5 g/jour, à augmenter progressivement.",
    moment: "Matin ou midi.",
    duree: "Cure de 1 à 3 mois.",
    interactions: "Anticoagulants, immunosuppresseurs : prudence.",
    contreIndications: "Phénylcétonurie, hémochromatose."
  },
  bcaa: {
    nom: "BCAA / Protéines",
    emoji: "💪",
    famille: "Acides aminés",
    categorie: "sport",
    souventUtilise: "Récupération musculaire",
    description: "Construction et récupération musculaire après l'effort.",
    formes: "Whey isolate (rapide), caséine (lente), protéine de pois pour végans.",
    posologie: "20 à 30 g après l'entraînement.",
    moment: "Dans les 30 minutes après l'effort.",
    duree: "En continu si activité sportive régulière.",
    interactions: "Aucune majeure. Bien s'hydrater.",
    contreIndications: "Insuffisance rénale."
  },
  glutamine: {
    nom: "L-Glutamine",
    emoji: "🌾",
    famille: "Acide aminé",
    categorie: "digestion",
    souventUtilise: "Intestin, sport",
    description: "Récupération musculaire et santé de la paroi intestinale.",
    formes: "Poudre, gélules.",
    posologie: "5 à 10 g/jour.",
    moment: "Après l'effort ou le soir.",
    duree: "Cure de 1 à 2 mois.",
    interactions: "Aucune majeure.",
    contreIndications: "Insuffisance rénale ou hépatique."
  },
  biotine: {
    nom: "Biotine (B8)",
    emoji: "💁‍♀️",
    famille: "Vitamine B",
    categorie: "beaute",
    souventUtilise: "Cheveux, peau",
    description: "Renforce cheveux et ongles.",
    formes: "Comprimés, souvent associée au zinc.",
    posologie: "30 à 100 µg/jour suffisent. Inutile de dépasser.",
    moment: "Le matin.",
    duree: "Cure de 2 à 3 mois.",
    interactions: "Aucune. Peut fausser certains dosages sanguins.",
    contreIndications: "Aucune connue."
  },

  // ===== FICHES LITE (présentes dans la bibliothèque, fiches détaillées à venir) =====

  // --- Vitamines ---
  vitamineA: {
    nom: "Vitamine A", emoji: "👁️", famille: "Vitamine liposoluble",
    categorie: "vitamines", souventUtilise: "Vision, peau, immunité",
    description: "Indispensable à la vision, au renouvellement de la peau et au système immunitaire.",
    formes: "Rétinol (origine animale) ou bêta-carotène (provitamine A, origine végétale).",
    posologie: "700 à 900 µg/jour ER (équivalent rétinol). Bêta-carotène : 5 à 15 mg.",
    moment: "Pendant un repas contenant des matières grasses.",
    duree: "Cure de 1 à 3 mois. Préférer l'apport alimentaire au long cours.",
    interactions: "Synergie avec zinc, vitamines D et E. Effet additif avec rétinoïdes médicamenteux.",
    contreIndications: "Grossesse (rétinol > 3000 µg/j tératogène). Tabagisme actif (bêta-carotène à éviter à forte dose)."
  },
  vitamineB1: {
    nom: "Vitamine B1 (thiamine)", emoji: "⚡", famille: "Vitamine hydrosoluble",
    categorie: "vitamines", souventUtilise: "Énergie, système nerveux",
    description: "Joue un rôle clé dans la production d'énergie à partir des glucides et le fonctionnement nerveux.",
    formes: "Thiamine, benfotiamine (mieux absorbée).",
    posologie: "1,2 à 1,5 mg/jour. Jusqu'à 50 mg en cas de carence.",
    moment: "Le matin avec un repas.",
    duree: "Cure de 1 à 3 mois.",
    interactions: "Alcool et café réduisent l'absorption. Synergie avec les autres vitamines B (complexe B).",
    contreIndications: "Très bien tolérée. Allergie rarissime au principe actif."
  },
  vitamineB2: {
    nom: "Vitamine B2 (riboflavine)", emoji: "🌼", famille: "Vitamine hydrosoluble",
    categorie: "vitamines", souventUtilise: "Fatigue, peau",
    description: "Participe au métabolisme énergétique et à la santé de la peau et des muqueuses.",
    formes: "Riboflavine, riboflavine-5-phosphate (forme active).",
    posologie: "1,6 mg/jour. Jusqu'à 400 mg en prévention migraine.",
    moment: "Au cours d'un repas.",
    duree: "Cure de 1 à 3 mois.",
    interactions: "Synergie avec le complexe B. Colore les urines en jaune fluo (normal et sans danger).",
    contreIndications: "Très bien tolérée. Pas de toxicité connue."
  },
  vitamineB3: {
    nom: "Vitamine B3 (niacine)", emoji: "🔥", famille: "Vitamine hydrosoluble",
    categorie: "vitamines", souventUtilise: "Énergie, circulation",
    description: "Soutient le métabolisme énergétique, la circulation et la santé de la peau.",
    formes: "Nicotinamide (mieux toléré), niacine (acide nicotinique), inositol hexanicotinate.",
    posologie: "16 mg/jour en entretien. Doses thérapeutiques sur avis médical uniquement.",
    moment: "Pendant un repas pour limiter le flush cutané.",
    duree: "Cure de 1 à 2 mois.",
    interactions: "À forte dose, peut interagir avec statines et antidiabétiques.",
    contreIndications: "Maladie hépatique, ulcère gastro-duodénal, goutte. Flush cutané fréquent avec la niacine."
  },
  vitamineB5: {
    nom: "Vitamine B5 (acide pantothénique)", emoji: "🌾", famille: "Vitamine hydrosoluble",
    categorie: "vitamines", souventUtilise: "Stress, énergie",
    description: "Implique dans la synthèse des hormones surrénaliennes — précieuse en période de stress.",
    formes: "Acide pantothénique, pantéthine (forme active).",
    posologie: "5 à 10 mg/jour. Jusqu'à 500 mg sur avis professionnel.",
    moment: "Le matin avec un repas.",
    duree: "Cure de 1 à 3 mois, particulièrement en période de stress.",
    interactions: "Synergie avec le complexe B. Peu d'interactions médicamenteuses.",
    contreIndications: "Très bien tolérée. Pas de toxicité documentée."
  },
  vitamineB6: {
    nom: "Vitamine B6", emoji: "🌸", famille: "Vitamine hydrosoluble",
    categorie: "vitamines", souventUtilise: "Hormones, fatigue",
    description: "Participe à plus de 100 réactions enzymatiques, dont la régulation hormonale et nerveuse.",
    formes: "Pyridoxine, pyridoxal-5-phosphate (P5P, forme active).",
    posologie: "1,4 à 1,8 mg/jour. Maximum 25 mg/jour en automédication.",
    moment: "Le matin avec un repas.",
    duree: "Cure de 1 à 3 mois. Au-delà : avis médical.",
    interactions: "Diminue l'effet de la lévodopa (Parkinson). Synergie avec magnésium et zinc.",
    contreIndications: "Doses prolongées > 50 mg/j : risque de neuropathie périphérique."
  },
  vitamineB9: {
    nom: "Vitamine B9 (folates)", emoji: "🤰", famille: "Vitamine hydrosoluble",
    categorie: "vitamines", souventUtilise: "Grossesse, fatigue",
    description: "Indispensable à la formation des globules rouges et au développement du fœtus.",
    formes: "Acide folique, méthylfolate (L-5-MTHF, forme active, mieux assimilée).",
    posologie: "330 à 400 µg/jour. 400 à 800 µg en projet de grossesse et 1er trimestre.",
    moment: "Le matin avec un repas.",
    duree: "Au moins 4 semaines avant la conception et tout le 1er trimestre de grossesse.",
    interactions: "Antiépileptiques et méthotrexate diminuent les folates. Synergie avec B12.",
    contreIndications: "Cancers en cours (avis médical). Toujours associer à B12 pour ne pas masquer une carence."
  },
  vitamineE: {
    nom: "Vitamine E", emoji: "🛡️", famille: "Vitamine liposoluble",
    categorie: "vitamines", souventUtilise: "Antioxydant",
    description: "Antioxydant majeur protégeant les membranes cellulaires du stress oxydatif.",
    formes: "D-alpha-tocophérol (forme naturelle), tocophérols mixtes (plus complet).",
    posologie: "12 à 15 mg/jour. Jusqu'à 100 mg en cure antioxydante.",
    moment: "Pendant un repas contenant des matières grasses.",
    duree: "Cure de 1 à 3 mois.",
    interactions: "Effet fluidifiant à forte dose : prudence avec anticoagulants et avant chirurgie.",
    contreIndications: "Anticoagulants, intervention chirurgicale prévue. Arrêt 15 jours avant opération."
  },
  vitamineK: {
    nom: "Vitamine K", emoji: "🥬", famille: "Vitamine liposoluble",
    categorie: "vitamines", souventUtilise: "Coagulation, os",
    description: "Essentielle à la coagulation sanguine et à la fixation du calcium dans les os.",
    formes: "K1 (phylloquinone, végétaux), K2 (ménaquinone MK-7, mieux pour os et artères).",
    posologie: "75 à 200 µg/jour de K2 MK-7.",
    moment: "Pendant un repas avec des matières grasses. Idéal couplée à la vitamine D3.",
    duree: "Cure de 3 mois minimum, ou en continu si supplémentation en vitamine D.",
    interactions: "Diminue l'effet des anticoagulants oraux (AVK type warfarine).",
    contreIndications: "Traitement par AVK (Sintrom, Previscan, Coumadine) : strictement contre-indiqué sans avis médical."
  },

  // --- Minéraux & Oligoéléments ---
  calcium: {
    nom: "Calcium", emoji: "🥛", famille: "Minéral",
    categorie: "mineraux", souventUtilise: "Os, muscles",
    description: "Minéral le plus abondant du corps. Structure osseuse, contraction musculaire, transmission nerveuse.",
    formes: "Citrate (mieux absorbé), carbonate (à prendre pendant un repas), bisglycinate.",
    posologie: "800 à 1000 mg/jour, idéalement en 2 prises (absorption limitée à 500 mg/dose).",
    moment: "Pendant les repas, en 2 prises (matin et soir).",
    duree: "Au long cours en cas de carence avérée ou ostéoporose.",
    interactions: "À espacer de 2h du fer, du zinc, du magnésium et des antibiotiques (cyclines, quinolones).",
    contreIndications: "Insuffisance rénale, calculs rénaux calciques, hypercalcémie."
  },
  potassium: {
    nom: "Potassium", emoji: "🍌", famille: "Minéral",
    categorie: "mineraux", souventUtilise: "Hydratation, muscles",
    description: "Régule l'équilibre hydrique, la pression artérielle et la contraction musculaire.",
    formes: "Citrate, bicarbonate, gluconate. Privilégier l'apport alimentaire (banane, légumes).",
    posologie: "3500 mg/jour AJR (apport alimentaire). Supplémentation : 100 à 300 mg sur avis médical.",
    moment: "Pendant un repas.",
    duree: "Cure courte (1 mois) sauf indication médicale.",
    interactions: "IEC, ARA2, diurétiques épargneurs de K+ : risque d'hyperkaliémie. AINS.",
    contreIndications: "Insuffisance rénale, prise de diurétiques épargneurs de potassium. Supplémentation à n'envisager que sur prescription."
  },
  selenium: {
    nom: "Sélénium", emoji: "🌰", famille: "Oligo-élément",
    categorie: "mineraux", souventUtilise: "Antioxydant",
    description: "Cofacteur d'enzymes antioxydantes. Soutient la thyroïde et la défense cellulaire.",
    formes: "Sélénométhionine (organique, bien absorbée), sélénite de sodium.",
    posologie: "70 à 100 µg/jour. Ne pas dépasser 300 µg/jour.",
    moment: "Le matin, avec ou sans repas.",
    duree: "Cure de 1 à 3 mois.",
    interactions: "Synergie avec la vitamine E et l'iode. À espacer du zinc.",
    contreIndications: "Surdosage (> 400 µg/j) : sélénose (chute de cheveux, troubles digestifs)."
  },
  chrome: {
    nom: "Chrome", emoji: "🍯", famille: "Oligo-élément",
    categorie: "mineraux", souventUtilise: "Glycémie",
    description: "Aide à la régulation du métabolisme du glucose et à la sensibilité à l'insuline.",
    formes: "Picolinate, chlorure, GTF (facteur de tolérance au glucose).",
    posologie: "25 à 200 µg/jour.",
    moment: "Avant ou pendant un repas glucidique.",
    duree: "Cure de 2 à 3 mois.",
    interactions: "Peut potentialiser les antidiabétiques : surveillance de la glycémie.",
    contreIndications: "Diabète traité (avis médical), insuffisance rénale, grossesse, allaitement."
  },
  iode: {
    nom: "Iode", emoji: "🦋", famille: "Oligo-élément",
    categorie: "mineraux", souventUtilise: "Thyroïde",
    description: "Indispensable à la fabrication des hormones thyroïdiennes.",
    formes: "Iodure de potassium, iode marin (laminaires, fucus).",
    posologie: "150 µg/jour (200 µg en grossesse).",
    moment: "Le matin, avec un repas.",
    duree: "Cure de 1 à 3 mois. Au long cours en cas de carence.",
    interactions: "Synergie avec le sélénium pour la thyroïde. Interfère avec antithyroïdiens.",
    contreIndications: "Hyperthyroïdie, thyroïdite d'Hashimoto, nodule thyroïdien. Toujours doser la TSH avant supplémentation."
  },
  cuivre: {
    nom: "Cuivre", emoji: "🟤", famille: "Oligo-élément",
    categorie: "mineraux", souventUtilise: "Métabolisme",
    description: "Cofacteur de nombreuses enzymes. Implique dans la formation des globules rouges et l'immunité.",
    formes: "Bisglycinate, gluconate. Souvent associé à zinc et magnésium en oligoélément.",
    posologie: "1 à 2 mg/jour. Ratio idéal cuivre/zinc : 1/10.",
    moment: "Le matin, à jeun ou pendant un repas.",
    duree: "Cure de 1 à 2 mois.",
    interactions: "Le zinc à forte dose diminue l'absorption du cuivre. À espacer.",
    contreIndications: "Maladie de Wilson (accumulation pathologique de cuivre)."
  },
  manganese: {
    nom: "Manganèse", emoji: "🦵", famille: "Oligo-élément",
    categorie: "mineraux", souventUtilise: "Articulations",
    description: "Contribue à la formation du tissu conjonctif et à la protection antioxydante.",
    formes: "Bisglycinate, gluconate, sulfate. Souvent en oligo-élément liquide.",
    posologie: "2 à 3 mg/jour. Maximum 11 mg/jour.",
    moment: "Le matin, hors repas.",
    duree: "Cure de 1 à 2 mois.",
    interactions: "Le fer et le calcium peuvent diminuer son absorption.",
    contreIndications: "Maladies hépatiques (le manganèse s'accumule dans le foie). Prudence chez l'enfant."
  },

  // --- Probiotiques & Digestion ---
  lactobacillus: {
    nom: "Lactobacillus", emoji: "🦠", famille: "Probiotique",
    categorie: "digestion", souventUtilise: "Microbiote",
    description: "Famille de bactéries lactiques bénéfiques pour la flore intestinale et vaginale.",
    formes: "Gélules ou sticks gastro-résistants. Souches étudiées : L. rhamnosus GG, L. acidophilus, L. plantarum.",
    posologie: "5 à 20 milliards d'UFC/jour, selon la souche et l'indication.",
    moment: "Le matin à jeun ou le soir au coucher (estomac vide).",
    duree: "Cure de 1 à 3 mois.",
    interactions: "À espacer de 2h des antibiotiques.",
    contreIndications: "Immunodépression sévère, cathéter central, prématuré. Avis médical recommandé."
  },
  bifidobacterium: {
    nom: "Bifidobacterium", emoji: "🌀", famille: "Probiotique",
    categorie: "digestion", souventUtilise: "Transit",
    description: "Souches majeures du côlon. Soutiennent le transit et le confort intestinal.",
    formes: "Gélules gastro-résistantes. Souches : B. lactis, B. longum, B. bifidum.",
    posologie: "5 à 15 milliards d'UFC/jour.",
    moment: "Le matin à jeun ou au coucher.",
    duree: "Cure de 1 à 3 mois.",
    interactions: "À espacer de 2h des antibiotiques. Synergie avec prébiotiques (inuline, FOS).",
    contreIndications: "Immunodépression sévère, cathéter central."
  },
  saccharomycesBoulardii: {
    nom: "Saccharomyces boulardii", emoji: "🍞", famille: "Levure probiotique",
    categorie: "digestion", souventUtilise: "Après antibiotiques",
    description: "Levure protectrice de la flore, particulièrement utile pendant et après une antibiothérapie.",
    formes: "Levure probiotique (Ultra-Levure®, génériques). Lyophilisée.",
    posologie: "200 à 500 mg/jour, soit 5 à 10 milliards d'UFC.",
    moment: "Le matin à jeun, ou pendant un repas.",
    duree: "Cure de 5 à 14 jours en diarrhée aiguë. Jusqu'à 3 mois en SII.",
    interactions: "Compatible avec les antibiotiques (espacer tout de même de 2h).",
    contreIndications: "Immunodépression, cathéter central : risque de fongémie. Allergie aux levures."
  },
  psyllium: {
    nom: "Psyllium", emoji: "🌾", famille: "Fibre soluble",
    categorie: "digestion", souventUtilise: "Transit",
    description: "Fibre mucilagineuse qui régule le transit (constipation comme diarrhée).",
    formes: "Téguments de psyllium blond (Plantago ovata), en poudre.",
    posologie: "5 à 10 g/jour, en 1 à 3 prises. Augmenter progressivement.",
    moment: "Avant les repas, dilué dans un grand verre d'eau (au moins 250 mL).",
    duree: "Au long cours possible (fibre alimentaire).",
    interactions: "À espacer de 2h des autres médicaments (diminue leur absorption).",
    contreIndications: "Sténose digestive, occlusion, mégacôlon. Toujours boire beaucoup d'eau."
  },
  fibres: {
    nom: "Fibres alimentaires", emoji: "🥦", famille: "Fibres",
    categorie: "digestion", souventUtilise: "Digestion",
    description: "Solubles et insolubles : nourrissent le microbiote et facilitent le transit.",
    formes: "Inuline (chicorée), FOS, GOS, son d'avoine, gomme d'acacia.",
    posologie: "5 à 15 g/jour. Augmenter progressivement pour éviter les ballonnements.",
    moment: "Pendant les repas, dilué dans de l'eau ou ajouté aux préparations.",
    duree: "Au long cours possible.",
    interactions: "Peuvent diminuer l'absorption de certains médicaments : espacer de 2h.",
    contreIndications: "Maladies inflammatoires digestives en poussée (Crohn, RCH), SIBO."
  },
  enzymesDigestives: {
    nom: "Enzymes digestives", emoji: "🧪", famille: "Enzymes",
    categorie: "digestion", souventUtilise: "Confort digestif",
    description: "Amylase, lipase, protéase : soutiennent la digestion des repas lourds.",
    formes: "Complexes multi-enzymes (amylase, lipase, protéase). Bromélaïne (ananas), papaïne (papaye).",
    posologie: "1 à 2 gélules par repas selon le produit.",
    moment: "Juste avant ou au début du repas.",
    duree: "À la demande ou en cure de 1 à 3 mois.",
    interactions: "Peu d'interactions. Bromélaïne et papaïne : effet fluidifiant à forte dose.",
    contreIndications: "Pancréatite aiguë, ulcère gastro-duodénal, allergie aux fruits (ananas, papaye)."
  },
  charbonActif: {
    nom: "Charbon actif", emoji: "⚫", famille: "Adsorbant",
    categorie: "digestion", souventUtilise: "Ballonnements",
    description: "Capture les gaz et certaines toxines digestives. Usage ponctuel.",
    formes: "Charbon végétal activé (origine végétale, à privilégier).",
    posologie: "1 à 2 g, 1 à 3 fois par jour.",
    moment: "À distance des repas et des autres médicaments (au moins 2h).",
    duree: "Cure courte (3 à 7 jours) pour ballonnements. Usage ponctuel.",
    interactions: "Absorbe tous les médicaments par voie orale : à espacer impérativement de 2 à 3h.",
    contreIndications: "Occlusion intestinale, ingestion de toxiques (contacter un centre antipoison)."
  },

  // --- Plantes & Adaptogènes ---
  rhodiola: {
    nom: "Rhodiola", emoji: "🌹", famille: "Plante adaptogène",
    categorie: "plantes", souventUtilise: "Fatigue mentale",
    description: "Adaptogène nordique. Soutient la résistance au stress et la concentration.",
    formes: "Extrait sec standardisé à 3 % de rosavines et 1 % de salidroside.",
    posologie: "200 à 600 mg/jour d'extrait sec.",
    moment: "Le matin et le midi (effet stimulant — éviter le soir).",
    duree: "Cure de 1 à 3 mois.",
    interactions: "Prudence avec antidépresseurs (ISRS, IMAO) et stimulants. Effet sur la coagulation.",
    contreIndications: "Trouble bipolaire, grossesse, allaitement, enfant. Pathologie psychiatrique."
  },
  ginseng: {
    nom: "Ginseng", emoji: "🌱", famille: "Plante adaptogène",
    categorie: "plantes", souventUtilise: "Énergie",
    description: "Tonique général. Améliore l'énergie physique et mentale, surtout en convalescence.",
    formes: "Ginseng coréen (Panax ginseng), rouge ou blanc. Extrait standardisé en ginsénosides.",
    posologie: "200 à 400 mg/jour d'extrait standardisé (4 % de ginsénosides).",
    moment: "Le matin et le midi.",
    duree: "Cure de 1 à 3 mois, avec fenêtres thérapeutiques.",
    interactions: "Anticoagulants, antidiabétiques, IMAO, stimulants : prudence.",
    contreIndications: "Hypertension artérielle non contrôlée, grossesse, allaitement, cancers hormonodépendants."
  },
  maca: {
    nom: "Maca", emoji: "🌰", famille: "Racine andine",
    categorie: "plantes", souventUtilise: "Vitalité",
    description: "Soutient l'énergie, l'équilibre hormonal et la libido.",
    formes: "Poudre de racine de maca (Lepidium meyenii) ou extrait sec. Variétés jaune, rouge, noire.",
    posologie: "1,5 à 3 g/jour de poudre, ou 500 mg à 1 g d'extrait.",
    moment: "Le matin et le midi.",
    duree: "Cure de 6 à 12 semaines.",
    interactions: "Peu d'interactions documentées. Prudence avec traitements hormonaux.",
    contreIndications: "Pathologies hormonodépendantes (sein, prostate), hyperthyroïdie, grossesse, allaitement."
  },
  gingembre: {
    nom: "Gingembre", emoji: "🫚", famille: "Plante",
    categorie: "plantes", souventUtilise: "Digestion",
    description: "Stimule la digestion, calme les nausées, anti-inflammatoire doux.",
    formes: "Racine fraîche, poudre, extrait standardisé en gingérols.",
    posologie: "1 à 3 g de poudre/jour. 250 mg d'extrait, 2 à 4 fois/jour en cas de nausées.",
    moment: "À la demande (nausées) ou au cours des repas.",
    duree: "Usage ponctuel ou cure de 1 à 2 mois.",
    interactions: "Effet fluidifiant : prudence avec anticoagulants. Hypoglycémiant léger.",
    contreIndications: "Calculs biliaires, ulcère gastrique, avant chirurgie (arrêt 1 semaine avant)."
  },
  valeriane: {
    nom: "Valériane", emoji: "🌿", famille: "Plante",
    categorie: "plantes", souventUtilise: "Sommeil",
    description: "Plante apaisante traditionnellement utilisée pour favoriser l'endormissement.",
    formes: "Extrait sec de racine standardisé en acides valéréniques.",
    posologie: "300 à 600 mg/jour d'extrait sec.",
    moment: "30 à 60 minutes avant le coucher.",
    duree: "Cure de 2 à 4 semaines. Au-delà : avis professionnel.",
    interactions: "Effet additif avec somnifères, anxiolytiques, alcool. Évitez avant conduite.",
    contreIndications: "Grossesse, allaitement, enfant < 12 ans, hépatopathie."
  },
  passiflore: {
    nom: "Passiflore", emoji: "🌺", famille: "Plante",
    categorie: "plantes", souventUtilise: "Relaxation",
    description: "Plante calmante. Soulage l'anxiété légère et les troubles du sommeil liés au stress.",
    formes: "Extrait sec de parties aériennes, teinture mère, infusion.",
    posologie: "200 à 400 mg/jour d'extrait sec.",
    moment: "Le soir, 30 minutes avant le coucher. Ou en cas d'anxiété ponctuelle.",
    duree: "Cure de 2 à 6 semaines.",
    interactions: "Effet additif avec somnifères et anxiolytiques.",
    contreIndications: "Grossesse, allaitement, enfant < 12 ans."
  },
  melisse: {
    nom: "Mélisse", emoji: "🍃", famille: "Plante",
    categorie: "plantes", souventUtilise: "Détente",
    description: "Apaisante et digestive. Effet doux sur l'anxiété et les ruminations.",
    formes: "Extrait sec de feuilles, infusion (1 cuillère à café/tasse), teinture mère.",
    posologie: "300 à 600 mg/jour d'extrait sec, ou 2 à 3 tasses d'infusion.",
    moment: "Le soir, ou plusieurs fois dans la journée en cas de stress.",
    duree: "Cure de 1 à 3 mois.",
    interactions: "Effet sédatif léger : prudence avec somnifères. Peut interférer avec traitement thyroïdien.",
    contreIndications: "Hypothyroïdie traitée (avis médical). Glaucome (à fortes doses)."
  },
  safran: {
    nom: "Safran", emoji: "🧡", famille: "Plante",
    categorie: "plantes", souventUtilise: "Humeur",
    description: "Étudié pour ses effets sur l'humeur, comparables à des antidépresseurs légers.",
    formes: "Extrait sec standardisé à 2 % de safranal (ex : Safr'Inside, Affron).",
    posologie: "28 à 30 mg/jour d'extrait standardisé.",
    moment: "Le matin et/ou le soir.",
    duree: "Cure de 6 à 8 semaines minimum pour effet sur l'humeur.",
    interactions: "Prudence avec antidépresseurs (effet additif possible). Pas de prise concomitante sans avis médical.",
    contreIndications: "Grossesse (utérotonique), allaitement, trouble bipolaire."
  },

  // --- Sport & Performance ---
  creatine: {
    nom: "Créatine (monohydrate)", emoji: "💪", famille: "Acide aminé dérivé",
    categorie: "sport", souventUtilise: "Force",
    description: "Le complément de force le plus étudié. Améliore la performance en efforts courts et intenses.",
    formes: "Créatine monohydrate (la mieux étudiée), label Creapure®.",
    posologie: "3 à 5 g/jour, sans phase de charge nécessaire.",
    moment: "À n'importe quel moment de la journée, idéalement après l'entraînement avec des glucides.",
    duree: "Au long cours possible. Effet en 3 à 4 semaines.",
    interactions: "Peu d'interactions. Boire beaucoup d'eau (3 L/jour).",
    contreIndications: "Insuffisance rénale, maladies rénales préexistantes. Adolescent : avis médical."
  },
  proteinesWhey: {
    nom: "Protéines whey", emoji: "🥤", famille: "Protéine laitière",
    categorie: "sport", souventUtilise: "Muscles",
    description: "Protéine rapide issue du lactosérum. Soutient la récupération et la prise de masse maigre.",
    formes: "Whey concentrate, isolate (très digeste), hydrolysate. Sans lactose possible.",
    posologie: "20 à 30 g par prise. Objectif total : 1,4 à 2 g de protéines/kg/jour.",
    moment: "Après l'entraînement, ou en collation pour atteindre l'apport quotidien.",
    duree: "Au long cours possible.",
    interactions: "Peu d'interactions. Espacer des médicaments calciques.",
    contreIndications: "Allergie au lait, insuffisance rénale, insuffisance hépatique sévère."
  },
  caseine: {
    nom: "Caséine", emoji: "🥛", famille: "Protéine laitière",
    categorie: "sport", souventUtilise: "Récupération",
    description: "Protéine à digestion lente. Idéale en collation du soir pour nourrir les muscles la nuit.",
    formes: "Caséine micellaire (digestion lente, idéale le soir).",
    posologie: "20 à 40 g par prise.",
    moment: "Le soir avant le coucher (libération lente sur 6 à 8h).",
    duree: "Au long cours possible.",
    interactions: "Peu d'interactions. Riche en calcium : espacer du fer et du zinc.",
    contreIndications: "Allergie aux protéines de lait, insuffisance rénale."
  },
  citrulline: {
    nom: "Citrulline (malate)", emoji: "🍉", famille: "Acide aminé",
    categorie: "sport", souventUtilise: "Performance",
    description: "Précurseur de l'arginine. Améliore la circulation et l'endurance musculaire.",
    formes: "Citrulline malate (la plus étudiée), L-citrulline.",
    posologie: "6 à 8 g/jour de citrulline malate, en 1 ou 2 prises.",
    moment: "30 à 60 minutes avant l'entraînement.",
    duree: "Cure de 6 à 8 semaines, ou ciblée avant compétition.",
    interactions: "Effet vasodilatateur : prudence avec antihypertenseurs et traitements de la dysfonction érectile.",
    contreIndications: "Hypotension, traitement vasodilatateur."
  },
  betaAlanine: {
    nom: "Bêta-alanine", emoji: "⚡", famille: "Acide aminé",
    categorie: "sport", souventUtilise: "Endurance",
    description: "Retarde l'acidose musculaire. Utile pour les efforts d'endurance et le fractionné.",
    formes: "Bêta-alanine pure (CarnoSyn® le plus étudié).",
    posologie: "3 à 5 g/jour, fractionnés en 2 à 4 prises pour limiter les paresthésies.",
    moment: "Avant l'entraînement (15-30 min) ou réparti dans la journée.",
    duree: "Cure de 8 à 12 semaines pour saturer les muscles.",
    interactions: "Peu d'interactions. La taurine peut diminuer son efficacité (prises rapprochées).",
    contreIndications: "Aucune majeure. Picotements cutanés transitoires (paresthésies) sans danger."
  },
  electrolytes: {
    nom: "Électrolytes", emoji: "💧", famille: "Sels minéraux",
    categorie: "sport", souventUtilise: "Hydratation",
    description: "Sodium, potassium, magnésium : à reconstituer pendant un effort prolongé ou par forte chaleur.",
    formes: "Mélanges sodium / potassium / magnésium en poudre ou pastilles.",
    posologie: "Selon les pertes : 500 à 1500 mg de sodium/h en effort prolongé.",
    moment: "Avant, pendant et après l'effort, surtout par forte chaleur.",
    duree: "À la demande pendant l'effort. Cure courte en cas de déshydratation.",
    interactions: "Diurétiques, IEC, ARA2 : adapter selon kaliémie.",
    contreIndications: "Insuffisance rénale, hypertension non contrôlée, insuffisance cardiaque."
  },
  carnitine: {
    nom: "L-carnitine", emoji: "🔥", famille: "Acide aminé dérivé",
    categorie: "sport", souventUtilise: "Énergie",
    description: "Transporte les acides gras dans la mitochondrie pour produire de l'énergie.",
    formes: "L-carnitine tartrate, acétyl-L-carnitine (ALCAR, action cérébrale).",
    posologie: "1 à 3 g/jour, en 1 à 3 prises.",
    moment: "30 à 60 minutes avant l'entraînement, ou le matin.",
    duree: "Cure de 2 à 3 mois.",
    interactions: "Effet additif avec hormones thyroïdiennes (prudence en hyperthyroïdie).",
    contreIndications: "Hyperthyroïdie, épilepsie, insuffisance rénale, grossesse."
  },

  // --- Sommeil & Stress ---
  lTheanine: {
    nom: "L-théanine", emoji: "🍵", famille: "Acide aminé",
    categorie: "sommeil", souventUtilise: "Relaxation",
    description: "Issue du thé vert. Détente sans somnolence, favorise la concentration calme.",
    formes: "L-théanine pure (Suntheanine® la plus étudiée).",
    posologie: "100 à 400 mg/jour, en 1 à 2 prises.",
    moment: "Le matin (concentration) ou le soir (détente).",
    duree: "Cure de 1 à 3 mois, ou à la demande.",
    interactions: "Effet additif avec anxiolytiques et antihypertenseurs.",
    contreIndications: "Hypotension. Prudence avec stimulants."
  },
  gaba: {
    nom: "GABA", emoji: "😌", famille: "Neurotransmetteur",
    categorie: "sommeil", souventUtilise: "Détente",
    description: "Principal neurotransmetteur inhibiteur. Effet apaisant recherché.",
    formes: "Acide gamma-aminobutyrique pur. Forme PharmaGABA® mieux assimilée.",
    posologie: "100 à 750 mg/jour, le plus souvent 200 à 300 mg.",
    moment: "Le soir, 30 à 60 minutes avant le coucher.",
    duree: "Cure de 4 à 8 semaines.",
    interactions: "Effet additif avec anxiolytiques, somnifères, antiépileptiques.",
    contreIndications: "Grossesse, allaitement, traitements psychiatriques (avis médical)."
  },
  magnesiumBisglycinate: {
    nom: "Magnésium bisglycinate", emoji: "🌙", famille: "Minéral",
    categorie: "sommeil", souventUtilise: "Stress",
    description: "Forme la mieux tolérée du magnésium. Favorise détente musculaire et sommeil.",
    formes: "Magnésium chélaté à la glycine. Très bien toléré, pas d'effet laxatif.",
    posologie: "200 à 400 mg de magnésium-élément/jour.",
    moment: "Le soir (effet relaxant) ou fractionné dans la journée.",
    duree: "Cure de 1 à 3 mois, renouvelable.",
    interactions: "À espacer de 2h du calcium, du fer et des antibiotiques (cyclines, quinolones).",
    contreIndications: "Insuffisance rénale sévère, bloc auriculo-ventriculaire."
  },
  cbd: {
    nom: "CBD", emoji: "🌿", famille: "Cannabinoïde",
    categorie: "sommeil", souventUtilise: "Relaxation",
    description: "Cannabidiol non psychoactif. Étudié pour la détente, le sommeil et les douleurs chroniques.",
    formes: "Huile sublinguale, gélules. Privilégier spectre large ou complet sans THC.",
    posologie: "10 à 50 mg/jour, à adapter individuellement. Commencer bas.",
    moment: "Le soir pour le sommeil, ou fractionné pour l'anxiété.",
    duree: "Cure de 4 à 8 semaines, à réévaluer.",
    interactions: "Métabolisé par le cytochrome P450 : nombreuses interactions médicamenteuses possibles.",
    contreIndications: "Grossesse, allaitement, hépatopathie. Avis médical obligatoire en cas de traitement chronique."
  },

  // --- Beauté & Peau ---
  acideHyaluronique: {
    nom: "Acide hyaluronique", emoji: "💧", famille: "Polysaccharide",
    categorie: "beaute", souventUtilise: "Hydratation peau",
    description: "Composant naturel de la peau et des articulations. Hydratation et élasticité.",
    formes: "Acide hyaluronique oral, bas poids moléculaire (mieux assimilé).",
    posologie: "120 à 240 mg/jour.",
    moment: "Le matin avec un repas.",
    duree: "Cure de 2 à 3 mois minimum. Effets visibles après 4 à 8 semaines.",
    interactions: "Synergie avec vitamine C et collagène.",
    contreIndications: "Cancers en cours (avis médical par principe de précaution)."
  },
  silicium: {
    nom: "Silicium", emoji: "💎", famille: "Oligo-élément",
    categorie: "beaute", souventUtilise: "Peau et ongles",
    description: "Soutient la structure du collagène et la solidité des ongles, cheveux et os.",
    formes: "Silicium organique (Si-G5, monométhylsilanetriol), prêle, ortie.",
    posologie: "5 à 10 mg de silicium-élément/jour.",
    moment: "Le matin à jeun ou entre les repas.",
    duree: "Cure de 2 à 3 mois.",
    interactions: "Peu d'interactions documentées.",
    contreIndications: "Insuffisance rénale (avis médical)."
  },

  // --- Longévité & Biohacking ---
  coenzymeQ10: {
    nom: "Coenzyme Q10", emoji: "🔋", famille: "Quinone",
    categorie: "longevite", souventUtilise: "Énergie cellulaire",
    description: "Cofacteur de la production d'énergie mitochondriale. Diminue avec l'âge.",
    formes: "Ubiquinone (forme oxydée) ou ubiquinol (forme réduite, mieux absorbée après 40 ans).",
    posologie: "100 à 200 mg/jour. Jusqu'à 300 mg sous statines.",
    moment: "Pendant un repas contenant des matières grasses (liposoluble).",
    duree: "Cure de 3 mois minimum, ou au long cours sous statines.",
    interactions: "Diminue l'effet des anticoagulants (AVK) : adaptation possible. Synergie avec oméga 3.",
    contreIndications: "Traitement par AVK (surveillance INR), grossesse, allaitement."
  },
  resveratrol: {
    nom: "Resvératrol", emoji: "🍇", famille: "Polyphénol",
    categorie: "longevite", souventUtilise: "Antioxydant",
    description: "Polyphénol du raisin. Étudié pour ses effets cardio-protecteurs et anti-âge.",
    formes: "Trans-resvératrol (forme active), extrait de renouée du Japon ou de raisin.",
    posologie: "150 à 500 mg/jour de trans-resvératrol.",
    moment: "Le matin avec un repas contenant des matières grasses.",
    duree: "Cure de 3 mois, à renouveler.",
    interactions: "Effet fluidifiant : prudence avec anticoagulants. Substrat du CYP3A4 : prudence avec de nombreux médicaments.",
    contreIndications: "Cancers hormonodépendants, grossesse, allaitement, anticoagulants."
  },
  nmn: {
    nom: "NMN", emoji: "🧬", famille: "Précurseur NAD+",
    categorie: "longevite", souventUtilise: "Vieillissement",
    description: "Précurseur du NAD+, coenzyme central du métabolisme cellulaire et de la longévité.",
    formes: "Nicotinamide mononucléotide. Forme stabilisée, pureté > 99 %.",
    posologie: "250 à 1000 mg/jour. Données long terme encore limitées.",
    moment: "Le matin à jeun (mieux absorbé).",
    duree: "Cure de 3 mois minimum. Recul limité au-delà.",
    interactions: "Données limitées. Prudence avec traitements en cours.",
    contreIndications: "Cancers en cours, grossesse, allaitement. Données de sécurité encore incomplètes."
  },
  berberine: {
    nom: "Berbérine", emoji: "🟡", famille: "Alcaloïde végétal",
    categorie: "longevite", souventUtilise: "Glycémie",
    description: "Améliore la sensibilité à l'insuline. Souvent comparée aux médicaments antidiabétiques.",
    formes: "Extrait de berbéris ou hydrastis, standardisé à 95-97 % de berbérine.",
    posologie: "500 mg, 2 à 3 fois par jour (1000 à 1500 mg/jour total).",
    moment: "Juste avant ou au début des repas.",
    duree: "Cure de 8 à 12 semaines, fenêtres thérapeutiques recommandées.",
    interactions: "Inhibiteur du CYP3A4 : nombreuses interactions (statines, anticoagulants, immunosuppresseurs). Hypoglycémiant.",
    contreIndications: "Grossesse, allaitement, nouveau-né, traitement antidiabétique sans surveillance."
  },
  nac: {
    nom: "NAC (N-acétylcystéine)", emoji: "🛡️", famille: "Acide aminé dérivé",
    categorie: "longevite", souventUtilise: "Antioxydant",
    description: "Précurseur du glutathion, l'antioxydant majeur de l'organisme.",
    formes: "N-acétyl-cystéine pure, gélules ou poudre.",
    posologie: "600 à 1800 mg/jour, en 1 à 3 prises.",
    moment: "À distance des repas, ou pendant un repas si inconfort gastrique.",
    duree: "Cure de 1 à 3 mois.",
    interactions: "Diminue l'effet de la nitroglycérine. Synergie avec vitamine C et glutathion.",
    contreIndications: "Ulcère gastro-duodénal, asthme sévère (risque de bronchospasme), grossesse."
  }
};

// ---------- ICÔNES SVG SYMPTÔMES (style trait fin, moderne) -
const SYMPT_ICONS = {
  fatigue: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="15" height="8" rx="1.8"/><line x1="20" y1="11" x2="20" y2="13"/><line x1="5.5" y1="11.5" x2="5.5" y2="12.5"/></svg>`,
  sommeil: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/><circle cx="17" cy="6" r="0.6" fill="currentColor"/><circle cx="19" cy="9" r="0.4" fill="currentColor"/></svg>`,
  stress: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 13c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 18c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/></svg>`,
  digestion: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 1-5.5 16.1"/><path d="M12 7a5 5 0 1 1-3 9"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>`,
  ballonnements: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="14" r="4.5"/><circle cx="16.5" cy="8.5" r="2.7"/><circle cx="18" cy="16" r="1.6"/></svg>`,
  immunite: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M8.8 12l2.4 2.4 4-4"/></svg>`,
  concentration: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/></svg>`,
  sport: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1.5" y="9" width="2.5" height="6" rx="0.8"/><rect x="4" y="10.5" width="2.5" height="3" rx="0.6"/><line x1="6.5" y1="12" x2="17.5" y2="12"/><rect x="17.5" y="10.5" width="2.5" height="3" rx="0.6"/><rect x="20" y="9" width="2.5" height="6" rx="0.8"/></svg>`,
  recuperation: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a2 2 0 0 1 2-2h8v8"/><path d="M13 14h6a2 2 0 0 1 2 2v2"/><line x1="3" y1="18" x2="21" y2="18"/><line x1="3" y1="20" x2="3" y2="18"/><line x1="21" y1="20" x2="21" y2="18"/><rect x="5" y="11" width="3" height="2" rx="0.8"/></svg>`,
  peau: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><line x1="12" y1="2.5" x2="12" y2="5.5"/><line x1="12" y1="18.5" x2="12" y2="21.5"/><line x1="2.5" y1="12" x2="5.5" y2="12"/><line x1="18.5" y1="12" x2="21.5" y2="12"/><line x1="5.3" y1="5.3" x2="7.4" y2="7.4"/><line x1="16.6" y1="16.6" x2="18.7" y2="18.7"/><line x1="5.3" y1="18.7" x2="7.4" y2="16.6"/><line x1="16.6" y1="7.4" x2="18.7" y2="5.3"/></svg>`,
  cheveux: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3c-1 5 -1.5 10 1 18"/><path d="M11 3c-.5 6 -1 12 .5 18"/><path d="M17 3c.8 6 .3 12 -1 18"/></svg>`,
  articulations: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="6" r="2.6"/><path d="M10.2 8.2l-1.8 5.5"/><path d="M13.8 8.2l1.8 5.5"/><line x1="7" y1="17" x2="17" y2="17"/><circle cx="9.5" cy="17" r="1"/><circle cx="14.5" cy="17" r="1"/></svg>`
};

// ---------- JOURNAL DE RESSENTIS (4 axes 1-10) ---------------
const JOURNAL_AXES = [
  {
    key: "energie",
    nom: "Énergie",
    emoji: "🔋",
    color: "#C97A5D",
    bgSoft: "#F6E2D7",
    low: "Épuisée",
    mid: "Correcte",
    high: "Pleine d'énergie",
    question: "Mon niveau d'énergie aujourd'hui"
  },
  {
    key: "sommeil",
    nom: "Sommeil",
    emoji: "🌙",
    color: "#5B7CA9",
    bgSoft: "#E0E8F2",
    low: "Très perturbé",
    mid: "Moyen",
    high: "Profond, réparateur",
    question: "La qualité de mon dernier sommeil"
  },
  {
    key: "digestion",
    nom: "Digestion",
    emoji: "🍃",
    color: "#6B8B62",
    bgSoft: "#DDE5D9",
    low: "Très inconfortable",
    mid: "Correcte",
    high: "Légère et fluide",
    question: "Mon confort digestif aujourd'hui"
  },
  {
    key: "humeur",
    nom: "Humeur",
    emoji: "😊",
    color: "#C97A95",
    bgSoft: "#F6DCE2",
    low: "Au plus bas",
    mid: "Stable",
    high: "Lumineuse",
    question: "Mon humeur générale aujourd'hui"
  }
];

// ---------- SYMPTOMES + conseils directs --------------------
const SYMPTOMES = {
  fatigue: {
    nom: "Fatigue",
    emoji: "😴",
    intro: "La fatigue persistante a souvent une cause nutritionnelle identifiable : carence en fer (très fréquent chez la femme), en vitamine D ou en B12, manque de magnésium.",
    complements: [
      { key: "fer", pourquoi: "Le fer transporte l'oxygène. Une carence (ferritine basse) provoque une fatigue marquée, surtout chez la femme menstruée." },
      { key: "magnesium", pourquoi: "Indispensable à la production d'énergie cellulaire. Souvent insuffisant dans l'alimentation moderne." },
      { key: "vitamineD3", pourquoi: "Carence quasi systématique en hiver en France. Impact direct sur l'énergie et le moral." },
      { key: "vitamineB12", pourquoi: "Essentielle à la fabrication des globules rouges. Carence fréquente chez les végétariens et après 50 ans." },
      { key: "vitamineC", pourquoi: "Antioxydant tonifiant. Améliore l'absorption du fer." }
    ],
    conseil: "Avant tout : un bilan sanguin (ferritine, B12, vitamine D, TSH) permet d'identifier précisément la cause. Ne pas se supplémenter en fer à l'aveugle.",
    recettes: ["smoothie_epinards", "bowl_saumon", "porridge_avoine"]
  },
  sommeil: {
    nom: "Sommeil",
    emoji: "🌙",
    intro: "Difficultés à s'endormir ou réveils nocturnes : le magnésium et certaines plantes peuvent vraiment aider.",
    complements: [
      { key: "magnesium", pourquoi: "Effet relaxant musculaire et nerveux. La forme bisglycinate est la plus efficace pour le sommeil." },
      { key: "melatonine", pourquoi: "Hormone du sommeil, utile sur de courtes périodes pour resynchroniser le cycle." },
      { key: "ashwagandha", pourquoi: "Plante adaptogène qui réduit le cortisol (hormone du stress) et favorise l'endormissement." }
    ],
    conseil: "L'hygiène du sommeil prime : pas d'écran 1h avant, chambre fraîche (18°C), heures régulières. Les compléments sont un soutien, pas une solution miracle.",
    recettes: ["tisane_camomille", "porridge_avoine"]
  },
  stress: {
    nom: "Stress",
    emoji: "😰",
    intro: "Le stress chronique épuise les réserves de magnésium et perturbe le système nerveux.",
    complements: [
      { key: "magnesium", pourquoi: "Le stress fait fuir le magnésium dans les urines. Une supplémentation aide rapidement à retrouver le calme." },
      { key: "ashwagandha", pourquoi: "Réduit le cortisol et améliore la résilience au stress (études cliniques)." },
      { key: "vitamineB12", pourquoi: "Cofacteur du système nerveux et de l'humeur." }
    ],
    conseil: "Cohérence cardiaque (5 min, 3 fois/jour), marche en pleine nature, sommeil régulier : ces gestes ont un effet aussi fort que les compléments.",
    recettes: ["tisane_camomille", "energy_balls"]
  },
  digestion: {
    nom: "Digestion",
    emoji: "🌀",
    intro: "Le microbiote intestinal est central : quand il est déséquilibré, tout suit (digestion, immunité, humeur).",
    complements: [
      { key: "probiotiques", pourquoi: "Restaurer une flore intestinale équilibrée, surtout après antibiotiques ou stress." },
      { key: "curcuma", pourquoi: "Action anti-inflammatoire sur la muqueuse intestinale." }
    ],
    conseil: "Mâcher lentement, manger à heures régulières, éviter ultra-transformés et excès de sucre. Les aliments fermentés (kéfir, miso, kimchi) sont les meilleurs probiotiques naturels.",
    recettes: ["soupe_miso", "bowl_yaourt", "eau_infusee"]
  },
  ballonnements: {
    nom: "Ballonnements",
    emoji: "🎈",
    intro: "Souvent liés à un déséquilibre du microbiote, à des intolérances alimentaires ou à une mastication trop rapide.",
    complements: [
      { key: "probiotiques", pourquoi: "Rééquilibrer la flore intestinale réduit nettement les ballonnements en 2 à 4 semaines." },
      { key: "magnesium", pourquoi: "Détend les muscles digestifs et favorise le transit." }
    ],
    conseil: "Tester un régime pauvre en FODMAPs sur 2 semaines peut révéler une sensibilité. L'eau citronnée tiède le matin aide le transit.",
    recettes: ["soupe_miso", "eau_infusee", "tisane_camomille"]
  },
  immunite: {
    nom: "Immunité",
    emoji: "🛡️",
    intro: "Une immunité solide se construit toute l'année. Quelques nutriments clés font la différence en hiver.",
    complements: [
      { key: "vitamineD3", pourquoi: "Carence très fréquente en hiver et directement liée aux infections respiratoires." },
      { key: "vitamineC", pourquoi: "Soutient les globules blancs. Utile dès les premiers signes d'infection." },
      { key: "zinc", pourquoi: "Diminue la durée et la sévérité des rhumes (études validées)." },
      { key: "probiotiques", pourquoi: "70 % de l'immunité se joue dans l'intestin." }
    ],
    conseil: "Sommeil suffisant, alimentation colorée, peu de sucre raffiné. Les compléments potentialisent, ne remplacent pas l'hygiène de vie.",
    recettes: ["soupe_miso", "salade_poulet", "crumble_pommes"]
  },
  concentration: {
    nom: "Concentration",
    emoji: "🧠",
    intro: "Brouillard mental, difficulté à se concentrer : souvent un mélange de fatigue, de manque d'oméga 3 et de B12.",
    complements: [
      { key: "omega3", pourquoi: "Le cerveau est composé à 60 % de gras, dont une grande part d'oméga 3. Le DHA est essentiel aux neurones." },
      { key: "vitamineB12", pourquoi: "Cofacteur du système nerveux. Carence fréquente avec brouillard mental caractéristique." },
      { key: "magnesium", pourquoi: "Le stress et la concentration consomment du magnésium." },
      { key: "vitamineD3", pourquoi: "Récepteurs cérébraux nombreux. Son taux influence la cognition." }
    ],
    conseil: "Sommeil de 7-8h non négociable. Pauses régulières (technique Pomodoro). Hydratation : un cerveau déshydraté ralentit immédiatement.",
    recettes: ["bowl_saumon", "smoothie_epinards"]
  },
  sport: {
    nom: "Sport",
    emoji: "🏃‍♀️",
    intro: "L'activité physique intense augmente les besoins en certains nutriments. Bien se complémenter améliore la performance et limite les blessures.",
    complements: [
      { key: "magnesium", pourquoi: "Perdu par la transpiration. Évite les crampes et soutient la récupération." },
      { key: "bcaa", pourquoi: "Aide à la construction et à la récupération musculaire." },
      { key: "omega3", pourquoi: "Anti-inflammatoire naturel, soutient la récupération articulaire." },
      { key: "vitamineC", pourquoi: "Antioxydant essentiel face au stress oxydatif de l'effort." }
    ],
    conseil: "Hydratation pendant et après l'effort. Une vraie alimentation (vrais aliments) reste la base. Les compléments viennent ensuite.",
    recettes: ["energy_balls", "smoothie_epinards", "bowl_saumon"]
  },
  recuperation: {
    nom: "Récupération",
    emoji: "🛌",
    intro: "Après un effort, un stress ou une période de fatigue, le corps a besoin d'aide pour se réparer.",
    complements: [
      { key: "magnesium", pourquoi: "Détend les muscles et améliore la qualité du sommeil, indispensable à la récupération." },
      { key: "glutamine", pourquoi: "Acide aminé clé pour la réparation musculaire et la santé intestinale." },
      { key: "omega3", pourquoi: "Réduit l'inflammation post-effort." }
    ],
    conseil: "Le sommeil est LE pilier de la récupération. Pas de sommeil = pas de réparation, peu importe les compléments.",
    recettes: ["energy_balls", "porridge_avoine", "tisane_camomille"]
  },
  peau: {
    nom: "Peau",
    emoji: "✨",
    intro: "La peau reflète l'état intérieur : hydratation, sommeil, hormones et microbiote. Quelques nutriments font une vraie différence.",
    complements: [
      { key: "collagene", pourquoi: "Restaure la fermeté de la peau. Effets visibles à partir de 8 à 12 semaines." },
      { key: "omega3", pourquoi: "Anti-inflammatoire et hydratant de l'intérieur." },
      { key: "zinc", pourquoi: "Régule la production de sébum, utile pour les peaux à imperfections." },
      { key: "vitamineC", pourquoi: "Cofacteur de la synthèse du collagène. Antioxydant qui protège de l'oxydation cutanée." }
    ],
    conseil: "Boire 1,5 L d'eau, dormir 7-8h, limiter le sucre et l'alcool. Une bonne crème solaire 365 jours/an reste le meilleur anti-âge.",
    recettes: ["bowl_yaourt", "salade_poulet"]
  },
  cheveux: {
    nom: "Cheveux",
    emoji: "💇‍♀️",
    intro: "Cheveux ternes, chute, ongles cassants : souvent un signe de carence en fer, zinc ou biotine.",
    complements: [
      { key: "biotine", pourquoi: "La vitamine de référence pour la repousse et la solidité des cheveux et des ongles." },
      { key: "zinc", pourquoi: "Indispensable à la kératine. Carence = chute capillaire." },
      { key: "fer", pourquoi: "Une ferritine basse provoque une chute diffuse. À vérifier par prise de sang." },
      { key: "collagene", pourquoi: "Apporte les acides aminés nécessaires à la fibre capillaire." }
    ],
    conseil: "Une chute de cheveux installée justifie un bilan sanguin (ferritine, TSH, vitamine D). Pas de produit miracle sans cause identifiée.",
    recettes: ["salade_poulet", "bowl_saumon"]
  },
  articulations: {
    nom: "Articulations",
    emoji: "🦵",
    intro: "Douleurs, raideurs articulaires : l'inflammation chronique en est souvent la cause. Plusieurs compléments ont des effets validés.",
    complements: [
      { key: "curcuma", pourquoi: "Anti-inflammatoire naturel comparable, à dose suffisante, à certains anti-inflammatoires classiques." },
      { key: "omega3", pourquoi: "Réduit l'inflammation systémique. Effet net sur les douleurs articulaires." },
      { key: "collagene", pourquoi: "Apporte les acides aminés du cartilage." },
      { key: "vitamineD3", pourquoi: "Sa carence est liée à de nombreuses douleurs musculo-squelettiques." }
    ],
    conseil: "Mouvement quotidien (même léger), réduction des aliments pro-inflammatoires (sucre, ultra-transformés, alcool). En cas de douleur persistante : avis médical.",
    recettes: ["curry_lentilles", "golden_latte"]
  }
};

// ---------- RECETTES ----------------------------------------
const RECETTES = {
  // ===== SALÉES (4) =====
  bowl_saumon: {
    nom: "Bowl saumon, quinoa, avocat",
    emoji: "🥗",
    type: "salee",
    temps: "15 min",
    besoin: "Énergie, concentration",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "1 pavé de saumon (120 g)",
      "80 g de quinoa cru",
      "1/2 avocat",
      "1 grosse poignée d'épinards frais",
      "1 cs de graines de courge",
      "1/2 citron, huile d'olive, sel, poivre"
    ],
    etapes: [
      "Cuire le quinoa 10 min dans 2 fois son volume d'eau salée.",
      "Pendant ce temps, cuire le saumon à la poêle 3 min de chaque côté.",
      "Dans un bowl, disposer le quinoa, les épinards, l'avocat tranché, le saumon émietté.",
      "Parsemer de graines de courge, arroser de citron et d'huile d'olive."
    ],
    apports: "Oméga 3 (saumon), Fer + Magnésium (épinards), B12, bons gras (avocat)."
  },
  soupe_miso: {
    nom: "Soupe miso aux épinards",
    emoji: "🍲",
    type: "salee",
    temps: "10 min",
    besoin: "Digestion, immunité",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "1 cs de pâte miso non pasteurisée",
      "100 g de tofu soyeux en cubes",
      "1 poignée d'épinards frais",
      "2 oignons nouveaux",
      "500 ml d'eau",
      "Quelques gouttes de sauce soja"
    ],
    etapes: [
      "Chauffer l'eau sans bouillir (max 70°C pour préserver les probiotiques du miso).",
      "Délayer la pâte miso dans un peu d'eau chaude, puis verser dans la casserole.",
      "Ajouter tofu, épinards et oignons émincés.",
      "Servir immédiatement, ajouter un trait de sauce soja."
    ],
    apports: "Probiotiques (miso non pasteurisé), Fer, Magnésium, légèreté digestive."
  },
  curry_lentilles: {
    nom: "Curry de lentilles corail au curcuma",
    emoji: "🍛",
    type: "salee",
    temps: "20 min",
    besoin: "Articulations, anti-inflammatoire",
    image: "https://images.unsplash.com/photo-1604152135912-04a022e23696?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "150 g de lentilles corail",
      "200 ml de lait de coco",
      "1 cc de curcuma + 1 pincée de poivre noir",
      "1 cc de gingembre frais râpé",
      "1 oignon, 2 gousses d'ail",
      "2 tomates, 1 cs d'huile d'olive"
    ],
    etapes: [
      "Faire revenir oignon, ail, gingembre dans l'huile 2 min.",
      "Ajouter curcuma, poivre, tomates en dés. Cuire 3 min.",
      "Ajouter lentilles + 400 ml d'eau. Cuire 12 min à feu doux.",
      "Verser le lait de coco, mélanger, laisser mijoter 2 min."
    ],
    apports: "Curcumine (renforcée par le poivre noir), fer végétal, fibres, anti-inflammatoire puissant."
  },
  salade_poulet: {
    nom: "Salade poulet, roquette, graines de courge",
    emoji: "🥬",
    type: "salee",
    temps: "10 min",
    besoin: "Immunité, peau, cheveux",
    image: "https://images.unsplash.com/photo-1551248429-40975aa4de74?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "100 g de poulet rôti ou grillé",
      "Une belle poignée de roquette",
      "Une dizaine de tomates cerises",
      "30 g de graines de courge",
      "Huile d'olive, vinaigre balsamique, sel"
    ],
    etapes: [
      "Disposer roquette et tomates coupées en deux dans un saladier.",
      "Ajouter le poulet émincé tiède ou froid.",
      "Parsemer généreusement de graines de courge.",
      "Assaisonner d'huile d'olive et de balsamique."
    ],
    apports: "Zinc (graines de courge), protéines complètes, antioxydants, fer."
  },
  bowl_bouddha: {
    nom: "Bowl bouddha pois chiches & patate douce",
    emoji: "🍠",
    type: "salee",
    temps: "25 min",
    besoin: "Fer végétal, satiété",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "1 patate douce moyenne",
      "1 boîte de pois chiches égouttés (240 g)",
      "60 g de quinoa cru",
      "1/2 avocat",
      "Une poignée de jeunes pousses (épinards, roquette)",
      "1 cs de tahin + 1/2 citron + 1 cs d'eau (sauce)",
      "1 cc de cumin, paprika, huile d'olive, sel"
    ],
    etapes: [
      "Préchauffer le four à 200°C. Couper la patate douce en cubes, mélanger avec huile, cumin, paprika et sel. Enfourner 20 min.",
      "Cuire le quinoa 10 min dans 2 fois son volume d'eau salée.",
      "Faire revenir les pois chiches 5 min à la poêle pour qu'ils soient légèrement croustillants.",
      "Mélanger tahin + citron + eau pour la sauce.",
      "Composer le bowl : quinoa, patate douce, pois chiches, avocat, jeunes pousses. Napper de sauce."
    ],
    apports: "Fer végétal (pois chiches, épinards) + vitamine C (citron) pour booster l'absorption. Fibres, protéines végétales complètes, bêta-carotène."
  },

  // ===== SUCRÉES (5) =====
  porridge_avoine: {
    nom: "Porridge avoine, banane, chia",
    emoji: "🥣",
    type: "sucree",
    temps: "5 min",
    besoin: "Énergie matinale, sommeil",
    image: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "50 g de flocons d'avoine",
      "200 ml de lait végétal (avoine, amande)",
      "1 banane mûre",
      "1 cs de graines de chia",
      "1/2 cc de cannelle",
      "1 cc de miel (facultatif)"
    ],
    etapes: [
      "Faire chauffer le lait, ajouter les flocons d'avoine.",
      "Cuire 3-4 min à feu doux en remuant.",
      "Hors du feu, ajouter chia et cannelle.",
      "Servir avec la banane en rondelles et un filet de miel."
    ],
    apports: "Magnésium (avoine, chia), tryptophane (banane) → favorise un sommeil de qualité le soir."
  },
  bowl_yaourt: {
    nom: "Bowl yaourt, myrtilles, lin",
    emoji: "🫐",
    type: "sucree",
    temps: "5 min",
    besoin: "Peau, digestion",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "1 yaourt grec nature (ou skyr)",
      "Une grosse poignée de myrtilles fraîches ou surgelées",
      "1 cs de graines de lin moulues",
      "1 cs de granola maison",
      "1 cc de miel"
    ],
    etapes: [
      "Verser le yaourt dans un bowl.",
      "Ajouter les myrtilles dessus.",
      "Parsemer de graines de lin moulues et de granola.",
      "Arroser d'un trait de miel."
    ],
    apports: "Probiotiques (yaourt), antioxydants puissants (myrtilles), oméga 3 végétal (lin)."
  },
  energy_balls: {
    nom: "Energy balls dattes-cacao-amandes",
    emoji: "🍫",
    type: "sucree",
    temps: "15 min (pour 8 balls)",
    besoin: "Sport, récupération",
    image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "10 dattes Medjool dénoyautées",
      "100 g d'amandes (ou noix de cajou)",
      "2 cs de cacao non sucré",
      "1 cs d'huile de coco",
      "1 pincée de fleur de sel"
    ],
    etapes: [
      "Mixer les amandes en poudre grossière.",
      "Ajouter les dattes, le cacao, l'huile de coco, le sel. Mixer jusqu'à pâte homogène.",
      "Former 8 petites boules avec les mains humides.",
      "Réserver 30 min au frais avant dégustation."
    ],
    apports: "Magnésium (cacao, amandes), glucides naturels (dattes) → parfait avant ou après l'effort."
  },
  crumble_pommes: {
    nom: "Crumble pommes-avoine",
    emoji: "🍎",
    type: "sucree",
    temps: "25 min",
    besoin: "Douceur du soir, immunité",
    image: "https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "3 pommes",
      "80 g de flocons d'avoine",
      "50 g de beurre fondu (ou huile de coco)",
      "40 g de sucre roux ou sirop d'érable",
      "1 cc de cannelle"
    ],
    etapes: [
      "Préchauffer le four à 180°C.",
      "Couper les pommes en dés, répartir dans un plat.",
      "Mélanger flocons + beurre + sucre + cannelle, émietter sur les pommes.",
      "Cuire 25 min jusqu'à ce que le dessus soit doré."
    ],
    apports: "Fibres, pectine (pommes), vitamine C, glucides lents (avoine) — un dessert doux pour le soir."
  },
  pancakes_banane: {
    nom: "Pancakes banane-avoine (sans gluten)",
    emoji: "🥞",
    type: "sucree",
    temps: "10 min",
    besoin: "Énergie matinale, sport",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "2 bananes bien mûres",
      "2 œufs",
      "60 g de flocons d'avoine mixés en farine",
      "1/2 cc de cannelle",
      "1 cc d'huile de coco (pour la poêle)",
      "Pour servir : sirop d'érable, fruits rouges"
    ],
    etapes: [
      "Écraser les bananes à la fourchette dans un saladier.",
      "Ajouter les œufs, fouetter. Incorporer la farine d'avoine et la cannelle.",
      "Chauffer une poêle avec un peu d'huile de coco.",
      "Verser des petites louches de pâte, cuire 2 min de chaque côté.",
      "Servir avec un filet de sirop d'érable et des fruits rouges."
    ],
    apports: "Glucides lents (avoine) + potassium (banane) + protéines (œufs). Parfait avant le sport ou après une nuit courte."
  },

  // ===== BOISSONS (5) =====
  golden_latte: {
    nom: "Golden latte curcuma-gingembre",
    emoji: "🟡",
    type: "boisson",
    temps: "5 min",
    besoin: "Articulations, anti-inflammatoire",
    image: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "200 ml de lait végétal (coco, amande)",
      "1 cc de curcuma en poudre",
      "1/2 cc de gingembre en poudre",
      "1 pincée de poivre noir (essentielle !)",
      "1 cc de miel ou sirop d'érable"
    ],
    etapes: [
      "Faire chauffer le lait à feu doux (sans bouillir).",
      "Ajouter curcuma, gingembre et poivre. Fouetter.",
      "Sucrer avec le miel.",
      "Servir dans une grande tasse."
    ],
    apports: "Curcumine + pipérine = absorption x20. Anti-inflammatoire puissant pour les articulations."
  },
  tisane_camomille: {
    nom: "Tisane camomille-mélisse",
    emoji: "🌼",
    type: "boisson",
    temps: "5 min",
    besoin: "Sommeil, stress",
    image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "1 cs de fleurs de camomille séchées",
      "1 cs de feuilles de mélisse séchées",
      "250 ml d'eau frémissante",
      "1 cc de miel (facultatif)"
    ],
    etapes: [
      "Verser l'eau frémissante sur les plantes.",
      "Couvrir et laisser infuser 7 à 10 min.",
      "Filtrer.",
      "Ajouter le miel et boire 30 min avant le coucher."
    ],
    apports: "Effet apaisant prouvé. Idéale pour préparer le corps au sommeil."
  },
  smoothie_epinards: {
    nom: "Smoothie épinards-banane-spiruline",
    emoji: "💚",
    type: "boisson",
    temps: "5 min",
    besoin: "Fatigue, énergie",
    image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "1 banane",
      "1 belle poignée d'épinards frais",
      "1 cc de spiruline en poudre",
      "200 ml de lait d'amande",
      "1 datte dénoyautée"
    ],
    etapes: [
      "Mettre tous les ingrédients dans un blender.",
      "Mixer 1 minute jusqu'à consistance lisse.",
      "Boire immédiatement (le fer s'oxyde rapidement)."
    ],
    apports: "Fer végétal, magnésium, B12 partielle, énergie naturelle sans pic glycémique."
  },
  eau_infusee: {
    nom: "Eau infusée citron-gingembre-menthe",
    emoji: "🍋",
    type: "boisson",
    temps: "5 min",
    besoin: "Digestion, hydratation",
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "1 L d'eau fraîche",
      "1/2 citron bio en rondelles",
      "3 cm de gingembre frais en lamelles",
      "Quelques feuilles de menthe fraîche"
    ],
    etapes: [
      "Mettre tous les ingrédients dans une carafe.",
      "Laisser infuser 1 à 2h au réfrigérateur.",
      "Boire tout au long de la journée.",
      "Peut être réutilisée 2 jours."
    ],
    apports: "Hydratation, stimulation douce de la digestion, antioxydants. Très peu calorique."
  },
  matcha_latte: {
    nom: "Matcha latte amande-miel",
    emoji: "🍵",
    type: "boisson",
    temps: "5 min",
    besoin: "Focus, antioxydants",
    image: "https://images.unsplash.com/photo-1536013455634-9c9a05d6bbf3?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "1 cc de matcha en poudre (qualité culinaire ou cérémoniale)",
      "60 ml d'eau chaude (max 80°C, surtout pas bouillante)",
      "150 ml de lait d'amande chaud",
      "1 cc de miel"
    ],
    etapes: [
      "Tamiser le matcha dans un bol pour éviter les grumeaux.",
      "Verser l'eau chaude (pas bouillante) et fouetter en zigzag jusqu'à mousse.",
      "Chauffer le lait d'amande, le faire mousser si possible.",
      "Verser le lait mousseux par-dessus le matcha. Sucrer au miel."
    ],
    apports: "L-théanine + caféine douce du matcha = concentration sans pic ni descente. Très riche en antioxydants (catéchines)."
  },

  // ===== SALÉES (8 nouvelles) =====
  poke_saumon: {
    nom: "Poke bowl saumon-mangue-edamame",
    emoji: "🍣",
    type: "salee",
    temps: "15 min",
    besoin: "Oméga 3, peau, vitamine C",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "120 g de saumon cru ultra-frais (qualité sashimi)",
      "80 g de riz à sushi cuit",
      "1/2 mangue mûre en cubes",
      "60 g d'edamame décortiqués",
      "1/2 avocat",
      "1 cs de sauce soja + 1 cc de sésame + 1 cc d'huile de sésame",
      "1 cc de graines de sésame noir, oignon nouveau"
    ],
    etapes: [
      "Détailler le saumon en cubes d'1,5 cm, le mariner 5 min dans la sauce soja + huile de sésame.",
      "Dans un bowl, disposer le riz tiède, puis le saumon, la mangue, l'edamame, l'avocat.",
      "Parsemer de graines de sésame, oignon nouveau émincé.",
      "Servir aussitôt avec un peu de wasabi à part."
    ],
    apports: "Oméga 3 EPA/DHA (saumon), vitamine C (mangue) qui booste l'absorption du fer, protéines végétales (edamame), bons gras (avocat)."
  },
  buddha_tempeh: {
    nom: "Buddha bowl tempeh-grenade-tahin",
    emoji: "🥗",
    type: "salee",
    temps: "20 min",
    besoin: "Fer végétal, B12, énergie",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "150 g de tempeh fumé",
      "60 g de quinoa rouge",
      "1 belle poignée de roquette",
      "1/2 betterave cuite en lamelles",
      "30 g de grenade",
      "1/2 avocat",
      "Sauce : 1 cs de tahin + 1/2 citron + 1 cs d'eau tiède + 1 pincée de cumin"
    ],
    etapes: [
      "Cuire le quinoa 12 min dans l'eau salée.",
      "Trancher le tempeh, le faire dorer 4 min de chaque côté à la poêle avec 1 cs de sauce soja.",
      "Dans un bowl, disposer quinoa, roquette, betterave, avocat, tempeh tiède.",
      "Parsemer de grenade. Napper de sauce tahin-citron."
    ],
    apports: "Fer végétal (tempeh, quinoa) + vitamine C (grenade) = absorption optimale. B12 partielle (tempeh fermenté), magnésium, fibres."
  },
  oeufs_avocat_saumon: {
    nom: "Œufs brouillés crémeux, avocat & saumon fumé",
    emoji: "🍳",
    type: "salee",
    temps: "10 min",
    besoin: "Choline, oméga 3, satiété",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "3 œufs frais",
      "60 g de saumon fumé sauvage",
      "1/2 avocat",
      "1 cs de fromage frais ou skyr",
      "Ciboulette, poivre, pincée de sel",
      "1 tranche de pain au levain (sans gluten possible)"
    ],
    etapes: [
      "Battre les œufs avec le fromage frais et un peu de poivre.",
      "Cuire à feu doux en remuant constamment, 3-4 min, jusqu'à crémeux (pas sec !).",
      "Servir sur le pain toasté, ajouter le saumon fumé en lamelles et l'avocat tranché.",
      "Parsemer de ciboulette."
    ],
    apports: "Choline (œufs) pour la mémoire, oméga 3 (saumon), bons gras (avocat). Parfait petit-déj salé ou brunch."
  },
  saumon_teriyaki: {
    nom: "Saumon teriyaki, riz noir, brocolis vapeur",
    emoji: "🥢",
    type: "salee",
    temps: "20 min",
    besoin: "Oméga 3, magnésium, sommeil",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "1 pavé de saumon (130 g)",
      "60 g de riz noir (ou riz complet)",
      "1 petit brocoli en bouquets",
      "Sauce teriyaki : 2 cs sauce soja, 1 cs mirin, 1 cc miel, 1 cc gingembre râpé",
      "1 cc de graines de sésame, oignon nouveau"
    ],
    etapes: [
      "Cuire le riz noir 25-30 min dans l'eau salée. Le démarrer en avance.",
      "Cuire les brocolis 5 min à la vapeur, ils doivent rester croquants.",
      "Mélanger les ingrédients de la sauce teriyaki dans un petit bol.",
      "Cuire le saumon 3 min côté peau, retourner, verser la sauce et laisser caraméliser 2 min.",
      "Dresser : riz, brocoli, saumon nappé de sauce. Parsemer sésame + oignon nouveau."
    ],
    apports: "Oméga 3 (saumon), magnésium (riz noir, brocoli), vitamine K, antioxydants (anthocyanes du riz noir)."
  },
  veloute_butternut: {
    nom: "Velouté butternut, gingembre, lait de coco",
    emoji: "🍲",
    type: "salee",
    temps: "30 min",
    besoin: "Immunité, peau, anti-inflammatoire",
    image: "https://images.unsplash.com/photo-1547308283-b941ec129e10?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "500 g de courge butternut épluchée en cubes",
      "1 oignon, 2 gousses d'ail",
      "3 cm de gingembre frais",
      "1 cc de curcuma",
      "200 ml de lait de coco",
      "500 ml de bouillon de volaille ou légumes",
      "1 pincée de poivre noir, sel, huile d'olive"
    ],
    etapes: [
      "Faire revenir oignon + ail + gingembre dans l'huile 3 min.",
      "Ajouter butternut, curcuma, poivre. Mouiller avec le bouillon. Cuire 20 min.",
      "Mixer finement, ajouter le lait de coco, rectifier le sel.",
      "Servir avec quelques graines de courge grillées et un filet d'huile d'olive."
    ],
    apports: "Bêta-carotène (butternut) → vitamine A, curcumine + pipérine + gras du lait coco = absorption maximale, anti-inflammatoire."
  },
  wrap_houmous: {
    nom: "Wrap houmous, roquette, betterave rôtie",
    emoji: "🌯",
    type: "salee",
    temps: "10 min",
    besoin: "Fer végétal, fibres",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "1 grande tortilla complète (ou wrap sans gluten)",
      "3 cs de houmous maison ou bio",
      "1 betterave cuite en fines lamelles",
      "Une poignée de roquette",
      "30 g de feta émiettée",
      "Quelques graines de courge",
      "1 filet de citron"
    ],
    etapes: [
      "Réchauffer brièvement la tortilla 30 sec à la poêle sèche.",
      "Tartiner généreusement de houmous.",
      "Disposer la betterave, la roquette, la feta, les graines.",
      "Arroser de citron. Rouler serré et couper en deux en biais."
    ],
    apports: "Fer végétal (pois chiches, betterave) + vitamine C (citron, roquette) = duo gagnant. Fibres, calcium (feta), zinc (graines)."
  },
  tartare_saumon: {
    nom: "Tartare saumon-avocat, sésame noir & cébette",
    emoji: "🥑",
    type: "salee",
    temps: "10 min",
    besoin: "Oméga 3, peau, énergie",
    image: "https://images.unsplash.com/photo-1580959375944-abd7e991f971?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "180 g de saumon ultra-frais qualité sashimi",
      "1 avocat mûr",
      "2 cébettes (oignons nouveaux)",
      "1 cs d'huile de sésame",
      "1 cs de sauce soja",
      "1 cc de sésame noir",
      "1 trait de citron vert"
    ],
    etapes: [
      "Couper le saumon au couteau en très petits cubes (3-4 mm).",
      "Couper l'avocat en cubes de même taille.",
      "Mélanger délicatement saumon, avocat, cébette émincée, sauce soja, huile sésame.",
      "Dresser à l'aide d'un cercle. Parsemer de sésame noir et zester un peu de citron vert."
    ],
    apports: "Oméga 3 EPA/DHA (saumon cru = forme la plus assimilable), bons gras mono-insaturés (avocat), antioxydants."
  },
  lasagnes_courgettes: {
    nom: "Lasagnes courgettes-ricotta-épinards",
    emoji: "🥬",
    type: "salee",
    temps: "45 min",
    besoin: "Calcium, fer, magnésium",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "2 courgettes en tagliatelles (à l'économe)",
      "250 g d'épinards frais",
      "250 g de ricotta",
      "1 œuf",
      "50 g de parmesan râpé",
      "2 gousses d'ail, basilic frais, muscade",
      "200 ml de coulis de tomates",
      "Huile d'olive, sel, poivre"
    ],
    etapes: [
      "Préchauffer le four à 180°C.",
      "Faire tomber les épinards 2 min dans une poêle avec ail + un filet d'huile.",
      "Mélanger ricotta + œuf + parmesan + muscade + épinards refroidis.",
      "Dans un plat, alterner : coulis, tagliatelles de courgette, mélange ricotta. Répéter 3 fois. Terminer par parmesan.",
      "Cuire 30 min jusqu'à dorure. Laisser reposer 5 min avant de servir."
    ],
    apports: "Calcium (ricotta, parmesan), fer + magnésium (épinards), pas de gluten, ultra digeste."
  },

  // ===== SUCRÉES (5 nouvelles) =====
  acai_bowl: {
    nom: "Açaï bowl maison, banane & granola",
    emoji: "🍓",
    type: "sucree",
    temps: "10 min",
    besoin: "Antioxydants, énergie matinale",
    image: "https://images.unsplash.com/photo-1623428454614-a8aa3b3ce14e?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "100 g de pulpe d'açaï surgelée (en sachet bio)",
      "1 banane congelée",
      "60 ml de lait d'amande",
      "Toppings : 1/2 banane fraîche, fraises, granola, noix de coco râpée, graines de chia, 1 cc de beurre d'amande"
    ],
    etapes: [
      "Mixer açaï surgelé + banane congelée + lait d'amande jusqu'à consistance épaisse de sorbet.",
      "Verser dans un bol froid.",
      "Disposer les toppings en lignes nettes : fruits, granola, coco, graines, beurre d'amande.",
      "Manger immédiatement à la cuillère."
    ],
    apports: "Antioxydants puissants (anthocyanes de l'açaï), fibres, oméga 3 végétal (chia), magnésium (cacao du granola). Le petit-déj instagrammable par excellence."
  },
  smoothie_pitaya: {
    nom: "Smoothie bowl pitaya-banane-granola",
    emoji: "🌸",
    type: "sucree",
    temps: "10 min",
    besoin: "Antioxydants, hydratation, peau",
    image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "100 g de pitaya rose (fruit du dragon) surgelé",
      "1 banane congelée",
      "80 ml de lait de coco",
      "1 cc de jus de citron",
      "Toppings : kiwi, banane, myrtilles, granola, noix de coco, fleur comestible"
    ],
    etapes: [
      "Mixer pitaya + banane + lait de coco + citron jusqu'à texture épaisse rose vibrant.",
      "Verser dans un bol froid.",
      "Disposer les fruits, granola et coco en motif soigné.",
      "Servir tout de suite avant que ça ne fonde."
    ],
    apports: "Vitamine C, bétalaïnes (pigment rose antioxydant), fibres, magnésium. Couleur naturelle 100 % sans colorant."
  },
  chia_pudding_mangue: {
    nom: "Chia pudding lait de coco, mangue",
    emoji: "🥥",
    type: "sucree",
    temps: "5 min (+ 4h repos)",
    besoin: "Oméga 3 végétal, sommeil, satiété",
    image: "https://images.unsplash.com/photo-1542691457-cbe4df041eb2?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "3 cs de graines de chia",
      "200 ml de lait de coco (ou amande)",
      "1 cc de sirop d'érable",
      "1/2 cc d'extrait de vanille",
      "1/2 mangue en cubes",
      "Quelques copeaux de noix de coco"
    ],
    etapes: [
      "Mélanger chia + lait + sirop + vanille dans un bocal.",
      "Bien remuer puis remuer à nouveau 10 min après (pour éviter les paquets).",
      "Laisser au frais minimum 4 h, idéalement toute la nuit.",
      "Servir avec la mangue en cubes et les copeaux de coco."
    ],
    apports: "Oméga 3 ALA (chia), magnésium, calcium, fibres rassasiantes. Petit-déj préparé la veille en 2 min."
  },
  banana_bread: {
    nom: "Banana bread aux noix, sans sucre",
    emoji: "🍌",
    type: "sucree",
    temps: "1 h",
    besoin: "Potassium, énergie, magnésium",
    image: "https://images.unsplash.com/photo-1605478719842-d9d2a3a4e3ec?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "3 bananes très mûres",
      "2 œufs",
      "100 g de farine d'épeautre (ou semi-complète)",
      "60 g de poudre d'amande",
      "3 cs de purée d'amande",
      "1 cc de levure chimique, 1 cc de cannelle",
      "60 g de cerneaux de noix concassés",
      "1 cs de sirop d'érable (optionnel)"
    ],
    etapes: [
      "Préchauffer le four à 170°C. Beurrer un moule à cake.",
      "Écraser les bananes, ajouter œufs + purée d'amande + sirop. Mélanger.",
      "Incorporer farine + poudre d'amande + levure + cannelle.",
      "Ajouter les noix. Verser dans le moule.",
      "Cuire 50 min. Vérifier la cuisson à la lame de couteau."
    ],
    apports: "Potassium (banane), magnésium + oméga 3 ALA (noix), fibres. Pas de sucre raffiné — la banane mûre suffit."
  },
  tiramisu_proteine: {
    nom: "Tiramisu protéiné fraises-yaourt grec",
    emoji: "🍓",
    type: "sucree",
    temps: "15 min (+ 2 h frais)",
    besoin: "Protéines, calcium, récupération",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "300 g de yaourt grec 0 %",
      "100 g de mascarpone",
      "2 cs de sirop d'érable",
      "1/2 cc d'extrait de vanille",
      "200 g de fraises",
      "8 biscuits cuillère (ou sablés sans sucre)",
      "Café noir tiède"
    ],
    etapes: [
      "Fouetter yaourt grec + mascarpone + sirop + vanille jusqu'à crème lisse.",
      "Couper les fraises en lamelles.",
      "Tremper rapidement les biscuits dans le café et disposer au fond des verrines.",
      "Alterner crème et fraises. Terminer par une couche de crème + fraises.",
      "Réserver minimum 2 h au frais avant dégustation."
    ],
    apports: "Protéines complètes (yaourt grec), calcium, vitamine C (fraises). Dessert post-entraînement ou douceur du soir riche en protéines."
  },

  // ===== BOISSONS (5 nouvelles) =====
  bouillon_collagene: {
    nom: "Bouillon de poule maison gingembre-thym",
    emoji: "🍵",
    type: "boisson",
    temps: "3 h (mijotage)",
    besoin: "Articulations, immunité, intestin",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "1 carcasse de poulet fermier (ou ailes/cous)",
      "2 carottes, 1 oignon, 2 branches de céleri",
      "3 cm de gingembre, 2 gousses d'ail",
      "Thym, laurier, persil",
      "1 cs de vinaigre de cidre (essentiel pour extraire le collagène)",
      "Eau froide à hauteur, sel, poivre"
    ],
    etapes: [
      "Mettre la carcasse dans une grande marmite, couvrir d'eau froide.",
      "Ajouter vinaigre, attendre 20 min (le vinaigre commence à extraire le collagène des os).",
      "Ajouter légumes coupés, gingembre, ail, herbes.",
      "Porter à frémissement, écumer, puis cuire 3 h à très petit feu.",
      "Filtrer. Conserver 5 jours au frais ou congeler en portions."
    ],
    apports: "Collagène, glycine, glutamine (intestin), zinc, sélénium. La boisson confort des athlètes et des hivers fragiles."
  },
  kombucha_gingembre: {
    nom: "Kombucha gingembre-citron (deuxième fermentation)",
    emoji: "🫧",
    type: "boisson",
    temps: "10 min (+ 3 j fermentation)",
    besoin: "Probiotiques, digestion",
    image: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "1 L de kombucha nature (déjà fermenté ou acheté bio)",
      "3 cm de gingembre frais en lamelles",
      "Zeste d'1/2 citron bio",
      "1 cc de miel (nourrit la 2ème fermentation pour les bulles)"
    ],
    etapes: [
      "Verser le kombucha dans une bouteille en verre épais (avec joint).",
      "Ajouter gingembre + zeste + miel.",
      "Refermer hermétiquement. Laisser 2 à 3 jours à température ambiante.",
      "Filtrer, mettre au frais 24 h.",
      "Ouvrir doucement, ça pétille fort !"
    ],
    apports: "Probiotiques naturels, polyphénols du thé, acide acétique. Soutien digestif après les repas riches."
  },
  matcha_chai: {
    nom: "Chaï latte épices, lait d'avoine",
    emoji: "🌰",
    type: "boisson",
    temps: "10 min",
    besoin: "Anti-inflammatoire, digestion, focus",
    image: "https://images.unsplash.com/photo-1536013455634-9c9a05d6bbf3?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "250 ml de lait d'avoine",
      "1 sachet de thé noir ou 1 cc de thé en vrac",
      "3 capsules de cardamome écrasées",
      "1 bâton de cannelle",
      "3 clous de girofle",
      "2 grains de poivre noir",
      "3 cm de gingembre frais",
      "1 cc de miel ou sirop d'érable"
    ],
    etapes: [
      "Dans une petite casserole, écraser légèrement les épices au pilon.",
      "Ajouter le lait, porter à frémissement à feu doux.",
      "Couper le feu, ajouter le thé. Couvrir, infuser 5 min.",
      "Filtrer dans une tasse. Sucrer au miel."
    ],
    apports: "Polyphénols (thé), curcumine (option avec ½ cc de curcuma), gingérol anti-nausée. Boisson cocooning de fin d'automne."
  },
  detox_concombre: {
    nom: "Jus vert détox concombre-pomme-menthe",
    emoji: "🥒",
    type: "boisson",
    temps: "5 min",
    besoin: "Hydratation, digestion, peau",
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "1 concombre",
      "2 pommes vertes",
      "1 poignée de feuilles de menthe",
      "1/2 citron",
      "1 cm de gingembre",
      "200 ml d'eau de coco (optionnel)"
    ],
    etapes: [
      "Passer concombre + pommes + gingembre à l'extracteur de jus (ou mixer puis filtrer).",
      "Ajouter le jus de citron et la menthe ciselée.",
      "Allonger avec l'eau de coco pour plus de fraîcheur électrolytique.",
      "Boire dans les 20 minutes (les nutriments s'oxydent rapidement)."
    ],
    apports: "Hydratation, silice (concombre, peau), pectine (pomme), magnésium et potassium (eau coco). Frais et alcalinisant."
  },
  ashwagandha_latte: {
    nom: "Latte ashwagandha-cannelle, lait de coco",
    emoji: "🌙",
    type: "boisson",
    temps: "5 min",
    besoin: "Stress, sommeil, équilibre hormonal",
    image: "https://images.unsplash.com/photo-1605478719842-d9d2a3a4e3ec?w=900&q=80&auto=format&fit=crop",
    ingredients: [
      "250 ml de lait de coco (ou avoine)",
      "1/2 cc d'ashwagandha en poudre (qualité KSM-66 idéale)",
      "1/2 cc de cannelle",
      "1 pincée de cardamome",
      "1 cc de miel ou sirop d'érable",
      "1 pincée de fleur de sel"
    ],
    etapes: [
      "Chauffer doucement le lait sans bouillir (max 70°C).",
      "Fouetter avec ashwagandha + cannelle + cardamome + sel.",
      "Sucrer au miel.",
      "Boire tiède, idéalement 1 h avant le coucher."
    ],
    apports: "Ashwagandha (adaptogène, réduction du cortisol démontrée), cannelle (glycémie stable), magnésium du cacao optionnel. Le rituel du soir anti-stress."
  },
};

// Exports navigateur
if (typeof window !== 'undefined') {
  window.COMPLEMENTS = COMPLEMENTS;
  window.SYMPTOMES = SYMPTOMES;
  window.RECETTES = RECETTES;
}
