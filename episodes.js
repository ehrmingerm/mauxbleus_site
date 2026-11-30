/*
  Les Maux Bleus — données des épisodes
  ------------------------------------------------------------
  Pour ajouter ou compléter un épisode, modifiez seulement ce fichier.

  Champs :
  - slug         identifiant court, sans espace ni accent (sert à l'adresse et à la transcription)
  - titre, theme titre de l'épisode et sujet abordé
  - type         "temoignage", "rencontre", "serie" ou "horsserie"
  - duree        en minutes
  - date         date de première diffusion, en toutes lettres
  - saison, episode  numéros, quand ils existent
  - rediff       date de la dernière rediffusion, s'il y en a une
  - image        adresse de l'illustration (sinon illustrations/<slug>.jpg)
  - deezer, apple, spotify  identifiants de l'épisode sur ces plateformes
  - description  paragraphes de présentation (repris du flux RSS)
  - citation     extrait de l'épisode (repris de l'ancien site)
  - invite       prénom ou nom de la personne reçue
  - comprendre   un paragraphe de cinq lignes au plus, avec ses sources
  - sources      liste de { nom, url }
  - ressources   liste de { nom, url, desc }
  - transcription  true si le fichier transcriptions/<slug>.txt existe

  Illustration : déposez un fichier carré nommé illustrations/<slug>.jpg
  (par exemple illustrations/a-fleur-de-peau.jpg). Sans fichier, une vignette bleue s'affiche.
*/
const SHOW = {
  apple: "https://podcasts.apple.com/fr/podcast/les-maux-bleus/id1561477249",
  spotify: "https://open.spotify.com/show/4CFhbwqPmjwLXY0lsGh2A1",
  deezer: "https://www.deezer.com/fr/show/2491922"
};

const EPISODES = [
 {
  "slug": "l-ombre-et-l-ivoire",
  "titre": "L’ombre et l’ivoire",
  "theme": "Vitiligo",
  "type": "temoignage",
  "duree": 50,
  "date": "26 mars 2025",
  "saison": 4,
  "episode": 5,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1743012193579-562c2a03-9088-4254-a322-77f3d536b74c.jpeg",
  "deezer": "732894161",
  "apple": "1000700981999",
  "spotify": "71EIGHkEgri4QhWzfEXkuY",
  "description": [
   "Dans un autre épisode, nous vous parlions de notre rapport à notre corps. Qu’en est-il quand on prend aussi en compte le miroir que sont les yeux de l’autre ?",
   "Si la maladie psychique est invisible, d’autres maladies sont dites affichantes. C’est notamment le cas de maladies de la peau. Cette dernière en porte visiblement les stigmates, jusqu’à ce qui nous représente le plus fondamentalement : notre visage.",
   "Pour en parler, nous recevons aujourd’hui Charles, un quadra qui vit avec le vitiligo, une maladie auto-immune caractérisée par la présence de zones de depigmentation de la peau. Il nous parle des répercussions psychosociales de sa maladie.",
   "Vous écoutez les Maux Bleus, en partenariat avec l’Association Française du Vitiligo."
  ],
  "comprendre": "Le vitiligo est une maladie auto-immune. Des taches blanches apparaissent sur la peau, parce que les cellules qui produisent le pigment disparaissent. Il touche 0,5 à 1 % de la population mondiale. Sans gravité, il a souvent un impact psychologique important, car il est stigmatisant. Des traitements permettent une repigmentation, surtout sur le visage.",
  "sources": [
   {
    "nom": "Inserm, Vitiligo, une maladie bénigne à l’impact psychologique souvent considérable, Santé.fr",
    "url": "https://www.sante.fr/vitiligo-une-maladie-benigne-limpact-psychologique-souvent-considerable"
   }
  ],
  "ressources": [
   {
    "nom": "Le vitiligo, expliqué par l’Inserm",
    "url": "https://www.sante.fr/vitiligo-une-maladie-benigne-limpact-psychologique-souvent-considerable",
    "desc": "Comprendre la maladie, son retentissement et les traitements."
   }
  ],
  "invite": "Charles, pour l’Association Française du Vitiligo",
  "citation": "Le temps est passé et petit à petit j’ai pu voir que cette petite tache grandissait.",
  "transcription": true
 },
 {
  "slug": "corps",
  "titre": "Corps",
  "theme": "Rapport au corps, bigorexie",
  "type": "temoignage",
  "duree": 42,
  "date": "16 février 2025",
  "saison": 4,
  "episode": 4,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1739726200890-97978718-9677-4c99-82ac-880a47ae9ba7.jpeg",
  "deezer": "719809151",
  "apple": "1000692871292",
  "spotify": "2LzvbA55Y4HuVCQcOyTmFW",
  "description": [
   "Plusieurs de nos épisodes ont été consacrés aux troubles des conduites alimentaires : anorexie, boulimie, hyperphagie. Au sein de ces troubles, ainsi que dans de nombreux autres, le rapport à soi, et en particulier à son corps, est perturbé.",
   "Dans notre société de l’image, il nous a paru important d’interroger cette relation particulière que nous entretenons avec notre enveloppe charnelle. Il s’agira aussi de mettre en lumière certains facteurs sociétaux qui peuvent la mettre à mal.",
   "Pour en parler, nous recevons aujourd’hui Guillaume Vallet, professeur d’économie, sociologue, mais aussi culturiste. Le corps est un de ses sujets d’étude privilégié. Il a d’ailleurs publié La fabrique du muscle, aux éditions L’échappée."
  ],
  "comprendre": "Se soucier de son apparence est courant. Cela devient un trouble quand un défaut léger ou invisible pour les autres occupe l’esprit et cause une souffrance importante. On parle d’obsession d’une dysmorphie corporelle. Dans la dysmorphie musculaire, le corps est jugé jamais assez musclé. La TCC est recommandée.",
  "sources": [
   {
    "nom": "Psycom, Le TOC et les troubles apparentés",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/le-toc-et-les-troubles-apparentes/"
   },
   {
    "nom": "Manuel MSD, Dysmorphophobie",
    "url": "https://www.msdmanuals.com/fr/accueil/troubles-mentaux/troubles-obsessionnels-compulsifs-et-apparent%C3%A9s/dysmorphophobie"
   }
  ],
  "ressources": [
   {
    "nom": "Le TOC et les troubles apparentés",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/le-toc-et-les-troubles-apparentes/",
    "desc": "Comprendre l’obsession d’une dysmorphie corporelle et ses traitements."
   }
  ],
  "invite": "Guillaume Vallet",
  "citation": "J’aime l’idée de plaire mais pas au point d’en mourir.",
  "transcription": true
 },
 {
  "slug": "vague-a-l-ame",
  "titre": "Vague à l’âme",
  "theme": "Maternité et troubles psychiques",
  "type": "temoignage",
  "duree": 53,
  "date": "12 janvier 2025",
  "saison": 4,
  "episode": 3,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1736709057511-cfb96399-439c-4334-b9d1-f7b147cde70d.jpeg",
  "deezer": "707802361",
  "apple": "1000683705470",
  "spotify": "2MMEglvwWP7Yne3zFbHEGk",
  "description": [
   "Chez beaucoup de personnes vivant avec une pathologie chronique, les questions et remarques autour de la parentalité peuvent devenir oppressantes.",
   "Elles peuvent être le fait de l’entourage, proche ou moins proche, mais aussi des professionnels de santé. Ces derniers ne sont pas exempts de préjugés sur les personnes en situation de handicap psychique.",
   "Pour en parler, nous recevons aujourd’hui Pascaline, pair-aidante spécialisée en parentalité et périnatalité.",
   "Elle produit également le podcast Mères en eaux troubles qui donne la parole à des femmes qui doivent concilier troubles psychiques et maternité."
  ],
  "comprendre": "La période autour de la naissance peut fragiliser la santé mentale des parents. Le baby blues est fréquent et passager. La dépression du post-partum dure au moins deux semaines et demande une aide. Un trouble bipolaire ou schizophrénique peut apparaître ou s’aggraver à ce moment. Des soins existent, jusqu’aux unités parents-bébé.",
  "sources": [
   {
    "nom": "Psycom, La santé mentale des parents",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/la-sante-mentale-des-parents/"
   }
  ],
  "ressources": [
   {
    "nom": "La santé mentale des parents",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/la-sante-mentale-des-parents/",
    "desc": "Repères sur la santé mentale autour de la naissance et le soutien aux parents."
   }
  ],
  "invite": "Pascaline du podcast Mères en eaux troubles",
  "citation": "On encourage nos enfants à embrasser qui ils sont. Pourquoi on ne pourrait pas le faire au niveau des parents ?",
  "transcription": true
 },
 {
  "slug": "comme-un-chateau-de-cartes",
  "titre": "Comme un château de cartes",
  "theme": "Deuil, famille, anorexie",
  "type": "temoignage",
  "duree": 70,
  "date": "19 novembre 2024",
  "saison": 4,
  "episode": 2,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1732033358844-8f1294cb-9d66-47df-8b4e-fd4a3347a72c.jpeg",
  "deezer": "690665111",
  "apple": "1000677542734",
  "spotify": "5GKLmV7tqQrNiO2HTOoTRL",
  "description": [
   "Si, dans la majorité des cas, l'entourage est une ressource qui contribue au bien-être, il y a des fois où la famille peut aussi être source de souffrance. Des événements de vie viennent bousculer un système, parfois déjà fragile.",
   "Aujourd'hui, nous recevons Zoé, une jeune fille qui a perdu sa mère suite à plusieurs récidives de cancer. Ce décès a déchiré sa famille et modifié sa propre trajectoire. Elle nous parle de comment ces événements de vie l'ont menée progressivement à des troubles psychiques."
  ],
  "comprendre": "L’anorexie mentale est un trouble des conduites alimentaires marqué par une perte de poids intentionnelle et une peur de grossir. Les préoccupations autour de la nourriture et du corps deviennent envahissantes. Les soins associent suivi médical, rééducation nutritionnelle et psychothérapie, avec la famille, surtout chez les adolescents.",
  "sources": [
   {
    "nom": "Psycom, Troubles des conduites alimentaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-des-conduites-alimentaires-tca/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles des conduites alimentaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-des-conduites-alimentaires-tca/",
    "desc": "Comprendre les troubles des conduites alimentaires et les soins possibles."
   }
  ],
  "invite": "Zoé",
  "citation": "Je n’étais pas motivée pour me faire hospitaliser, mais en même temps je savais qu’il le fallait. C’était super particulier pour moi.",
  "transcription": true
 },
 {
  "slug": "a-fleur-de-peau",
  "titre": "À fleur de peau",
  "theme": "Dermatillomanie",
  "type": "temoignage",
  "duree": 39,
  "date": "13 octobre 2024",
  "saison": 4,
  "episode": 1,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1728723919788-ad996006-bd0b-49f3-b36f-c5a119b530fb.jpeg",
  "deezer": "678906381",
  "apple": "1000672952196",
  "spotify": "6KtDAN8BPDYcfufub0kJp7",
  "description": [
   "Bien qu’elle touche entre 1 et 2% de la population, dont 75% de femmes, la dermatillomanie, aussi appelée acné excoriée, est un trouble méconnu.",
   "Faisant partie de la grande famille des troubles obsessionnels et compulsifs, la dermatillomanie consiste à se triturer la peau jusqu’à provoquer des lésions, qui peuvent laisser des cicatrices indélébiles. L’intensité de ces comportements peut varier avec le temps, mais ils peuvent aussi persister toute la vie.",
   "Pour en parler, nous recevons aujourd’hui Francine, une jeune femme qui en souffre depuis plusieurs années. Elle nous explique ce qu’elle ressent pendant ses crises de triturage et les conséquences de celles-ci."
  ],
  "comprendre": "La dermatillomanie consiste à triturer intensément sa peau, souvent de façon automatique, pour soulager une tension. Le soulagement est en général suivi de culpabilité et de honte face aux marques. La classification de l’OMS la range parmi les troubles obsessionnels compulsifs et apparentés. Les TCC sont recommandées.",
  "sources": [
   {
    "nom": "Psycom, Le TOC et les troubles apparentés",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/le-toc-et-les-troubles-apparentes/"
   }
  ],
  "ressources": [
   {
    "nom": "Le TOC et les troubles apparentés",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/le-toc-et-les-troubles-apparentes/",
    "desc": "Comprendre le TOC et les troubles apparentés, dont la dermatillomanie."
   }
  ],
  "invite": "Francine",
  "citation": "Je sais que c’est pas bien, mais je suis obligée de le faire. Je peux le contrôler, mais ma volonté profonde, c’est de le faire, donc je le fais.",
  "transcription": true
 },
 {
  "slug": "sens-dessus-dessous",
  "titre": "Sens dessus dessous",
  "theme": "TDAH",
  "type": "temoignage",
  "duree": 22,
  "date": "18 août 2024",
  "saison": 3,
  "episode": 7,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1724002351256-e31f0b93-1d4f-4373-80aa-289d6b1e83f6.jpeg",
  "deezer": "661529811",
  "apple": "1000665812834",
  "spotify": "313NU2BObGP3EYvVLlU0pf",
  "description": [
   "Depuis quelques années, on entend de plus en plus parler de TDA et de TDAH. Deux acronymes pour dire trouble déficitaire de l’attention avec ou sans hyperactivité. Leurs multiples formes possibles et les comportements avec lesquels leurs symptômes peuvent être confondus en font des troubles parfois complexes à diagnostiquer.",
   "Un autre point noir est que l’on a pointé la lumière essentiellement sur la présentation de ces troubles dans l’enfance. Mais ils sont également présents chez l’adulte, avec une errance diagnostique et thérapeutique parfois importante.",
   "Pour en parler, nous recevons Pauline qui n’a été diagnostiquée que récemment après de nombreuses années à se questionner sur son mode de penser et d’agir."
  ],
  "comprendre": "Le TDAH est un trouble du neurodéveloppement : difficulté à maintenir son attention, hyperactivité et impulsivité, ou les deux. Les signes apparaissent dans l’enfance et persistent souvent à l’âge adulte. Chez l’adulte, les stratégies de compensation peuvent retarder le diagnostic. Psychoéducation, TCC et entraide font partie de l’accompagnement.",
  "sources": [
   {
    "nom": "Psycom, La santé mentale avec un TDAH",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/avec-un-trouble-du-neurodeveloppement/la-sante-mentale-avec-un-tdah/"
   }
  ],
  "ressources": [
   {
    "nom": "La santé mentale avec un TDAH",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/avec-un-trouble-du-neurodeveloppement/la-sante-mentale-avec-un-tdah/",
    "desc": "Comprendre le TDAH, chez l’enfant et chez l’adulte."
   }
  ],
  "invite": "Pauline",
  "citation": "Mon objectif maintenant, c’est de me former à la pairaidance.",
  "transcription": true
 },
 {
  "slug": "rencontre-avec-le-ceapsy",
  "titre": "Rencontre avec le CÉAPSY",
  "theme": "Centre ressources en santé mentale",
  "type": "rencontre",
  "duree": 31,
  "date": "30 juin 2024",
  "saison": 3,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1719775787800-d965291ffc18c4e516ba5cdfafbc49f7.jpeg",
  "deezer": "647111252",
  "apple": "1000660724615",
  "spotify": "0kXLTnr7p0DxvTJYOs92Wb",
  "description": [
   "Nos témoins en parlent fréquemment : il peut être difficile de se repérer dans le système de soins en santé mentale. Pour accompagner les personnes vivant avec un trouble psychique, il existe sur le territoire français plusieurs centres ressources, dont les missions vont de l’orientation à la mise en réseau ou encore au recensement des structures en passant par des projets de recherche.",
   "Pour en parler, nous sommes allés à la rencontre de l’équipe du CÉAPSY, le centre ressources troubles psychiques d’Île de France, qui nous explique comment fonctionne une telle structure.",
   "Vous écoutez Les Maux Bleus, un podcast de Place des Sciences."
  ],
  "comprendre": "Les centres ressources informent et orientent les personnes vivant avec un trouble psychique, leurs proches et les professionnels. Ils aident à s’y retrouver dans les soins et l’accompagnement. En Île-de-France, le Céapsy remplit ce rôle. D’autres régions disposent de centres ressources handicap psychique.",
  "sources": [
   {
    "nom": "Psycom, Les centres ressources",
    "url": "https://www.psycom.org/sorienter/les-centres-ressources/"
   },
   {
    "nom": "ARS Île-de-France, Santé mentale : les ressources et dispositifs en Île-de-France",
    "url": "https://www.iledefrance.ars.sante.fr/sante-mentale-les-ressources-et-dispositifs-en-ile-de-france"
   }
  ],
  "ressources": [
   {
    "nom": "Les centres ressources",
    "url": "https://www.psycom.org/sorienter/les-centres-ressources/",
    "desc": "Les centres ressources en santé mentale, région par région."
   }
  ],
  "invite": "L’équipe du CÉAPSY",
  "citation": "Notre objectif, c’est de parler de santé mentale à tous les citoyens.",
  "transcription": true
 },
 {
  "slug": "une-autre-histoire",
  "titre": "Une autre histoire",
  "theme": "Deuil, dépression",
  "type": "temoignage",
  "duree": 47,
  "date": "5 mai 2024",
  "saison": 3,
  "episode": 6,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1714913440433-c5f37394228cdff0dd7a98d62c95f3f4.jpeg",
  "deezer": "629764702",
  "apple": "1000654609107",
  "spotify": "7ca61Zk4LJDbHIn2dZmLzc",
  "description": [
   "Le deuil est une épreuve à laquelle nous serons toutes et tous confronté-e-s. Il s’agit souvent d’une période durant laquelle on se remémore les moments, bons comme mauvais, qu’on a pu vivre avec la personne qui vient de nous quitter.",
   "S’il peut ne durer que quelques jours, il peut aussi se dérouler sur de longs mois, voire années ; entrainer des symptômes anxieux ou dépressifs persistants.",
   "Nous recevons aujourd’hui Kalindi Ramphul, une jeune journaliste et autrice débordante d’énergie. Aux éditions JC Lattès, elle publie Les jours mauves, un roman autobiographique au style décalé, dans lequel elle évoque avec humour et poésie son deuil, qui prend la forme d’un voyage vers une réconciliation avec son père, mais aussi avec elle-même."
  ],
  "comprendre": "Les troubles dépressifs se distinguent d’une simple déprime. Ils associent une humeur triste, une perte d’intérêt et une baisse d’énergie, presque tous les jours pendant au moins deux semaines. Il est possible de se rétablir, avec une psychothérapie et, si besoin, des médicaments.",
  "sources": [
   {
    "nom": "Psycom, Troubles dépressifs",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-depressifs/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles dépressifs",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-depressifs/",
    "desc": "Comprendre les troubles dépressifs et les soins possibles."
   }
  ],
  "invite": "Kalindi Ramphul",
  "citation": "Mon père a été sujet à un mauvais diagnostic pendant longtemps, et c’est sans doute ce qui a précipité la croissance du cancer, et qui a fait qu’on en a été là si rapidement.",
  "transcription": true
 },
 {
  "slug": "rayer-l-emotion-inutile",
  "titre": "Rayer l’émotion inutile",
  "theme": "Trouble anxieux généralisé",
  "type": "temoignage",
  "duree": 39,
  "date": "14 avril 2024",
  "saison": 3,
  "episode": 5,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1713118945236-98b426287cc0333322dff341fa59b74c.jpeg",
  "deezer": "622925691",
  "apple": "1000652420557",
  "spotify": "3vKcIl1pg3j7oTLWhVkjrz",
  "description": [
   "Avec la dépression, les troubles anxieux font partie des troubles psychiques les plus fréquents. Si l’anxiété est un mécanisme normal quand elle est temporaire et justifiée par une situation, elle peut devenir envahissante et durable.",
   "Souvent accompagné de symptômes physiques divers, le trouble anxieux généralisé peut être comparé à un sentiment excessif et constant d’insécurité et d’inquiétude. Et ce jusqu’à interférer avec les activités quotidiennes et les relations sociales.",
   "Pour en parler, nous recevons aujourd’hui Léa, une jeune femme qui nous livre son témoignage sur sa vie avec ce trouble au quotidien."
  ],
  "comprendre": "Le trouble anxieux généralisé est un état d’anxiété et de soucis excessifs qui persiste au moins six mois. Les inquiétudes portent sur le travail, la famille, la santé ou l’argent. Il s’accompagne de fatigue, de troubles du sommeil et de tensions musculaires. Les TCC, parfois avec des médicaments, atténuent nettement les symptômes.",
  "sources": [
   {
    "nom": "Psycom, Troubles anxieux et phobies",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-anxieux-et-phobies/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles anxieux et phobies",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-anxieux-et-phobies/",
    "desc": "Comprendre les troubles anxieux et les soins possibles."
   }
  ],
  "invite": "Léa",
  "citation": "C’était presque une punition d’aller au restaurant, parce que je savais que mon corps allait me le faire payer. Là, mon corps était devenu mon ennemi.",
  "transcription": true
 },
 {
  "slug": "choisir-psychiatrie",
  "titre": "Choisir psychiatrie",
  "theme": "Congrès de l’Encéphale",
  "type": "rencontre",
  "duree": 30,
  "date": "25 février 2024",
  "saison": 3,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1708863064228-55a2ab3ef2aa7cba61da45285e254cd1.jpeg",
  "deezer": "606613972",
  "apple": "1000646757470",
  "spotify": "6P88GhiGaXydFUGfL8CkYW",
  "description": [
   "Il y a quelques semaines, nous vous emmenions au Congrès Français de Psychiatrie pour aller à la rencontre de la diversité des métiers et des pratiques en psychiatrie. Aujourd'hui, nous vous invitons au congrès de l'Encéphale.",
   "On le sait, la France est confrontée à une pénurie de médecins et la psychiatrie n'est pas en reste. Nous avons donc souhaité interroger plusieurs étudiants et jeunes psychiatres sur leur choix de spécialité. Ils appellent les autres étudiants à faire comme eux, choisir psychiatrie.",
   "Nous remercions tous nos intervenants ainsi que l'équipe organisatrice du Congrès."
  ],
  "comprendre": "Le psychiatre est un médecin. Après six années d’études de médecine, il se spécialise pendant quatre ans. Il peut poser un diagnostic, prescrire des médicaments et des examens, et décider d’une hospitalisation. Le pédopsychiatre suit deux années de formation supplémentaires pour soigner les enfants et les adolescents.",
  "sources": [
   {
    "nom": "Psycom, Les professionnels de la santé mentale",
    "url": "https://www.psycom.org/sinformer/le-retablissement/les-professionnels-de-la-sante-mentale/"
   }
  ],
  "ressources": [
   {
    "nom": "Les professionnels de la santé mentale",
    "url": "https://www.psycom.org/sinformer/le-retablissement/les-professionnels-de-la-sante-mentale/",
    "desc": "Qui fait quoi : psychiatre, psychologue, infirmier, pair-aidant, et d’autres métiers."
   }
  ],
  "invite": "Étudiants et jeunes psychiatres",
  "citation": "Je n’étais pas vraiment destinée au départ à aller vers la psychiatrie. C’est la psychiatrie qui m’a choisie finalement.",
  "transcription": true
 },
 {
  "slug": "le-tourbillon-de-la-vie",
  "titre": "Le tourbillon de la vie",
  "theme": "Douleurs chroniques et dépression résistante",
  "type": "temoignage",
  "duree": 64,
  "date": "18 février 2024",
  "saison": 3,
  "episode": 4,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1708261711581-dd2f453157539c92b888b786d18353b4.jpeg",
  "deezer": "604358682",
  "apple": "1000645796361",
  "spotify": "0ignY5exPQU3Zfknh6GpHd",
  "description": [
   "Si les troubles dépressifs peuvent fréquemment être pris en charge de manière efficace, il arrive des cas dans lesquels les traitements ne permettent pas à la personne en souffrance de se rétablir de manière satisfaisante.",
   "On parle de dépression résistante, et cela concerne jusqu’à un tiers des personnes souffrant de dépression sévère. Certains facteurs prédisposent à l’échec du traitement classique, comme par exemple la présence d’autres troubles, comme des douleurs chroniques.",
   "C’est le cas de Kendrys, que nous recevons aujourd’hui. Depuis plusieurs années, il souffre de douleurs chroniques et d’une dépression résistante : deux troubles s’entretiennent alors dans un cercle vicieux."
  ],
  "comprendre": "Les troubles dépressifs se distinguent d’une simple déprime. Ils associent une humeur triste, une perte d’intérêt et une baisse d’énergie, presque tous les jours pendant au moins deux semaines. Il est possible de se rétablir, avec une psychothérapie et, si besoin, des médicaments.",
  "sources": [
   {
    "nom": "Psycom, Troubles dépressifs",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-depressifs/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles dépressifs",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-depressifs/",
    "desc": "Comprendre les troubles dépressifs et les soins possibles."
   }
  ],
  "invite": "Kendrys",
  "citation": "Ça apprend énormément de choses d’être dans un parcours de soins pour une maladie chronique. D’autant plus pour des maladies chroniques mal identifiées."
 },
 {
  "slug": "au-creux-de-ton-epaule",
  "titre": "Au creux de ton épaule",
  "theme": "Aider les aidants",
  "type": "temoignage",
  "duree": 39,
  "date": "15 janvier 2024",
  "saison": 3,
  "episode": 3,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1705228939364-b8f7dcb176e534b908f5fd61204da6b5.jpeg",
  "deezer": "593248652",
  "apple": "1000641635067",
  "spotify": "3J7f0mQNgLkSfs2ZC45YsB",
  "description": [
   "11 millions. C’est le nombre d’hommes et des femmes en France qui portent régulièrement assistance à un proche malade ou en situation de handicap.",
   "Quand on parle des aidants, c’est généralement pour dire à quel point leur engagement est difficile. Et pour cause, il n’existe quasiment aucun dispositif d’aide pour les aidants. L’épuisement peut donc vite arriver, a fortiori lorsque l’aidant doit jongler entre vie personnelle, vie professionnelle et relation d’aidance.",
   "Pour parler de ces oubliés, nous recevons aujourd’hui Hélène Rossinot, médecin de santé publique et autrice spécialiste des aidants. Elle a récemment publié son troisième livre sur le sujet, Ma famille mon job et moi, aux éditions Robert Laffont. Elle fait également partie des 40 femmes Forbes de l’année 2023 pour son engagement en faveur des aidants."
  ],
  "comprendre": "En 2021, 9,3 millions de personnes déclaraient aider régulièrement un proche en situation de handicap ou de perte d’autonomie. Parmi elles, 500 000 avaient moins de 18 ans. Aider sur la durée peut épuiser et peser sur la santé comme sur la vie professionnelle. Garder du temps pour soi, poser ses limites et se faire aider sont des repères utiles.",
  "sources": [
   {
    "nom": "DREES, Études et résultats n° 1255, 2023",
    "url": "https://drees.solidarites-sante.gouv.fr/sites/default/files/2023-02/ER1255.pdf"
   },
   {
    "nom": "Psycom, Le soutien d’un proche",
    "url": "https://www.psycom.org/sinformer/le-retablissement/le-soutien-dun-proche/"
   }
  ],
  "ressources": [
   {
    "nom": "Le soutien d’un proche",
    "url": "https://www.psycom.org/sinformer/le-retablissement/le-soutien-dun-proche/",
    "desc": "Soutenir un proche, prendre soin de soi et trouver du répit."
   },
   {
    "nom": "Unafam",
    "url": "https://www.unafam.org/",
    "desc": "Association des familles et amis de personnes vivant avec un trouble psychique : écoute, accueil, formations."
   }
  ],
  "invite": "Hélène Rossinot",
  "citation": "En dix ans à peu près, j’ai dû rencontrer dix aidants qui m’ont dit que ça y’est : ils ne se sentaient plus coupables… Ça fait pas beaucoup quand même !",
  "transcription": true
 },
 {
  "slug": "multitude",
  "titre": "Multitude",
  "theme": "Congrès Français de Psychiatrie",
  "type": "rencontre",
  "duree": 25,
  "date": "29 décembre 2023",
  "saison": 3,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1703870276549-4787ec46f5896ee5b72396ae4de39c3b.jpeg",
  "deezer": "589022512",
  "apple": "1000640032898",
  "spotify": "1FR8III0erbQuiA5GrevPp",
  "description": [
   "Aujourd’hui nous vous proposons un format différent de celui dont vous avez l’habitude. Pour cet épisode, nous nous sommes posé cette question : mais qui sont donc celles et ceux qui interviennent auprès des personnes en souffrance psychique ?",
   "Nous en avons rencontrés quelques uns lors du dernier Congrès Français de Psychiatrie à Lyon.",
   "Nous remercions chaque intervenant-e ainsi que l’équipe organisatrice de cet événement.",
   "Vous écoutez Les Maux Bleus au Congrès Français de Psychiatrie."
  ],
  "comprendre": "De nombreux métiers interviennent en santé mentale : psychiatres, psychologues, infirmiers, ergothérapeutes, assistants de service social, et d’autres encore. Certains exercent en ville, d’autres à l’hôpital ou en ambulatoire. Les pairs-aidants et les médiateurs de santé pair, qui ont vécu un trouble et s’en sont rétablis, s’investissent dans l’entraide.",
  "sources": [
   {
    "nom": "Psycom, Les professionnels de la santé mentale",
    "url": "https://www.psycom.org/sinformer/le-retablissement/les-professionnels-de-la-sante-mentale/"
   }
  ],
  "ressources": [
   {
    "nom": "Les professionnels de la santé mentale",
    "url": "https://www.psycom.org/sinformer/le-retablissement/les-professionnels-de-la-sante-mentale/",
    "desc": "Qui fait quoi : psychiatre, psychologue, infirmier, pair-aidant, et d’autres métiers."
   },
   {
    "nom": "L’entraide et la pair-aidance",
    "url": "https://www.psycom.org/sinformer/le-retablissement/lentraide-et-la-pair-aidance/",
    "desc": "Le rôle de l’entraide et des pairs dans le rétablissement."
   }
  ],
  "citation": "Le Congrès Français de Psychiatrie a permis de promouvoir les sciences de la communication auprès de la profession médicale en nous offrant justement la possibilité d’exposer les résultats de nos travaux.",
  "transcription": true
 },
 {
  "slug": "je-survivrai",
  "titre": "Je survivrai",
  "theme": "Vivre avec le VIH",
  "type": "temoignage",
  "duree": 50,
  "date": "19 novembre 2023",
  "saison": 3,
  "episode": 2,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1700417687216-66e36fabb76a5578333622b5d9b4d5d7.jpeg",
  "deezer": "577611132",
  "apple": "1000635361882",
  "spotify": "51LQCWcDL0cQu0Xnlpy1XW",
  "description": [
   "On estime à 200 000 le nombre de personnes vivant avec le VIH en France. 200 000 personnes qui restent encore fortement stigmatisées, injuriées, culpabilisées, et ce plus de 40 ans après la découverte du virus. 200 000 personnes à qui on prête allègrement un mode de vie délétère, sans rien connaitre de leur histoire ni même de la transmission du virus.",
   "Or, dans de nombreux pays occidentaux, il est depuis quelques années possible de vivre avec ce virus grâce à des traitements efficaces. La séropositivité au VIH n’est plus une condamnation à mort. Cela n’est malheureusement pas le cas dans toutes les régions du monde, posant la question de la solidarité internationale.",
   "Pour en parler, nous recevons Nicolas, connu sur les réseaux sociaux avec son compte SuperSero, qui nous parle de sa vie avec le VIH, sans le banaliser, son combat pour un changement de regard de la société."
  ],
  "comprendre": "On ne guérit pas encore du VIH, mais les traitements bloquent l’évolution de l’infection. Une personne dépistée à temps a la même espérance de vie que la population générale. Sous traitement, quand la charge virale est indétectable, elle ne transmet pas le virus par voie sexuelle. C’est le principe « indétectable égale intransmissible ».",
  "sources": [
   {
    "nom": "Santé.fr, VIH/sida : 7 idées reçues qui ont la vie dure, 2025",
    "url": "https://www.sante.fr/node/9896949"
   },
   {
    "nom": "ONUSIDA, Indétectable = intransmissible, 2024",
    "url": "https://www.unaids.org/sites/default/files/media_asset/undetectable-untransmittable_fr.pdf"
   }
  ],
  "ressources": [
   {
    "nom": "Sida Info Service",
    "url": "https://www.sida-info-service.org/",
    "desc": "Information, soutien et orientation sur le VIH, anonymes et gratuits."
   }
  ],
  "invite": "Nicolas",
  "citation": "Dès que j’ai eu le VIH, on m’a dit de ne surtout en parler à personne. Je me suis alors dit ’Toi et tous les autres, je vous emmerde : je vais le crier à la terre entière.’",
  "transcription": true
 },
 {
  "slug": "bruler-le-feu",
  "titre": "Brûler le feu",
  "theme": "Burn out",
  "type": "temoignage",
  "duree": 43,
  "date": "9 octobre 2023",
  "saison": 3,
  "episode": 1,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1696834764783-7df19782bcc5b229a8474e9dabf7f136.jpeg",
  "deezer": "564626631",
  "apple": "1000630747855",
  "spotify": "45y4h9GTr8PgE8ayTaaMJz",
  "description": [
   "Le rythme effréné de notre société moderne, les exigences sans fin, la pression constante pour être toujours plus performant…",
   "Tous ces éléments peuvent nous pousser à nos limites, et parfois même au-delà. Aujourd’hui, nous abordons un sujet qui touche de plus en plus de personnes : le burn-out. Il s’agit d’un épuisement professionnel et émotionnel qui peut avoir des conséquences dévastatrices sur notre santé mentale et physique.",
   "Pour en parler, nous recevons aujourd’hui Franz qui nous livre son témoignage sur cet épisode douloureux de sa vie.",
   "Si vous avez des pensées suicidaires, nous vous invitons à composer le 3114, ou le 15 en cas d’urgence."
  ],
  "rediff": "1 septembre 2024",
  "comprendre": "Le syndrome d’épuisement professionnel, ou burn-out, est un épuisement physique, émotionnel et mental lié à un investissement prolongé dans des situations de travail exigeantes. Il n’est pas classé comme une maladie dans les classifications. La HAS recommande de traiter les troubles associés et d’agir sur le contexte de travail.",
  "sources": [
   {
    "nom": "HAS, Syndrome d’épuisement professionnel, fiche mémo, 2017",
    "url": "https://www.has-sante.fr/upload/docs/application/pdf/2017-05/dir56/fiche_memo_burnout.pdf"
   }
  ],
  "ressources": [
   {
    "nom": "HAS, Syndrome d’épuisement professionnel",
    "url": "https://www.has-sante.fr/upload/docs/application/pdf/2017-05/dir56/fiche_memo_burnout.pdf",
    "desc": "Repères de la Haute Autorité de santé pour les professionnels."
   }
  ],
  "invite": "Franz",
  "citation": "Je pensais que la parole ça servait à rien, parce que je parlais à mes parents, à mes amis, mais ça changeait rien. Donc pourquoi est-ce que j’aurais pensé que parler à un psychologue allait changer quoi que ce soit ?’",
  "transcription": true
 },
 {
  "slug": "les-funambules-emmanuelle",
  "titre": "Les Funambules : Emmanuelle",
  "theme": "Prévention du suicide",
  "type": "serie",
  "duree": 10,
  "date": "14 septembre 2023",
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1694279717989-414bd8f7a06128b9ffb5498e195491ba.jpeg",
  "deezer": "554800535",
  "apple": "1000627924903",
  "spotify": "2LmfTCkroMruZnADt2J3Lm",
  "description": [
   "Si vous êtes en situation de souffrance psychique, consultez un professionnel de santé, ou composez le 3114. En cas d'urgence, faites le 15.",
   "Cette initiative née du programme Papageno et réalisée en collaboration avec Les Maux Bleus part d’un constat : la difficulté de prononcer le mot « suicide ».",
   "Le suicide, c’est le mot qu’il ne faut pas prononcer. Un mot qui dérange, qui met mal à l’aise, qui fait peur.",
   "Pourtant, le suicide… pour le prévenir, il faut commencer par en parler ! Car comment prévenir un geste dont l’énoncé n’est même pas prononcé ?",
   "Cette mini-série de 3 épisodes donne à entendre les mots de celles et ceux qui ont vécu l’acmé de la souffrance psychique. Ces instants où tout aurait pu basculer et qui diffèrent selon Emmanuelle, Mickael ou Sacha."
  ],
  "comprendre": "Penser au suicide est un signal d’alerte sur sa santé mentale. Ces pensées peuvent être passagères. En parler aide : à un proche, à un professionnel ou à une ligne d’écoute comme le 3114. Demander directement à quelqu’un s’il pense au suicide ne lui en donne pas l’idée.",
  "sources": [
   {
    "nom": "Psycom, Quand on a des pensées suicidaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/quand-on-a-des-pensees-suicidaires/"
   }
  ],
  "ressources": [
   {
    "nom": "Quand on a des pensées suicidaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/quand-on-a-des-pensees-suicidaires/",
    "desc": "Que faire quand on a des pensées suicidaires, et comment aider un proche."
   }
  ],
  "invite": "Emmanuelle",
  "citation": "Ces nuages sombres entraient à l’intérieur de moi",
  "transcription": true
 },
 {
  "slug": "les-funambules-mickael",
  "titre": "Les Funambules : Mickael",
  "theme": "Prévention du suicide",
  "type": "serie",
  "duree": 11,
  "date": "12 septembre 2023",
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1694279577643-b845dcf8b046035fbe55b0430a52f705.jpeg",
  "deezer": "553846555",
  "apple": "1000627660576",
  "spotify": "78pQo0pLshOJmohnaKjRFK",
  "description": [
   "Si vous êtes en situation de souffrance psychique, consultez un professionnel de santé, ou composez le 3114. En cas d'urgence, faites le 15.",
   "Cette initiative née du programme Papageno et réalisée en collaboration avec Les Maux Bleus part d’un constat : la difficulté de prononcer le mot « suicide ».",
   "Le suicide, c’est le mot qu’il ne faut pas prononcer. Un mot qui dérange, qui met mal à l’aise, qui fait peur.",
   "Pourtant, le suicide… pour le prévenir, il faut commencer par en parler ! Car comment prévenir un geste dont l’énoncé n’est même pas prononcé ?",
   "Cette mini-série de 3 épisodes donne à entendre les mots de celles et ceux qui ont vécu l’acmé de la souffrance psychique. Ces instants où tout aurait pu basculer et qui diffèrent selon Emmanuelle, Mickael ou Sacha."
  ],
  "comprendre": "Penser au suicide est un signal d’alerte sur sa santé mentale. Ces pensées peuvent être passagères. En parler aide : à un proche, à un professionnel ou à une ligne d’écoute comme le 3114. Demander directement à quelqu’un s’il pense au suicide ne lui en donne pas l’idée.",
  "sources": [
   {
    "nom": "Psycom, Quand on a des pensées suicidaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/quand-on-a-des-pensees-suicidaires/"
   }
  ],
  "ressources": [
   {
    "nom": "Quand on a des pensées suicidaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/quand-on-a-des-pensees-suicidaires/",
    "desc": "Que faire quand on a des pensées suicidaires, et comment aider un proche."
   }
  ],
  "invite": "Mickael",
  "citation": "Un vertige, comme si je tombais dans le vide",
  "transcription": true
 },
 {
  "slug": "les-funambules-sacha",
  "titre": "Les Funambules : Sacha",
  "theme": "Prévention du suicide",
  "type": "serie",
  "duree": 7,
  "date": "10 septembre 2023",
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1694279507787-06a14d7c99179c2efac46fe35a5b7f7f.jpeg",
  "deezer": "552545375",
  "apple": "1000627395555",
  "spotify": "2dX8K8NoDkCMut1rILeTvz",
  "description": [
   "Si vous êtes en situation de souffrance psychique, consultez un professionnel de santé, ou composez le 3114. En cas d'urgence, faites le 15.",
   "Cette initiative née du programme Papageno et réalisée en collaboration avec Les Maux Bleus part d’un constat : la difficulté de prononcer le mot « suicide ».",
   "Le suicide, c’est le mot qu’il ne faut pas prononcer. Un mot qui dérange, qui met mal à l’aise, qui fait peur.",
   "Pourtant, le suicide… pour le prévenir, il faut commencer par en parler ! Car comment prévenir un geste dont l’énoncé n’est même pas prononcé ?",
   "Cette mini-série de 3 épisodes donne à entendre les mots de celles et ceux qui ont vécu l’acmé de la souffrance psychique. Ces instants où tout aurait pu basculer et qui diffèrent selon Emmanuelle, Mickael ou Sacha."
  ],
  "comprendre": "Penser au suicide est un signal d’alerte sur sa santé mentale. Ces pensées peuvent être passagères. En parler aide : à un proche, à un professionnel ou à une ligne d’écoute comme le 3114. Demander directement à quelqu’un s’il pense au suicide ne lui en donne pas l’idée.",
  "sources": [
   {
    "nom": "Psycom, Quand on a des pensées suicidaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/quand-on-a-des-pensees-suicidaires/"
   }
  ],
  "ressources": [
   {
    "nom": "Quand on a des pensées suicidaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/quand-on-a-des-pensees-suicidaires/",
    "desc": "Que faire quand on a des pensées suicidaires, et comment aider un proche."
   }
  ],
  "invite": "Sacha",
  "citation": "Un instant qui m’a semblé une éternité",
  "transcription": true
 },
 {
  "slug": "j-etais-la-pourtant",
  "titre": "J’étais là pourtant",
  "theme": "Dissociation traumatique",
  "type": "temoignage",
  "duree": 49,
  "date": "30 juillet 2023",
  "saison": 2,
  "episode": 13,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1690730561287-3d0e9c635771e88491f8c6b715d35466.jpeg",
  "deezer": "535748475",
  "apple": "1000622857401",
  "spotify": "5VcofXtWbZs5ExjHdZSvek",
  "description": [
   "Avant de vous présenter cet épisode, nous tenons à vous informer que celui-ci évoque le sujet des violences sexuelles. Nous vous conseillons de reporter ou d’être accompagné dans votre écoute si ce sujet provoque un important malaise en vous.",
   "La dissociation traumatique est un mécanisme d'adaptation que l'on retrouve parfois chez les personnes ayant vécu des événements traumatisants, comme un viol ou une agression. Elle se manifeste par une déconnexion avec la réalité, tant externe qu'interne. Les personnes concernées décrivent souvent qu'elles se perçoivent comme des spectatrices de l'événement traumatisant, plutôt que des actrices.",
   "Quand la dissociation devient persistante, elle peut déconcerter l'entourage de la victime en raison de l'indifférence apparente qu'elle affiche face à l'événement traumatisant.",
   "Dans cet épisode, nous accueillons Hana, une jeune femme qui a subi un viol il y a environ dix ans. Elle nous racontera comment elle a vécu cet événement et les jours, mois et années qui ont suivi, dans un état de dissociation."
  ],
  "comprendre": "Après un événement traumatisant, un trouble de stress post-traumatique peut s’installer : reviviscences, évitement, hypervigilance. La dissociation, sensation d’être coupé de soi et de ses émotions, peut en faire partie. Les TCC centrées sur le traumatisme et l’EMDR sont recommandées. Il n’est jamais trop tard pour se faire aider.",
  "sources": [
   {
    "nom": "Psycom, Trouble de stress post-traumatique",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/trouble-de-stress-post-traumatique/"
   }
  ],
  "ressources": [
   {
    "nom": "Trouble de stress post-traumatique",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/trouble-de-stress-post-traumatique/",
    "desc": "Comprendre le trouble de stress post-traumatique et ses traitements."
   },
   {
    "nom": "116 006, aide aux victimes",
    "url": "tel:116006",
    "desc": "Numéro d’aide aux victimes, cité par Psycom."
   }
  ],
  "invite": "Hana",
  "citation": "C’est paradoxal parce que quand on est dissocié, il arrive des moments où on va parler de l’événement traumatisant comme si on parlait de n’importe quoi, d’une manière complètement détachée.’",
  "transcription": true
 },
 {
  "slug": "les-mots-peuvent-sauver",
  "titre": "Les mots peuvent sauver",
  "theme": "Suicide, harcèlement scolaire",
  "type": "temoignage",
  "duree": 57,
  "date": "2 juillet 2023",
  "saison": 2,
  "episode": 12,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1688307791464-24ee6cfa2de627ef124417a334fc05f9.jpeg",
  "deezer": "525850565",
  "apple": "1000619064456",
  "spotify": "6kcOYQbXGqZckHz4yBcEND",
  "description": [
   "Avant de plonger dans ce témoignage, nous tenons à vous informer que le sujet d'aujourd'hui traite de questions sensibles. Nous allons aborder les thèmes du suicide et du harcèlement scolaire. Si vous êtes en situation de souffrance, nous vous invitons à reporter votre écoute ou à être accompagné dans ce moment.",
   "Dans cet épisode, nous rencontrerons Agathe, une jeune femme qui nous partage son histoire personnelle. Agathe a perdu sa sœur il y a quelques années. Diane s’est enlevé la vie sur fond de traumatisme lié au harcèlement scolaire qu’elle a subi quand elle était adolescente. Agathe a alors entreprise une quête d’informations pour comprendre ce qui est arrivé, cherchant des réponses dans les carnets que sa sœur a laissé derrière elle. Elle qui souhaitait devenir écrivaine.",
   "Agathe partage avec nous cette façon de gérer son deuil et de trouver un sens à une perte aussi dévastatrice. Elle souhaite lancer l’alerte sur les conséquences à long terme du fléau du harcèlement scolaire.",
   "Si vous avez des pensées suicidaires, nous vous invitons à composer le 3114, ou le 15 en cas d’urgence."
  ],
  "comprendre": "Le harcèlement scolaire désigne des violences répétées, qui peuvent se prolonger en ligne. Depuis 2022, c’est un délit, et le 3018 répond aux victimes et à leurs proches. Penser au suicide est un signal d’alerte sur sa santé mentale : en parler aide, à un proche, à un professionnel ou au 3114.",
  "sources": [
   {
    "nom": "Ministère de l’Éducation nationale, Je suis victime de harcèlement",
    "url": "https://www.education.gouv.fr/non-au-harcelement/je-suis-victime-de-harcelement-468671"
   },
   {
    "nom": "Psycom, Quand on a des pensées suicidaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/quand-on-a-des-pensees-suicidaires/"
   }
  ],
  "ressources": [
   {
    "nom": "Ministère de l’Éducation nationale, Je suis victime de harcèlement",
    "url": "https://www.education.gouv.fr/non-au-harcelement/je-suis-victime-de-harcelement-468671",
    "desc": "Le 3018, gratuit, anonyme et confidentiel, 7 j/7 de 9 h à 23 h."
   },
   {
    "nom": "Quand on a des pensées suicidaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/quand-on-a-des-pensees-suicidaires/",
    "desc": "Que faire quand on a des pensées suicidaires, et comment aider un proche."
   }
  ],
  "invite": "Agathe",
  "citation": "Souvent les gens me disent ’ah, moi aussi j’ai vécu quelque chose de similaire’. Et je me suis rendu compte qu’assez régulièrement, ça leur permettait de parler de sujets qui leur pesaient, dont ils n’avaient pas parlé à leur entourage.’",
  "transcription": true
 },
 {
  "slug": "nos-ames-blessees",
  "titre": "Nos âmes blessées",
  "theme": "Thérapies, émotions, innovation",
  "type": "temoignage",
  "duree": 45,
  "date": "21 mai 2023",
  "saison": 2,
  "episode": 11,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1684674069576-b9a1a1e97f581f4552e630ae7f18fb75.jpeg",
  "deezer": "510501365",
  "apple": "1000613904156",
  "spotify": "0AakoN2GA8TSk9SCmoJwFe",
  "description": [
   "Émotions, diagnostic, types de thérapies, innovation, il y a beaucoup à dire. Nous pourrions consacrer de nombreux épisodes à faire le point sur toutes les facettes de la santé mentale, ses troubles et leurs prises en charge.",
   "C’est pourquoi nous recevons aujourd’hui le psychiatre David Gourion qui brossera avec nous des questionnements d’actualité en psychiatrie. Il nous parlera aussi de son livre Guérir nos âmes blessées, paru chez Marabout cette année."
  ],
  "comprendre": "Il existe plusieurs psychothérapies : comportementales et cognitives, d’inspiration psychanalytique, familiales systémiques, de groupe. Le choix dépend de la souffrance vécue et des préférences de la personne. Un suivi dure de quelques mois à quelques années. Pour une souffrance légère ou modérée, Mon soutien psy rembourse jusqu’à 12 séances par an.",
  "sources": [
   {
    "nom": "Psycom, Les psychothérapies",
    "url": "https://www.psycom.org/sinformer/le-retablissement/les-psychotherapies/"
   },
   {
    "nom": "Psycom, L’organisation des soins",
    "url": "https://www.psycom.org/sinformer/le-retablissement/les-soins/lorganisation-des-soins/"
   }
  ],
  "ressources": [
   {
    "nom": "Les psychothérapies",
    "url": "https://www.psycom.org/sinformer/le-retablissement/les-psychotherapies/",
    "desc": "Les différentes approches et comment trouver un psychothérapeute."
   }
  ],
  "invite": "Dr David Gourion",
  "citation": "Il faut porter l’ambition thérapeutique encore plus loin, parce que nos patients en ont besoin, ils le méritent, et que l’espoir il est là.",
  "transcription": true
 },
 {
  "slug": "tes-mots-nos-maux-gerer-ses-emotions",
  "titre": "Tes Mots, Nos Maux : gérer ses émotions",
  "theme": "Avec l’UNICEF France",
  "type": "serie",
  "duree": 26,
  "date": "17 avril 2023",
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1681668146017-d8edafc4ee09e838cb05025a78efdafe.jpeg",
  "deezer": "500043167",
  "apple": "1000609230210",
  "spotify": "60lUBlD2Hog2iXg7v3QSyo",
  "description": [
   "Paola Locatelli se confie sur l’envers de la célébrité ; la haine et le harcèlement en ligne mais aussi les images idéalistes de vies qui s’affichent sur nos smartphones et qui peuvent mettre à mal l’amour de soi. Elle partage ses conseils pour apprendre à s’écouter.",
   "« Tes mots, nos maux » est une série podcast sur la santé mentale réalisée par les jeunes bénévoles de l’UNICEF et produite par Place des Sciences et l'équipe des Maux Bleus.",
   "© UNICEF France / Les Maux Bleus"
  ],
  "comprendre": "Sur les réseaux sociaux, beaucoup de personnes montrent une image idéale d’elles-mêmes. Se comparer à ces vies en apparence parfaites peut faire douter de sa propre valeur. Les réseaux exposent aussi au cyberharcèlement. Bloquer et signaler permettent de se protéger. Le 3018 répond gratuitement et anonymement aux jeunes jusqu’à 25 ans.",
  "sources": [
   {
    "nom": "Psycom, La santé mentale et le numérique",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/la-sante-mentale-et-le-numerique/"
   }
  ],
  "ressources": [
   {
    "nom": "3018",
    "url": "https://3018.fr/",
    "desc": "Numéro national gratuit et anonyme contre le harcèlement et les violences numériques, par téléphone, tchat ou application."
   },
   {
    "nom": "La santé mentale et le numérique",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/la-sante-mentale-et-le-numerique/",
    "desc": "Les effets des réseaux sociaux sur la santé mentale, et comment s’en protéger."
   }
  ],
  "transcription": false
 },
 {
  "slug": "tes-mots-nos-maux-avoir-confiance-en-soi",
  "titre": "Tes Mots, Nos Maux : avoir confiance en soi",
  "theme": "Avec l’UNICEF France",
  "type": "serie",
  "duree": 28,
  "date": "10 avril 2023",
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1681074702091-64c9e1a2632526747a9d712be2b94a44.jpeg",
  "deezer": "497959387",
  "apple": "1000608176845",
  "spotify": "7AREn6iymH7Pn7FO2qV4tK",
  "description": [
   "Dans ce 1er podcast avec les jeunes de l'UNICEF, Soprano partage ses conseils et raconte le rôle important de la musique dans la construction de son identité et le développement de sa confiance en lui.",
   "« Tes mots, nos maux » est une série podcast sur la santé mentale réalisée par les jeunes bénévoles de l’UNICEF.",
   "© UNICEF France / Les Maux Bleus"
  ],
  "comprendre": "Entre 12 et 25 ans, on passe de l’enfance à l’âge adulte. On apprend peu à peu à prendre confiance dans ses propres capacités. Environ la moitié des troubles psychiques se manifestent avant 14 ans. Si un mal-être dure, il est important de chercher de l’aide, auprès d’un professionnel ou de Fil Santé Jeunes.",
  "sources": [
   {
    "nom": "Psycom, La santé mentale des jeunes",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/la-sante-mentale-des-jeunes/"
   },
   {
    "nom": "Santé.fr, Prenez soin de votre santé mentale à tous les âges de la vie, 2025",
    "url": "https://www.sante.fr/prenez-soin-de-votre-sante-mentale-tous-les-ages-de-la-vie"
   }
  ],
  "ressources": [
   {
    "nom": "Fil Santé Jeunes",
    "url": "https://www.filsantejeunes.com/",
    "desc": "Écoute anonyme et gratuite pour les 12-25 ans, au 0 800 235 236, tous les jours de 9 h à 23 h."
   },
   {
    "nom": "La santé mentale des jeunes",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/la-sante-mentale-des-jeunes/",
    "desc": "Repères sur la santé mentale de 12 à 25 ans et les lieux où trouver de l’aide."
   }
  ],
  "transcription": false
 },
 {
  "slug": "la-cible",
  "titre": "La cible",
  "theme": "Harcèlement scolaire",
  "type": "temoignage",
  "duree": 59,
  "date": "19 mars 2023",
  "saison": 2,
  "episode": 10,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1679253065409-734663b139f51cbb9e0f499aac962e64.jpeg",
  "deezer": "490329037",
  "apple": "1000604887936",
  "spotify": "7sjbbguzrE0mx7qE6BUXrT",
  "description": [
   "Insultes, moqueries, intimidations… Selon l'UNICEF, près d'un enfant sur trois dans le monde est victime de harcèlement à l'école. En France, ce sont plus de 700 000 enfants qui le subissent chaque année, souvent en silence et sans réaction des témoins. Les conséquences de ce phénomène sont dramatiques pour les victimes, qui peuvent subir des dommages psychologiques et physiques à long terme.",
   "Aujourd’hui, nous recevons Ael, une jeune femme qui a été harcelée pendant plusieurs années par un groupe de camarades de classe. Elle nous raconte son parcours à travers cette période difficile. Charly, son compagnon, psychologue auprès de jeunes, nous donne son point de vue de professionnel."
  ],
  "rediff": "4 septembre 2024",
  "comprendre": "Le harcèlement scolaire désigne des violences verbales, physiques ou morales répétées : insultes, moqueries, menaces, rejet. En ligne, on parle de cyberharcèlement. Depuis la loi du 2 mars 2022, c’est un délit. Le 3018 répond gratuitement, 7 j/7 de 9 h à 23 h.",
  "sources": [
   {
    "nom": "Ministère de l’Éducation nationale, Je suis victime de harcèlement",
    "url": "https://www.education.gouv.fr/non-au-harcelement/je-suis-victime-de-harcelement-468671"
   }
  ],
  "ressources": [
   {
    "nom": "Ministère de l’Éducation nationale, Je suis victime de harcèlement",
    "url": "https://www.education.gouv.fr/non-au-harcelement/je-suis-victime-de-harcelement-468671",
    "desc": "Le 3018, gratuit, anonyme et confidentiel, 7 j/7 de 9 h à 23 h."
   }
  ],
  "invite": "Aël & Charly",
  "citation": "Je dis que mes harceleuses c’était un petit groupe de filles, mais il y avait des témoins, forcément, vu que ce n’était pas dissimulé... Finalement, tous les camarades qui avaient pu observer, rigoler, faisaient plus ou moins aussi partie de ce harcèlement.’",
  "transcription": true
 },
 {
  "slug": "l-amer-a-boire",
  "titre": "L’amer à boire",
  "theme": "Addictions et famille",
  "type": "temoignage",
  "duree": 45,
  "date": "20 décembre 2022",
  "saison": 2,
  "episode": 9,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1671533410541-36272c249c43ec715a9617ed14908b5c.jpeg",
  "deezer": "463627987",
  "apple": "1000590798348",
  "spotify": "0t7IxHTNxiJ8vs0pf2Dk14",
  "description": [
   "On parle aujourd’hui en santé mentale d’explications biologiques, psychologiques et sociales. L’exemple des addictions est particulièrement éclairant, puisque qu’on y retrouve des prédispositions génétiques, des modes de fonctionnement psychologiques spécifiques, et l’intégration dans un milieu social favorisant la consommation.",
   "Pour en parler, nous recevons aujourd’hui Yann, un homme qui a grandi avec des parents en proie avec plusieurs addictions. Il nous raconte comment il a vécu cette expérience de la maladie d’un proche, et les conséquences que celle-ci a eues sur lui. En effet, il s’est retrouvé lui aussi pris au piège dans la spirale de l’abus d’alcool pendant de nombreuses années. Il appelle aujourd’hui à mieux protéger les enfants exposés à ces situations."
  ],
  "comprendre": "Un trouble addictif se reconnaît à une envie forte de consommer, à une difficulté à contrôler sa consommation et à sa poursuite malgré les conséquences. Il touche aussi la vie familiale. Les proches peuvent encourager les soins, et trouver eux-mêmes du soutien dans des groupes d’entraide ou des lignes d’écoute.",
  "sources": [
   {
    "nom": "Psycom, Troubles addictifs",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-addictifs/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles addictifs",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-addictifs/",
    "desc": "Comprendre les troubles addictifs, les soins et le rôle de l’entourage."
   }
  ],
  "invite": "Yann",
  "citation": "A partir de quatorze ans, les consommations ont augmenté et ça a été de pire en pire, dans la mesure où le dimanche midi, quand on invitait des gens, ma mère ne tenait déjà plus debout au moment de faire le repas.’",
  "transcription": true
 },
 {
  "slug": "semblant-crever-le-ciel",
  "titre": "Semblant crever le ciel",
  "theme": "Violences sexuelles",
  "type": "temoignage",
  "duree": 53,
  "date": "20 novembre 2022",
  "saison": 2,
  "episode": 8,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1668953112498-9600bb71a1464772ea0f04ee857476a4.jpeg",
  "deezer": "454437667",
  "apple": "1000586888285",
  "spotify": "6BKWihemooyOJ5ldTDL5kG",
  "description": [
   "Avant de vous présenter cet épisode, nous tenons à vous avertir que nous y évoquerons le sujet des violences sexuelles. Si vous subissez ou avez subi des violences sexuelles, vous pouvez joindre la ligne dédiée au 3919, ou la police au 17.",
   "Près de 40% des agressions sexuelles sont commises sur des mineurs, et principalement sur des filles dans 8 cas sur 10. Les violences sexuelles sont, dans l’immense majorité des cas, le fait d’une personne masculine, parfois mineure, de l’entourage de la victime.",
   "Pour en parler, nous recevons aujourd’hui Clémentine, une jeune femme qui a subi des violences sexuelles dans l’enfance. Son agresseur était également un enfant, et, très jeune, elle n’avait pas conscience du caractère violent des comportements de ce garçon dont elle était proche. C’est en parlant avec ses camarades de classe qu’elle s’en est rendu compte."
  ],
  "comprendre": "Les violences sexuelles peuvent entraîner un trouble de stress post-traumatique, parfois sous une forme complexe quand elles se répètent, notamment dans l’enfance. Reviviscences, évitement, hypervigilance et dissociation en sont des signes. Des thérapies centrées sur le traumatisme existent. Il n’est jamais trop tard pour en parler.",
  "sources": [
   {
    "nom": "Psycom, Trouble de stress post-traumatique",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/trouble-de-stress-post-traumatique/"
   }
  ],
  "ressources": [
   {
    "nom": "Trouble de stress post-traumatique",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/trouble-de-stress-post-traumatique/",
    "desc": "Comprendre le trouble de stress post-traumatique et ses traitements."
   },
   {
    "nom": "116 006, aide aux victimes",
    "url": "tel:116006",
    "desc": "Numéro d’aide aux victimes, cité par Psycom."
   }
  ],
  "invite": "Clémentine",
  "citation": "J’ai des copines qui m’ont fait comprendre qu’en fait non, c’était pas normal. Elles pouvaient mettre des mots en disant ’c’est des violences et des abus sexuels, non c’est pas normal’",
  "transcription": true
 },
 {
  "slug": "je-sais-pas-si-ca-va",
  "titre": "Je sais pas si ça va",
  "theme": "Santé mentale et milieu artistique",
  "type": "temoignage",
  "duree": 27,
  "date": "30 octobre 2022",
  "saison": 2,
  "episode": 7,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1667203637484-00499639ec8bcd4e4200144fe6ce0300.jpeg",
  "deezer": "448452757",
  "apple": "1000584429062",
  "spotify": "5U6TGKN2pg9fQkMXSwWLMo",
  "description": [
   "Le 9 janvier 2022, Stromae nous faisait part de ses idées suicidaires en chantant L'Enfer au journal télévisé de TF1, le plus écouté de France. Depuis, des sportifs et des artistes ont commencé à parler de leurs troubles de santé psychiques et à s'engager dans cette vague de sensibilisation.",
   "Engagée depuis cette année pour cette cause, avec notamment sa participation au Psychodon, la chanteuse Marie-Flore nous fait le plaisir de venir parler dans cette émission. Elle nous livre son point de vue sur la santé mentale dans le milieu artistique et sur l'impact des réseaux sociaux. Ecrire est pour elle une façon de dire la souffrance, comme l'explique le titre de son dernier album Je sais pas si ça va."
  ],
  "comprendre": "Les métiers artistiques sont souvent précaires. En 2022, une enquête auprès de 518 artistes et professionnels de la musique a relevé que 38 % gagnaient moins de 15 630 € par an. 22 % déclaraient de l’anxiété et 15 % une dépression. Les réseaux sociaux peuvent apporter du soutien, mais un usage excessif peut isoler.",
  "sources": [
   {
    "nom": "Collectif CURA, Santé mentale et bien-être dans l’industrie de la musique, 2022 (étude financée par la GAM et le CNM)",
    "url": "https://cnm.fr/wp-content/uploads/2022/10/CURA-La-DERNIERE-etude-2022.pdf"
   },
   {
    "nom": "Psycom, La santé mentale et le numérique",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/la-sante-mentale-et-le-numerique/"
   }
  ],
  "ressources": [
   {
    "nom": "La santé mentale et le numérique",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/la-sante-mentale-et-le-numerique/",
    "desc": "Les effets des réseaux sociaux sur la santé mentale, et comment s’en protéger."
   }
  ],
  "invite": "Marie-Flore",
  "citation": "Je pense que c’est important de se ressentir, et si on ressent des choses qui nous semblent désagréables il faut en parler, à un ami ou des professionnels, et ne pas laisser les choses s’installer.",
  "transcription": true
 },
 {
  "slug": "un-cheval-sans-nom",
  "titre": "Un cheval sans nom",
  "theme": "Suicide, deuil",
  "type": "temoignage",
  "duree": 62,
  "date": "9 octobre 2022",
  "saison": 2,
  "episode": 6,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1665317259261-0ffe7335a30b0508b692ae9bcdfef265.jpeg",
  "deezer": "442732837",
  "apple": "1000582082481",
  "spotify": "6HQCJGYnyLLQYlJrdINArJ",
  "description": [
   "Avant de vous présenter cet épisode, nous tenons à vous avertir que nous y évoquerons des sujets difficiles, tels que le suicide. Si vous vous sentez mal, n’hésitez pas à reporter votre écoute à un moment plus opportun.",
   "En effet, nous recevons aujourd’hui Elisée, une jeune psychologue dont le père est décédé par suicide. Elle nous parle de son deuil compliqué suite à cet événement si brutal. Elle évoque aussi son double regard de fille et de psychologue, et l’aide que lui a apporté l’association Empreinte à qui elle souhaite dédier cet épisode. On estime que plus de 130 personnes sont impactées par un suicide, et jusqu’à 15 très fortement, notamment la famille et les amis proches."
  ],
  "comprendre": "Penser au suicide est un signal d’alerte sur sa santé mentale. Ces pensées peuvent être passagères. En parler aide : à un proche, à un professionnel ou à une ligne d’écoute comme le 3114. Demander directement à quelqu’un s’il pense au suicide ne lui en donne pas l’idée.",
  "sources": [
   {
    "nom": "Psycom, Quand on a des pensées suicidaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/quand-on-a-des-pensees-suicidaires/"
   }
  ],
  "ressources": [
   {
    "nom": "Quand on a des pensées suicidaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/quand-on-a-des-pensees-suicidaires/",
    "desc": "Que faire quand on a des pensées suicidaires, et comment aider un proche."
   }
  ],
  "invite": "Elisée",
  "citation": "Je n’ai pas honte de lui et je ne veux pas avoir honte de ce qu’il a fait. Donc je ne passe par quatre chemins pour dire les choses. Après c’est sûr que… tu te demandes toujours ce que les gens vont se dire. Est-ce qu’il était fou ?",
  "transcription": true
 },
 {
  "slug": "les-mots-justes",
  "titre": "Les mots justes",
  "theme": "Idées reçues sur la santé mentale",
  "type": "horsserie",
  "duree": 75,
  "date": "14 septembre 2022",
  "saison": 2,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1663147056314-e6e4b4b2c3601ef415aee87bde2076b9.jpeg",
  "deezer": "434067647",
  "apple": "1000579509330",
  "spotify": "1h98k3Q4j3GPWE2UXpmwfF",
  "description": [
   "La maladie mentale, comme on a pu le voir dans nos précédents épisodes reste obscure pour beaucoup. La banalisation de noms de troubles dans le langage courant contribue aussi à minimiser la souffrance des personnes concernées par un trouble psychique.",
   "C’est pour battre en brèche les idées reçues qu’un collectif d’auteurs auquel nous avons eu le plaisir de participer lance aujourd’hui un ouvrage aux éditions de l’Atelier, intitulé « En finir avec les idées fausses sur la psychiatrie et la santé mentale ».",
   "Je reçois aujourd’hui Astrid Chevance, psychiatre et chercheuse, qui a coordonné la rédaction du livre, Héloïse Young et Claire Jaffré, toutes deux également psychiatres, chercheuses et co-autrices. Nous revenons dans cet épisode spécial sur plusieurs concepts dont on parle fréquemment mais qui ne sont pas si simples à définir.",
   "En savoir plus sur le livre"
  ],
  "comprendre": "Les idées reçues sur la santé mentale restent nombreuses. Réduire une personne à son diagnostic, en disant « un bipolaire », alimente la stigmatisation. Celle-ci retarde l’accès aux soins. Psycom recommande des formulations comme « une personne concernée par les troubles bipolaires ».",
  "sources": [
   {
    "nom": "Psycom, Journalistes : pour informer sans stigmatiser",
    "url": "https://www.psycom.org/sinformer/nos-supports-dinformation/journalistes-pour-informer-sans-stigmatiser/"
   },
   {
    "nom": "Psycom, Ce qu’on peut faire contre la stigmatisation",
    "url": "https://www.psycom.org/sinformer/la-stigmatisation/ce-quon-peut-faire-contre-la-stigmatisation/"
   }
  ],
  "ressources": [
   {
    "nom": "En finir avec les idées fausses sur la psychiatrie et la santé mentale",
    "url": "https://editionsatelier.com/boutique/accueil/333-en-finir-avec-les-idees-fausses-sur-la-psychiatrie-et-la-sante-mentale--9782708245709.html",
    "desc": "L’ouvrage collectif présenté dans l’épisode, aux Éditions de l’Atelier."
   },
   {
    "nom": "Ce qu’on peut faire contre la stigmatisation",
    "url": "https://www.psycom.org/sinformer/la-stigmatisation/ce-quon-peut-faire-contre-la-stigmatisation/",
    "desc": "Comprendre la stigmatisation et agir contre elle."
   }
  ],
  "invite": "Astrid Chevance, Héloïse Young, Claire Jaffré",
  "citation": "Ce n’est pas parce qu’on a une maladie chronique qu’on est condamné à vivre mal.",
  "transcription": true
 },
 {
  "slug": "les-ricochets",
  "titre": "Les ricochets",
  "theme": "Maladie mentale et famille",
  "type": "temoignage",
  "duree": 53,
  "date": "10 août 2022",
  "saison": 2,
  "episode": 5,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1660144470525-35c55e5ffe167c681c8b34a4a0b9a99e.jpeg",
  "deezer": "422928587",
  "apple": "1000575706323",
  "spotify": "7hCkXD7dn21fyOoIvt9OVr",
  "description": [
   "Avec Paula, nous avions interrogé la place des enfants dans une famille touchée par un trouble psychique. Qu’en est-il des frères et sœurs de personnes touchées ? Peu de travaux sont réalisés pour étudier la question de grandir avec un frère ou une sœur concerné par un trouble de santé mentale. Aujourd’hui, ces deux angles seront abordés dans le témoignage, puis commentés par une psychologue. En effet, notre témoin nous permet d’aborder la place de la fille, sous un angle nouveau, mais aussi la place de la sœur.",
   "Ainsi, nous recevons Chloé, dont le frère et le père vivent avec un trouble bipolaire. En deuxième partie, Chloé échangera avec Hélène Davtian, psychologue spécialisée dans la prise en charge des fratries qu’elle connait depuis plusieurs années."
  ],
  "comprendre": "Le trouble bipolaire d’un parent, d’un frère ou d’une sœur touche aussi ses proches. L’entourage peut apporter un soutien essentiel, sans remplacer les soignants. Aider sur la durée peut épuiser : il est utile de garder du temps pour soi. Des associations et des programmes de psychoéducation accompagnent les familles, y compris les fratries.",
  "sources": [
   {
    "nom": "Psycom, Troubles bipolaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-bipolaires/"
   },
   {
    "nom": "Psycom, Le soutien d’un proche",
    "url": "https://www.psycom.org/sinformer/le-retablissement/le-soutien-dun-proche/"
   }
  ],
  "ressources": [
   {
    "nom": "Le soutien d’un proche",
    "url": "https://www.psycom.org/sinformer/le-retablissement/le-soutien-dun-proche/",
    "desc": "Soutenir un proche et prendre soin de soi, avec des ressources pour les fratries."
   },
   {
    "nom": "Unafam",
    "url": "https://www.unafam.org/",
    "desc": "Association des familles et amis de personnes vivant avec un trouble psychique : écoute, accueil, formations."
   }
  ],
  "invite": "Chloé & Hélène Davtian",
  "citation": "On lui disait que c’était pas une bonne idée de skier à nouveau. Il est retombé. Il s’est vraiment fait mal, mais je pense qu’il ne sentait peut-être pas la douleur dans ce moment de manie.",
  "transcription": true
 },
 {
  "slug": "chasser-le-spleen",
  "titre": "Chasser le spleen",
  "theme": "Cyclothymie, addictions",
  "type": "temoignage",
  "duree": 42,
  "date": "27 juillet 2022",
  "saison": 2,
  "episode": 4,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1658991132847-47df684d11bb33993ad598bf09b4f2e7.jpeg",
  "deezer": "419271037",
  "apple": "1000571387978",
  "spotify": "22G2PgenGcgbnFPadufseJ",
  "description": [
   "Le spectre des troubles bipolaires comporte plusieurs troubles. Avec Thomas, nous avions déjà évoqué le trouble bipolaire de type 2, qui se différencie du type 1 par une sévérité moindre et l’absence de caractéristiques psychotiques.",
   "Un troisième trouble, moins connu mais plus fréquent, est la cyclothymie. Elle se manifeste par la survenue de périodes d’humeur tantôt déprimée tantôt augmentée, mais dont l’intensité ne suffit pas pour être cliniquement qualifiées d’épisode dépressif majeur ou d’épisode hypomaniaque. Une anxiété forte est souvent présente, au côté de l’abus de substances, telles que l’alcool ou certains médicaments. La cyclothymie concernerait jusqu’à 1% de la population, et pourrait être dans certains cas annonciateurs d’un trouble bipolaire caractérisé de type 2.",
   "Pour en parler, nous sommes aujourd’hui à Tours, chez Lilian, un jeune étudiant en pharmacie qui souffre de ces fluctuations d’humeur imprévisibles. Il nous parle des conséquences de son trouble, de sa prise en charge et du caractère polymorphe des symptômes de la cyclothymie."
  ],
  "comprendre": "La cyclothymie est un trouble de l’humeur. Des périodes d’humeur haute et basse alternent sans atteindre l’intensité d’un épisode maniaque ou dépressif caractérisé. Elle dure au moins deux ans et précède parfois un trouble bipolaire. Elle peut s’accompagner de consommations d’alcool ou de drogues. La psychoéducation est au cœur de l’accompagnement.",
  "sources": [
   {
    "nom": "Manuel MSD, Trouble cyclothymique",
    "url": "https://www.msdmanuals.com/fr/professional/troubles-psychiatriques/troubles-de-l-humeur/trouble-cyclothymique"
   },
   {
    "nom": "Psycom, Troubles bipolaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-bipolaires/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles bipolaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-bipolaires/",
    "desc": "Comprendre les troubles bipolaires et les soins possibles."
   },
   {
    "nom": "Troubles addictifs",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-addictifs/",
    "desc": "Comprendre les addictions et les aides possibles."
   }
  ],
  "invite": "Lilian",
  "citation": "J’ai pu voir un psychologue grâce au CMP parce que j’avais pas forcément les moyens d’en voir un en cabinet. Je pense quand même que ça m’a apporté pas mal de choses de pouvoir discuter avec quelqu’un.",
  "transcription": true
 },
 {
  "slug": "face-au-vide",
  "titre": "Face au vide",
  "theme": "Hyperphagie",
  "type": "temoignage",
  "duree": 69,
  "date": "13 juillet 2022",
  "saison": 2,
  "episode": 3,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1657349256779-e73c5a35d537204f995f2b67f5defe71.jpeg",
  "deezer": "668765591",
  "apple": "1000669208311",
  "spotify": "2EGkVSM89trxQDa66eJ1lW",
  "description": [
   "L’anorexie et la boulimie sont sans doute les troubles des conduites alimentaires les plus connus. Le plus fréquent, pourtant, est l’hyperphagie. Comme son nom l’indique, l’hyperphagie se manifeste principalement par le fait de manger beaucoup. Beaucoup plus qu’une personne non concernée ne pourrait manger dans le même laps de temps.",
   "Après une crise, des sentiments de dégoût de soi, de culpabilité et de honte pointent généralement le bout de leur nez. Contrairement à la boulimie, dans laquelle les crises sont suivies de comportements compensatoires visant à contrôler son poids, l’hyperphagie se caractérise par une absence de compensation et mène souvent au surpoids, voire à l’obésité.",
   "Pour en parler, nous recevons aujourd’hui Assara, une jeune femme qui souffre de ce trouble méconnu mais pourtant fréquent, puisqu’entre 1 personne sur 30 et 1 personne sur 20 en souffrirait. Elle nous parle de son enfance, des relations avec sa famille et du poids qu’a joué le milieu de l’image dans l’émergence de son trouble."
  ],
  "rediff": "11 septembre 2024",
  "comprendre": "La frénésie alimentaire, autrefois appelée hyperphagie boulimique, se traduit par des crises de boulimie sans comportements compensatoires, comme les vomissements. Elle peut entraîner un surpoids. Comme les autres troubles des conduites alimentaires, elle relève d’un suivi associant médecin et psychothérapie.",
  "sources": [
   {
    "nom": "Psycom, Troubles des conduites alimentaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-des-conduites-alimentaires-tca/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles des conduites alimentaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-des-conduites-alimentaires-tca/",
    "desc": "Comprendre les troubles des conduites alimentaires et les soins possibles."
   }
  ],
  "invite": "Assara",
  "citation": "C’est le sentiment qu’on a au moment des crises : un puits sans fin, et il faut le remplir... donc bon courage ! C’est vraiment un trou noir, énorme, un truc béant en moi qu’il faut remplir.",
  "transcription": true
 },
 {
  "slug": "la-piece-manquante",
  "titre": "La pièce manquante",
  "theme": "Aidants, tabou",
  "type": "temoignage",
  "duree": 48,
  "date": "29 juin 2022",
  "saison": 2,
  "episode": 2,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1656486709460-052aa9738defeee999790347fab65209.jpeg",
  "deezer": "399241357",
  "apple": "1000568200611",
  "spotify": "3mQPodFXn8QvrFdmMJnMLK",
  "description": [
   "Un jour ou l’autre, 1 personne sur 5 sera touchée personnellement par un trouble psychique. Statistiquement, il est donc quasiment certain que l’une ou l’un de vos proches connaitra un problème de santé mentale. Au-delà de la souffrance vécue par la personne touchée, qu’en est-il du ressenti de l’entourage, en particulier de la famille, des enfants ?",
   "Dans les réunions associatives, on rencontre souvent des parents d’enfants souffrant d’une pathologie mentale. Les témoignages des filles et fils de se font plus rares. Pourtant, ils existent, leur parole compte. Les enfants peuvent aussi remplir le rôle d’aidant, de proche accompagnant. Sans même s’en rendre compte.",
   "Pour en parler, nous recevons aujourd’hui Paula. Elle a grandi avec une mère « malade », comme disait son père. Et si les mots ont pu manquer à une époque, le tabou et la honte ont fini par être levés. Il aura pourtant fallu du temps pour que Paula trouve enfin la pièce manquante. La pièce qui lui permettra de faire la lumière sur son histoire personnelle et d’aborder ce sujet de façon plus sereine, en famille et à notre micro."
  ],
  "comprendre": "Des enfants et des adolescents aident un parent qui vit avec un trouble psychique : on parle de jeunes aidants. En 2021, 500 000 mineurs de 5 ans ou plus se déclaraient proches aidants, toutes situations confondues. Des associations leur proposent des temps de répit et d’expression, comme les ateliers JADE pour les 8-18 ans.",
  "sources": [
   {
    "nom": "DREES, Études et résultats n° 1255, 2023",
    "url": "https://drees.solidarites-sante.gouv.fr/sites/default/files/2023-02/ER1255.pdf"
   },
   {
    "nom": "Psycom, Le soutien d’un proche",
    "url": "https://www.psycom.org/sinformer/le-retablissement/le-soutien-dun-proche/"
   }
  ],
  "ressources": [
   {
    "nom": "JADE, Jeunes AiDants Ensemble",
    "url": "https://jeunes-aidants.com/",
    "desc": "Ateliers artistiques et séjours de répit pour les jeunes aidants."
   },
   {
    "nom": "Le soutien d’un proche",
    "url": "https://www.psycom.org/sinformer/le-retablissement/le-soutien-dun-proche/",
    "desc": "Soutenir un proche et prendre soin de soi, avec des ressources pour les jeunes."
   }
  ],
  "invite": "Paula",
  "citation": "À partir de là vraiment je dirais que j’ai eu un déclic où je me suis dit, mais là je n’ai plus honte d’en parler.",
  "transcription": true
 },
 {
  "slug": "le-souffle-court",
  "titre": "Le souffle court",
  "theme": "Phobie sociale, dépression",
  "type": "temoignage",
  "duree": 44,
  "date": "15 juin 2022",
  "saison": 2,
  "episode": 1,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1655284881425-e0b49ba14835604c2458655f5d4f757f.jpeg",
  "deezer": "836953632",
  "apple": "1000746767631",
  "spotify": "30XykFhtvdTNg3MzRQYbIG",
  "description": [
   "Touchant un peu moins de 10% de la population, l’anxiété sociale peut être un enfer. Se sentir observé de toute part, avoir l’impression d’être jugé en permanence, avoir honte de choses que les autres n’ont très probablement pas remarquées et surtout qui n’ont rien de honteuses. Ses manifestations sont diverses et envahissantes.",
   "L’être humain est un animal social. Le contact avec l’autre est un besoin ancré au plus profond de nous. Or, quand des tourments rendent ce besoin impossible à satisfaire, cela ne peut être sans conséquence. Les palpitations, maux de ventre, tremblements, rougissements conduisent petit à petit à éviter toute situation sociale, au risque d’un isolement, d’une perte d’emploi, d’une dépression et au final d’un handicap majeur.",
   "L’automédication par l’alcool ou les autres drogues peuvent parfois être utilisées pour lutter contre ces symptômes ; mais ces consommations amènent avec elles d’autres problèmes. Des traitements efficaces existent et il est possible d’aller mieux.",
   "Pour en parler, nous recevons aujourd’hui Guillaume, un jeune homme qui a déclaré une anxiété sociale suite à une agression violente. La dépression n’a pas tardé à lui emboiter le pas. Il a réussi à faire de ses vulnérabilités une force qui le motive au quotidien à faire ce qu’il aime : parler de musique sur sa chaine YouTube, où il est connu sous le nom de Popslay.",
   "Merci de votre fidélité."
  ],
  "rediff": "26 janvier 2026",
  "comprendre": "Le trouble d’anxiété sociale, ou phobie sociale, se traduit par une peur intense des situations sociales et du regard des autres, qui conduit souvent à l’évitement et à l’isolement. Il peut s’accompagner d’un trouble dépressif : humeur triste, perte d’intérêt, baisse d’énergie pendant au moins deux semaines. Les psychothérapies, dont les TCC, et parfois des médicaments permettent d’aller mieux.",
  "sources": [
   {
    "nom": "Psycom, Troubles anxieux et phobies",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-anxieux-et-phobies/"
   },
   {
    "nom": "Psycom, Troubles dépressifs",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-depressifs/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles anxieux et phobies",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-anxieux-et-phobies/",
    "desc": "Comprendre les troubles anxieux et les soins possibles."
   },
   {
    "nom": "Troubles dépressifs",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-depressifs/",
    "desc": "Comprendre les troubles dépressifs et les soins possibles."
   }
  ],
  "invite": "Guillaume",
  "citation": "C’est frustrant, tu perds confiance en toi. C’est un cercle vicieux, parce que tu te dis ’la prochaine fois, je vais juste éviter ce genre de situations, comme ça je n’aurais plus jamais à faire à ça’... sauf que ça s’entretient.",
  "transcription": true
 },
 {
  "slug": "paradis-perdus",
  "titre": "Paradis perdus",
  "theme": "Addictions, dépendance",
  "type": "temoignage",
  "duree": 44,
  "date": "9 février 2022",
  "saison": 1,
  "episode": 18,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1644424715683-229e10bb3607ffd7f9cecbe37f412153.jpeg",
  "deezer": "362237282",
  "apple": "1000550614700",
  "spotify": "2pGfoX30CK32yKjiwJbTMN",
  "description": [
   "Produits sucrés, séries télé, shopping, on a toutes et tous des choses qui nous font du bien et nous réconfortent. On se dit souvent addict à quelque chose, comme si l’addiction était un phénomène banal.",
   "Se pose alors la question de ce qu’est vraiment une addiction. Peut-on utiliser ce mot à toutes les sauces ? Si on pose la question, vous avez sans doute déjà la réponse…",
   "Pour parler des addictions et de la dépendance, nous recevons aujourd’hui le Dr. Jean-Victor Blanc, psychiatre spécialisé en addictologie. Il a publié récemment son deuxième livre Addicts, aux éditions Arkhê. Il nous donne des clés de compréhension de ce que sont vraiment les addictions, de ce qu’elles ne sont pas, mais aussi des actualités dans ce domaine au-delà des classiques tabac et alcool qui laissent progressivement place à de nouveaux produits.",
   "Cet épisode est le dernier de la première saison des Maux Bleus. Merci à toutes et tous de votre fidélité."
  ],
  "comprendre": "Un trouble addictif se reconnaît à une envie forte de consommer, à une difficulté à contrôler sa consommation et à sa poursuite malgré les conséquences. Il peut concerner une substance ou un comportement, comme les jeux d’argent. Les soins associent souvent une équipe d’addictologie et une psychothérapie. Il est possible de se rétablir.",
  "sources": [
   {
    "nom": "Psycom, Troubles addictifs",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-addictifs/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles addictifs",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-addictifs/",
    "desc": "Comprendre les troubles addictifs, les soins et le rôle de l’entourage."
   }
  ],
  "invite": "Dr Jean-Victor Blanc",
  "citation": "Il ne s’agit pas non plus de diaboliser tout comportement plaisant, mais pour le coup de ne pas non plus nier la souffrance qui peut être associée à certains comportements.",
  "transcription": true
 },
 {
  "slug": "franchir-le-pas",
  "titre": "Franchir le pas",
  "theme": "Psychiatrie, santé mentale",
  "type": "temoignage",
  "duree": 57,
  "date": "19 janvier 2022",
  "saison": 1,
  "episode": 17,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1642614355455-903c91f0c7a2e07c2ef203e5f743d1b7.jpeg",
  "deezer": "355679102",
  "apple": "1000548415794",
  "spotify": "7CnglghGeJ78gB6ep2ivJa",
  "description": [
   "Selon une étude parue en 2021, 50% des Français auraient peur d’être jugés négativement s’ils parlaient de leurs difficultés psychiques à leur entourage, et 36% n’en verraient pas l’intérêt. Pourtant, il n’y a aucune honte à souffrir d’un trouble psychique.",
   "Ce sentiment de honte est sans doute dû à l’association encore très présente entre santé mentale et « folie », terme fourre-tout sous lequel on regroupe à peu près tout ce que la société rejette. Parler de sa santé mentale, ou pire encore dire être suivi par un professionnel de santé mentale, reviendrait se mettre à la marge de la société. Les préjugés et clichés sont rudes et persistants autour de la prise en charge psychiatrique et psychologique. En parler et expliquer restent les seules manières de favoriser le franchissement de la porte d’un professionnel pour enfin accepter que la santé mentale ne vaut pas moins que la santé physique.",
   "Je reçois aujourd’hui David Masson, psychiatre spécialisé en réhabilitation psychosociale. Il s’engage au quotidien pour la déstigmatisation de la santé mentale et la lutte contre les idées reçues qui entourent des troubles qui fascinent mais sont caricaturés à outrance, jusqu’à en perdre tout sens. Il démystifie avec nous la prise en charge psychiatrique, afin que celles et ceux qui en ressentent le besoin n’aient plus honte d’aller consulter."
  ],
  "comprendre": "Diagnostic ou pas, une souffrance psychique doit être entendue. Le médecin généraliste peut être un premier interlocuteur. Les centres médico-psychologiques, publics, proposent des soins en grande partie pris en charge par la Sécurité sociale. Pour une souffrance légère ou modérée, Mon soutien psy rembourse des séances chez un psychologue partenaire.",
  "sources": [
   {
    "nom": "Psycom, L’organisation des soins",
    "url": "https://www.psycom.org/sinformer/le-retablissement/les-soins/lorganisation-des-soins/"
   },
   {
    "nom": "Psycom, Mythes et réalités sur la santé mentale, 2022",
    "url": "https://www.psycom.org/wp-content/uploads/2023/11/PSYCOM_MYTHES_ET_REALITES_SM_Affiches_A3_2022.pdf"
   }
  ],
  "ressources": [
   {
    "nom": "Le dictionnaire des lieux",
    "url": "https://www.psycom.org/sorienter/le-dictionnaire-des-lieux/",
    "desc": "Les lieux de soin et d’accompagnement en santé mentale, expliqués."
   },
   {
    "nom": "L’organisation des soins",
    "url": "https://www.psycom.org/sinformer/le-retablissement/les-soins/lorganisation-des-soins/",
    "desc": "Où consulter, et comment les soins sont pris en charge."
   }
  ],
  "invite": "Dr David Masson",
  "citation": "Je suis médecin, mais je suis humain avant tout, et donc humain avec des qualités et plein de défauts.",
  "transcription": true
 },
 {
  "slug": "voyage-voyage",
  "titre": "Voyage, voyage",
  "theme": "Mélancolie délirante, syndrome de Cotard",
  "type": "temoignage",
  "duree": 59,
  "date": "5 janvier 2022",
  "saison": 1,
  "episode": 16,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1641378572862-590c13da77637ac4539159e42993c394.jpeg",
  "deezer": "667736221",
  "apple": "1000547047260",
  "spotify": "0zdnP0YPlguL6Xg5YTcHEX",
  "description": [
   "S’il est possible de mettre certains éléments du réel sur la table commune pour en discuter, il y en a d’autres qui ne se partagent pas. Quand une personne se retrouve entièrement plongée dans une réalité qui lui est propre et qui ne peut être partagée avec autrui, on parle de délire. Etymologiquement, le délire renvoie à l’idée d’une sorte de piste, d’un déraillement.",
   "Sortir des sentiers battus de la réalité peut mener à un long voyage, loin des siens, et loin de soi. Sur les conseils d’un ami, notre invitée a décidé de faire le récit de ce voyage, en collectant autant d’informations qu’elle le pouvait auprès de son entourage. En effet, comment garder la trace d’une expérience aussi intense quand on n’en a quasiment plus aucun souvenir si ce n’est la douleur ?",
   "Je reçois aujourd’hui Anne Révah, professeure de pédopsychiatrie et auteure. Pendant de nombreuses années, elle a cru comprendre la souffrance de ses patients, jusqu’au jour où elle a été happée dans le tourbillon de douleur physique et psychique de la mélancolie délirante. C’est alors qu’elle a pris conscience que, non, elle n’avait pas compris. Cette souffrance est indicible. Elle la touche du doigt dans son roman autobiographique L’intime étrangère."
  ],
  "comprendre": "Certaines dépressions sévères s’accompagnent d’idées délirantes : on parle de mélancolie délirante. Le syndrome de Cotard, rare, peut en faire partie : la personne est convaincue que son corps ou certains de ses organes n’existent plus. Ces situations justifient une hospitalisation d’emblée, puis un traitement associant médicament et psychothérapie.",
  "sources": [
   {
    "nom": "HAS, Dépression de l’adulte : repérage et prise en charge initiale",
    "url": "https://has-sante.fr/jcms/pprd_2974237/fr/depression-de-l-adulte-reperage-et-prise-en-charge-initiale"
   },
   {
    "nom": "Debruyne H. et coll., Cotard’s syndrome: a review, Current Psychiatry Reports, 2009",
    "url": "https://doi.org/10.1007/s11920-009-0031-z"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles dépressifs",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-depressifs/",
    "desc": "Comprendre les troubles dépressifs et les soins possibles."
   }
  ],
  "rediff": "8 septembre 2024",
  "invite": "Pr Anne Révah",
  "citation": "Il n’y a pas eu besoin de m’hospitaliser sous contrainte parce qu’en fait j’étais sur Mars ! Je n’étais plus là. Ils m’ont hospitalisée un vendredi matin ; le lundi, j’avais les premiers électrochocs avec un diagnostic de mélancolie délirante.",
  "transcription": true
 },
 {
  "slug": "sois-belle-et-tais-toi",
  "titre": "Sois belle et tais-toi",
  "theme": "Anorexie, boulimie",
  "type": "temoignage",
  "duree": 70,
  "date": "15 décembre 2021",
  "saison": 1,
  "episode": 15,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1639558235396-e6de839043ce105681faa8ee4d96f094.jpeg",
  "deezer": "348574981",
  "apple": "1000545107654",
  "spotify": "15mq6EO94DKUnC4BJVIpY9",
  "description": [
   "Mettre des mots sur ses maux est souvent une libération. Ce travail de catharsis, souvent difficile, qui consiste à revivre mentalement ses expériences douloureuses pour les coucher sur un support peut lui-même être désagréable, mais il est nécessaire. Parler, c’est un bon moyen d’évacuer ses souffrances. C’est aussi un moyen de transmettre, donner à d’autres des clés pour éviter de vivre les mêmes événements.",
   "Cependant, des questions se posent. Que dire, que taire ? Où poser les limites du témoignage ? Comment ne pas dépasser son rôle et empiéter sur celui des professionnels de santé ? Témoigner, oui. Mais, surtout et avant tout, pour être la porte d’entrée vers une prise en charge professionnelle.",
   "Je reçois aujourd’hui Victoire Maçon-Dauxerre, ancienne mannequin, aujourd’hui comédienne et future psychologue. Elle a mis le doigt dans l’engrenage de l’anorexie notamment après sa rencontre avec le milieu de la mode et ses critères irréalistes. Elle a publié il y a quelques années « Jamais assez maigre », un témoignage dans lequel elle revient sur son expérience. Avec elle, nous parlons du rôle du témoignage, ses avantages, ses limites et elle nous donne son point de vue sur les dérives du milieu de l’image."
  ],
  "comprendre": "L’anorexie mentale associe une perte de poids intentionnelle et une peur de grossir. La boulimie se traduit par des crises où l’on mange beaucoup et vite, suivies de comportements pour éviter la prise de poids, comme les vomissements. Les soins associent suivi médical, rééducation nutritionnelle et psychothérapie.",
  "sources": [
   {
    "nom": "Psycom, Troubles des conduites alimentaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-des-conduites-alimentaires-tca/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles des conduites alimentaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-des-conduites-alimentaires-tca/",
    "desc": "Comprendre les troubles des conduites alimentaires et les soins possibles."
   }
  ],
  "invite": "Victoire Maçon-Dauxerre",
  "citation": "Non, je ne pouvais pas manger dix croissants d’affilée et ne pas grossir ! On aime bien dans la mode faire croire ça, parce que c’est un idéal inaccessible, ça fait rêver tout le monde ! Physiologiquement ça n’arrive à personne..",
  "transcription": true
 },
 {
  "slug": "je-suis-moi",
  "titre": "Je suis moi",
  "theme": "Transidentité",
  "type": "temoignage",
  "duree": 56,
  "date": "1 décembre 2021",
  "saison": 1,
  "episode": 14,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1638376046670-2769e80d7fa6ec14a2eac5873b5eb748.jpeg",
  "deezer": "345413892",
  "apple": "1000543673900",
  "spotify": "1GuMb677cqP0fTgVIMtLSk",
  "description": [
   "Mathieu, c’est le prénom qu’aurait du porter notre invité s’il était né dans un corps de garçon. Cependant, il est né avec un sexe biologique de fille. Les années passant, il s’est rendu compte que ce qu’il était au fond de lui n’était pas ce que son corps lui imposait d’être : il préférait les jeux culturellement pratiqués par les garçons, il préférait qu’on le genre au masculin et qu’on utilise un pendant masculin de son prénom de naissance.",
   "Reçue avec bienveillance par ses amis et sa famille, la discordance entre son genre et celui qu'on lui avait assigné à la naissance l’a malgré tout fait souffrir pendant plusieurs années avant de trouver un chemin vers le mieux-être. A l’heure actuelle, il n’est pas possible d’avoir une estimation fiable du nombre de personnes concernées par la transidentité, en raison des représentations sociétales ancrées qui ne favorisent ni la reconnaissance, ni l’accompagnement vers l’accomplissement de soi.",
   "Je reçois aujourd’hui Charly, un jeune homme qui a souhaité s’exprimer sur le vécu de sa transidentité et sur le parcours qu’il a suivi pour enfin se sentir bien dans sa tête et bien dans son corps. Après notre entretien, il nous a confié que malgré les difficultés qu’il a du traverser, il est aujourd’hui heureux. Heureux de simplement pouvoir être lui."
  ],
  "comprendre": "Une personne trans a une identité de genre qui ne correspond pas au sexe assigné à sa naissance. La transidentité n’est pas un trouble psychique : l’OMS l’a retirée de cette catégorie en 2019. Les discriminations restent fréquentes : en France, 64 % des personnes trans en déclarent une dans l’année. Elles créent un stress chronique qui pèse sur la santé mentale.",
  "sources": [
   {
    "nom": "HAS, Transition de genre : premières recommandations sur la prise en charge de l’adulte, 2025",
    "url": "https://has-sante.fr/jcms/p_3636602/fr/transition-de-genre-la-has-publie-les-premieres-recommandations-sur-la-prise-en-charge-medicale-de-l-adulte"
   },
   {
    "nom": "Psycom, La santé mentale des LGBT+",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/la-sante-mentale-des-lgbt/"
   }
  ],
  "ressources": [
   {
    "nom": "La santé mentale des LGBT+",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/la-sante-mentale-des-lgbt/",
    "desc": "Repères sur la santé mentale des personnes LGBT+ et les lieux de soutien."
   }
  ],
  "invite": "Charly",
  "citation": "Je demandais toujours à être genré au masculin pour le jeu, parce que ça me faisait du bien. Ca me faisait me sentir plus moi. Je ne savais pas que c’était la transidentité, juste je me sentais mieux quand on me disait IL",
  "transcription": true
 },
 {
  "slug": "je-t-aime-moi-non-plus",
  "titre": "Je t’aime, moi non plus",
  "theme": "Trouble de la personnalité borderline",
  "type": "temoignage",
  "duree": 45,
  "date": "17 novembre 2021",
  "saison": 1,
  "episode": 13,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1637163493667-bffbbc88ae2b515d26693180d4d5a0a5.jpeg",
  "deezer": "664582101",
  "apple": "1000542274504",
  "spotify": "1nzA8GzVBqrjarlV217prW",
  "description": [
   "Borderline. Un mot, comme ça. Souvent utilisé pour qualifier des propos à la limite du tolérable, ou quelqu’un se comportant de manière inappropriée. Ce que beaucoup ignorent encore, c’est que ce terme est également le nom d’un trouble de la personnalité.",
   "Le trouble de la personnalité borderline, ou état-limite, touche plus d’une personne sur 50. La personne qui en souffre doit souvent réaliser un travail permanent d’équilibriste pour réussir à maintenir une certaine stabilité de l’image de soi, de l’humeur, des émotions et des relations, tant à soi qu’aux autres. Entre idéalisation et détestation, la vie sociale et l’estime de soi s’en trouvent fortement impactées. Peur de l’abandon, colères féroces, comportements impulsifs, ou encore automutilations comptent parmi les principaux symptômes de l’état-limite.",
   "Je reçois aujourd’hui Edwige, une jeune femme souffrant de ce trouble méconnu. Elle nous parle de son histoire, de ses relations amicales et familiales historiquement mouvementées, mais nous dit aussi qu’il est possible de trouver son équilibre et mener une vie épanouissante."
  ],
  "rediff": "28 août 2024",
  "comprendre": "Le trouble de la personnalité borderline se caractérise par une instabilité émotionnelle durable : émotions difficiles à réguler, relations intenses, peur de l’abandon, image de soi fluctuante, impulsivité. Il débute en général à l’adolescence. Les psychothérapies sont l’approche la plus efficace. Il est possible de se rétablir.",
  "sources": [
   {
    "nom": "Psycom, Trouble de la personnalité borderline",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/trouble-de-la-personnalite-borderline/"
   }
  ],
  "ressources": [
   {
    "nom": "Trouble de la personnalité borderline",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/trouble-de-la-personnalite-borderline/",
    "desc": "Comprendre le trouble borderline et les psychothérapies recommandées."
   }
  ],
  "invite": "Edwige",
  "citation": "Je pense que la pire relation, c’est avec ma sœur. Elle ne me parle plus depuis quatre ans, parce que suis malade justement. Moi je me dis malade. On n’est pas obligé de se dire malade, moi je me dis malade en l’occurrence.",
  "transcription": true
 },
 {
  "slug": "apres-toi-le-deluge",
  "titre": "Après toi, le déluge",
  "theme": "Stress post-traumatique",
  "type": "temoignage",
  "duree": 38,
  "date": "3 novembre 2021",
  "saison": 1,
  "episode": 12,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1635954489910-59dc950bf2c65f65113f9b369d50fdda.jpeg",
  "deezer": "338937282",
  "apple": "1000540678761",
  "spotify": "5vcvhKvS1CfA6dn5159oHQ",
  "description": [
   "Attentat, terrain de guerre, accident grave, agression physique, migration forcée, viol, malheureusement, nous sommes toutes et tous susceptibles de subir un jour un événements qui laissera des séquelles psychiques au long court. Dans certains cas, notamment lorsque le traumatisme survient pendant l'enfance, l’événement traumatique peut être suivi de multiples manifestations insidieuses : troubles anxieux et dépressif, phobies, évitement, cauchemars, …",
   "Jusqu’au jour où le passé refait vraiment surface, comme un éclair dans le brouillard. C’est à partir de là que le travail de reconstruction peut commencer. Un chemin parfois long et sinueux mais dont il est possible d’arriver au bout.",
   "Je reçois aujourd’hui Macha, une jeune femme qui a souffert d’un syndrome de stress post-traumatique consécutif à plusieurs viols qu'elle a subis pendant son enfance et sa vie étudiante. Elle a co-fondé l’initiative HelloPsycho, un site de ressources en santé mentale destinées aux jeunes."
  ],
  "comprendre": "Un trouble de stress post-traumatique peut s’installer quand, après un événement traumatisant, souvenirs envahissants, cauchemars ou vigilance excessive persistent plusieurs semaines. L’évitement et la dissociation en font souvent partie. Les TCC centrées sur le traumatisme et l’EMDR sont recommandées. Il n’est jamais trop tard pour se faire aider.",
  "sources": [
   {
    "nom": "Psycom, Trouble de stress post-traumatique",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/trouble-de-stress-post-traumatique/"
   }
  ],
  "ressources": [
   {
    "nom": "Trouble de stress post-traumatique",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/trouble-de-stress-post-traumatique/",
    "desc": "Comprendre le trouble de stress post-traumatique et ses traitements."
   }
  ],
  "invite": "Macha",
  "citation": "Je me sentais honteuse, je me sentais sale. J’ai commencé à m’automutiler... pour ressentir une douleur physique plutôt qu’une douleur psychologique.",
  "transcription": true
 },
 {
  "slug": "le-carillon-magique",
  "titre": "Le carillon magique",
  "theme": "Prévention du suicide",
  "type": "horsserie",
  "duree": 59,
  "date": "30 septembre 2021",
  "saison": 1,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1632740155405-a8905bf0b0b1a84604fe9a6ec99fe7fc.jpeg",
  "deezer": "331084272",
  "apple": "1000537162948",
  "spotify": "2MGLr23cGVO88sWKMD58jO",
  "description": [
   "Chez les jeunes, le suicide est la deuxième cause de mortalité après les accidents de la route. Au total, on compte chaque année en France plus de 9000 décès par suicide et plus de 200 000 tentatives. Contrairement à ce que l’on a tendance à croire, le passage à l’acte suicidaire n’a pas d’origine unique et tous les groupes de la population ne sont pas également touchés.",
   "Il est également commun de penser que parler de suicide serait dangereux car cela pourrait déclencher des passages à l’acte. On en fait donc un tabou qui ne favorise ni les relations d’aide et de soutien, ni la prise en charge. Nous nous devons d’aborder tous les sujets, surtout ceux dont on a fait des tabous. En parler, oui. Mais pas n’importe comment. C’est là que se situe le véritable enjeu.",
   "Nous sommes aujourd’hui à Lille avec Nathalie Pauwels et Charles-Edouard Notredame, respectivement chargée de développement et coordinateur du programme Papageno pour la prévention de la contagion suicidaire et qui lancent aujourd’hui la ligne nationale de prévention du suicide (3114)."
  ],
  "comprendre": "Penser au suicide est un signal d’alerte sur sa santé mentale. Ces pensées peuvent être passagères. En parler aide : à un proche, à un professionnel ou à une ligne d’écoute comme le 3114. Demander directement à quelqu’un s’il pense au suicide ne lui en donne pas l’idée.",
  "sources": [
   {
    "nom": "Psycom, Quand on a des pensées suicidaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/quand-on-a-des-pensees-suicidaires/"
   }
  ],
  "ressources": [
   {
    "nom": "Quand on a des pensées suicidaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/quand-on-a-des-pensees-suicidaires/",
    "desc": "Que faire quand on a des pensées suicidaires, et comment aider un proche."
   }
  ],
  "invite": "Charles-Edouard Notredame & Nathalie Pauwels",
  "citation": "On peut parler du suicide, je dirais même qu’on doit parler du suicide, mais on ne doit pas en parler n’importe comment.",
  "transcription": true
 },
 {
  "slug": "sur-un-arbre-perche",
  "titre": "Sur un arbre perché",
  "theme": "Schizophrénie, pair-aidance",
  "type": "temoignage",
  "duree": 49,
  "date": "15 septembre 2021",
  "saison": 1,
  "episode": 11,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1631605797048-ee682c7e28951e49f52c7d75b51809f1.jpeg",
  "deezer": "327549002",
  "apple": "1000535466886",
  "spotify": "7soksWBP2IMpsstNH9N1yq",
  "description": [
   "Les troubles schizophréniques sont l’archétype des troubles psychiques stigmatisés. On en a tellement dénaturé le nom que les médias l’utilisent la plupart du temps pour désigner tout autre chose. Ils touchent environ 1% de la population, soit environ 600 000 personnes en France.",
   "Loin des clichés véhiculés dans les films d’horreur, les schizophrénies sont des troubles complexes qui peuvent revêtir de nombreuses apparences, allant des hallucinations et idées délirantes au retrait social et à la perte du plaisir, en passant par des difficultés cognitives. On est loin de l’image du schizophrène tueur en série.",
   "Je reçois aujourd’hui Lucille, une jeune femme souffrant de troubles schizophréniques, qui, en tant que médiatrice de santé paire, accompagne d’autres personnes après leur diagnostic. Elle s’engage aussi pour l’inclusion des personnes avec un trouble psychique avec son association La Maison Perchée."
  ],
  "comprendre": "Les troubles schizophréniques modifient la perception et la pensée. Ils associent des symptômes positifs, comme des idées délirantes ou des hallucinations, et des symptômes négatifs, comme le repli sur soi. Les soins associent souvent antipsychotiques, psychothérapies et remédiation cognitive. L’entraide entre pairs peut beaucoup aider. Il est possible de se rétablir.",
  "sources": [
   {
    "nom": "Psycom, Troubles schizophréniques",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-schizophreniques/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles schizophréniques",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-schizophreniques/",
    "desc": "Comprendre les troubles schizophréniques, les soins et le rôle des proches."
   },
   {
    "nom": "Les associations d’entraide",
    "url": "https://www.psycom.org/sorienter/les-associations-dentraide/",
    "desc": "Associations de personnes concernées et de proches, recensées par Psycom."
   }
  ],
  "invite": "Lucille",
  "citation": "Qu’ils aient coupé les ponts suite à ce qui m’est arrivé, ça m’a fait du mal. Mais je me dis aussi qu’ils n’en valaient pas forcément la peine, parce que moi j’avais été là pour eux.",
  "transcription": true
 },
 {
  "slug": "une-chanson-douce",
  "titre": "Une chanson douce",
  "theme": "Enfance, adolescence, parentalité et pédopsychiatrie",
  "type": "temoignage",
  "duree": 67,
  "date": "1 septembre 2021",
  "saison": 1,
  "episode": 10,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1630522644086-cf5620f0a5305769eaa0d1672ab83b4e.jpeg",
  "deezer": "324630652",
  "apple": "1000534038327",
  "spotify": "7q2FhkaODWAJf8kucFZ2Fd",
  "description": [
   "Loin du conte de fée que l’on pourrait s’imaginer, l’enfance est une période mouvementée durant laquelle beaucoup de choses se passent. Les enfants et adolescents ne vivent pas dans un monde enchanté et déconnecté des tracas de la vie. Ils sont très sensibles à ce qui les entoure, et ont souvent une compréhension bien plus fine que celle que l’on croit. D’où l’importance de parler de tout avec les plus jeunes, souvent assoiffés de découvertes.",
   "On sait que la grande majorité des troubles psychiques se déclare avant l’âge de 25 ans. Cette période de la vie est donc capitale pour le repérage et la prise en charge précoce de la santé mentale. Aussi, les personnes migrantes et leurs enfants se retrouvent souvent dans une situation difficile dans un pays qui souvent n’est pas en mesure de leur offrir des soins adaptés.",
   "Pour évoquer ces sujets, je reçois aujourd’hui le Pr. Marie-Rose Moro, psychiatre de l’enfant et de l’adolescent, professeure des universités, cheffe de service de la Maison de Solenn, et, entre autres, directrice de la revue L’Autre, qui nous fait l’honneur d’être avec nous. Elle publie cette année « 50 questions sur les bébés, les enfants et les adolescents. Comment devenir des parents ordinaires ? » et « Quand ça va, quand ça va pas. Leur(s) famille(s) expliquée(s) aux enfants et aux parents ! ».",
   "Aujourd’hui, nous parlerons de l’enfance, de l’adolescence, de la situation de la pédopsychiatrie et des recherches et actions pour promouvoir la santé mentale des personnes en situation difficile, comme les personnes migrantes."
  ],
  "comprendre": "Environ la moitié des troubles psychiques se manifestent avant 14 ans. Repérée tôt, une souffrance chez l’enfant peut souvent s’améliorer rapidement. Pour les familles migrantes, des consultations transculturelles réunissent plusieurs thérapeutes de cultures différentes, avec un interprète si besoin. Elles sont proposées quand les soins habituels n’ont pas suffi.",
  "sources": [
   {
    "nom": "Santé.fr, Prenez soin de votre santé mentale à tous les âges de la vie, 2025",
    "url": "https://www.sante.fr/prenez-soin-de-votre-sante-mentale-tous-les-ages-de-la-vie"
   },
   {
    "nom": "Psycom, La santé mentale des enfants",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/la-sante-mentale-des-enfants/"
   },
   {
    "nom": "AP-HP, Les consultations transculturelles, 2025",
    "url": "https://www.aphp.fr/actualites/les-consultations-transculturelles-une-offre-de-soins-psychiatriques-pionniere-pour-les"
   }
  ],
  "ressources": [
   {
    "nom": "La santé mentale des enfants",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/la-sante-mentale-des-enfants/",
    "desc": "Repérer une souffrance chez l’enfant et savoir à qui s’adresser."
   }
  ],
  "invite": "Marie-Rose Moro",
  "citation": "S’asseoir tranquillement, parler avec eux, et leur dire de manière bienveillante peut-être il y a quelque chose qui t’inquiète et c’est ça qui te fait mal.",
  "transcription": true
 },
 {
  "slug": "et-maintenant",
  "titre": "Et maintenant",
  "theme": "Stigmatisation, rétablissement, insertion",
  "type": "horsserie",
  "duree": 74,
  "date": "18 août 2021",
  "saison": 1,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1629097987065-149a214ecab7dd6e0d438f07ebecae49.jpeg",
  "deezer": "321777782",
  "apple": "1000532426458",
  "spotify": "7gUik02vKBBsg6GFJhWwwm",
  "description": [
   "Les troubles psychiques peuvent avoir de nombreuses répercussions sur le quotidien comme l’isolement social, ou des difficultés à trouver un emploi et à s’y maintenir.",
   "Bien entendu, les symptômes des troubles psychiques peuvent restreindre au moins temporairement les possibilités qui s’offrent à l’individu. Cependant, il serait illusoire de croire que le fardeau de la maladie expliquerait tout. Une large part de la mise au ban, consciente ou non, des personnes souffrant de troubles psychiques trouve son origine dans la vision péjorative qu’a la société de ces troubles. Ces pensées excluantes forment ce qu’on appelle la stigmatisation. Et quand la pensée se traduit en actes, on parle de discrimination.",
   "Le taux de chômage des personnes en situation de handicap est doublé par rapport à celui de la population générale, et il semble que les personnes en situation de handicap psychique soient encore plus affectées. Selon le Défenseur des droits, l’état de santé et le handicap sont la première cause de discrimination en France. Or, le travail peut être un puissant moteur du rétablissement : il contribue à l’inclusion sociale, à la construction de l’individu, mais aussi à son estime de soi. Tous ces facteurs sont à même d’améliorer la qualité de vie de l’individu et de favoriser son rétablissement personnel.",
   "Pour évoquer ces sujets importants, je reçois aujourd’hui le Dr. Nicolas Rainteau, psychiatre au CHU de Montpelier et au C2R Jean Minvielle. Il fait avec nous le point sur la situation et sur les pistes d’amélioration qu’il tente de mettre en œuvre en proposant une prise en charge personnalisée et humaine au plus proche des besoins de chacune et chacun."
  ],
  "comprendre": "Se rétablir n’est pas synonyme de guérir : le trouble peut rester présent sans empêcher de faire des projets. Penser que les personnes concernées ne peuvent pas travailler est une idée reçue. La stigmatisation freine pourtant l’accès aux soins et à l’emploi. L’emploi accompagné, avec un job coach, aide à trouver et à garder un emploi.",
  "sources": [
   {
    "nom": "Psycom, Le rétablissement des troubles psychiques",
    "url": "https://www.psycom.org/sinformer/le-retablissement/le-retablissement-des-troubles-psy/"
   },
   {
    "nom": "Psycom, Ce qu’on peut faire contre la stigmatisation",
    "url": "https://www.psycom.org/sinformer/la-stigmatisation/ce-quon-peut-faire-contre-la-stigmatisation/"
   },
   {
    "nom": "Mon parcours handicap, Être salarié avec un dispositif d’emploi accompagné",
    "url": "https://www.monparcourshandicap.gouv.fr/emploi/etre-salarie-en-milieu-ordinaire-avec-un-dispositif-demploi-accompagne"
   }
  ],
  "ressources": [
   {
    "nom": "L’emploi accompagné",
    "url": "https://www.monparcourshandicap.gouv.fr/emploi/etre-salarie-en-milieu-ordinaire-avec-un-dispositif-demploi-accompagne",
    "desc": "Le dispositif, les conditions d’accès et le rôle du job coach."
   },
   {
    "nom": "Ce qu’on peut faire contre la stigmatisation",
    "url": "https://www.psycom.org/sinformer/la-stigmatisation/ce-quon-peut-faire-contre-la-stigmatisation/",
    "desc": "Comprendre la stigmatisation et agir contre elle."
   }
  ],
  "invite": "Nicolas Rainteau",
  "citation": "Je pense que protéger de la vie n’a jamais protégé de la maladie.",
  "transcription": true
 },
 {
  "slug": "les-assiettes-chinoises",
  "titre": "Les assiettes chinoises",
  "theme": "Schizophrénie et famille",
  "type": "temoignage",
  "duree": 45,
  "date": "4 août 2021",
  "saison": 1,
  "episode": 9,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1628099472949-71d7ad73b6eda2874fefcced50afaf84.jpeg",
  "deezer": "318863842",
  "apple": "1000531023571",
  "spotify": "3bbPnkBcbohXtOHF9drzIr",
  "description": [
   "La schizophrénie à début précoce est une forme très rare, qui ne représenterait en tout et pour tout que 1 à 2% des cas de troubles schizophréniques, eux-mêmes déjà peu fréquents. En raison de clichés erronés et stigmatisants qui perdurent malgré la multiplicité des sources d’information existantes, la schizophrénie a mauvaise presse et est souvent assimilée à tort à la violence.",
   "Déjà quand les troubles apparaissent à l’âge adulte, l’individu se retrouve fréquemment mis au ban dune société qui ne comprend pas la maladie psychique et préfère y rester totalement hermétique. Alors, quand la première crise psychotique intervient dans l’enfance, c’est tout le système familial qui est chamboulé, désorienté et surtout abandonné à son sort, face à un système de santé qui n’est pas en mesure d’offrir une prise en charge adaptée. C’est alors que le combat commence. Pas le combat contre la maladie, mais le combat pour la vie.",
   "Je reçois aujourd’hui Alexandra, une mère de famille, ancienne infirmière en psychiatrie, qui nous parle des troubles de son fils Nathan et du combat qu’elle mène au quotidien pour lui permettre de vivre sa vie d’adolescent comme les autres et trouver des solutions pour le guider vers le rétablissement. En deuxième partie d’émission, nous entendrons Nathan qui a tenu à s’exprimer pour la première fois et que nous remercions chaleureusement."
  ],
  "comprendre": "Les troubles schizophréniques modifient la perception et la pensée, avec des symptômes positifs, comme des hallucinations, et négatifs, comme le repli sur soi. Il est possible de se rétablir. Les proches peuvent repérer les signes de mal-être, aider à consulter et suivre des programmes qui leur sont destinés, comme ProFamille.",
  "sources": [
   {
    "nom": "Psycom, Troubles schizophréniques",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-schizophreniques/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles schizophréniques",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-schizophreniques/",
    "desc": "Comprendre les troubles schizophréniques, les soins et le rôle des proches."
   }
  ],
  "invite": "Alexandra & Nathan",
  "citation": "Depuis le début des troubles j’étais tellement sidérée et affectée par la solitude que l’on peut ressentir à travers ces parcours-là que je me suis dit ’c’est pas possible en fait !’.",
  "transcription": true
 },
 {
  "slug": "jusque-la-tout-va-bien",
  "titre": "Jusque là, tout va bien",
  "theme": "Trouble panique avec agoraphobie",
  "type": "temoignage",
  "duree": 47,
  "date": "22 juillet 2021",
  "saison": 1,
  "episode": 8,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1626931515819-460867915f85e655ad4cb69515249347.jpeg",
  "deezer": "316584552",
  "apple": "1000529661684",
  "spotify": "3gKAuifPWJEcUpHLtiKrys",
  "description": [
   "Jusqu’à 3 Français sur 100 connaitront un jour dans leur vie une attaque de panique. Ces crises d’angoisse se manifestent par l’apparition brutale d’une peur intense associée à l’idée qu’une catastrophe va se produire de manière imminente. La première fois, la personne ne comprend pas ce qui lui arrive, elle peut avoir l’impression qu’elle va mourir ou sombrer « dans la folie ». Au-delà de la souffrance psychique que provoquent ces crises, des sensations corporelles désagréables telles que des nausées ou des vertiges sont souvent présentes.",
   "La durée de ces attaques de panique peut varier, et le contrecoup peut être dur. C’est après la première d’entre elles que le trouble s’installe, avec la peur intense et incessante qu’une nouvelle crise survienne. Cette angoisse permanente conduit souvent à des conduites d’évitement de certaines situations : transports en commun, salles de concert, lieu de travail, etc.",
   "Dans deux tiers des cas, le trouble panique s’accompagne d’une agoraphobie, c’est-à-dire une peur des grands espaces et des lieux publics, notamment ceux dont il serait difficile de s’échapper facilement.",
   "Je reçois aujourd’hui Alexis, un trentenaire fringant, qui nous parle de sa première attaque de panique, de ses angoisses omniprésentes, de la manière dont ce trouble a modifié sa vie quotidienne, mais aussi et surtout comment il parvient aujourd’hui à trouver l’apaisement et revenir à un quotidien plus serein."
  ],
  "comprendre": "Le trouble panique s’installe quand la peur de refaire une attaque de panique entretient un cercle vicieux. Il s’accompagne souvent d’agoraphobie : la peur des transports, des foules ou des lieux d’où il serait difficile de sortir, qui conduit à les éviter. Les TCC, avec une exposition progressive, sont recommandées.",
  "sources": [
   {
    "nom": "Psycom, Troubles anxieux et phobies",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-anxieux-et-phobies/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles anxieux et phobies",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-anxieux-et-phobies/",
    "desc": "Comprendre les troubles anxieux et les soins possibles."
   }
  ],
  "invite": "Alexis",
  "citation": "Je sais que moi ça m’aide au quotidien de voir que je suis pas seul, ça revient, mais je ne suis pas seul.",
  "transcription": true
 },
 {
  "slug": "la-prison-de-verre",
  "titre": "La prison de verre",
  "theme": "Addiction, alcoolisme",
  "type": "temoignage",
  "duree": 59,
  "date": "7 juillet 2021",
  "saison": 1,
  "episode": 7,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1625670026029-c0d0e4159168d7d01f96f205f9c8f6ce.jpeg",
  "deezer": "824443492",
  "apple": "1000741815678",
  "spotify": "14ay9tBJ3xGuEHIBDtHaza",
  "description": [
   "En France, la consommation d’alcool est banalisée, et souvent socialement valorisée : 1 Français sur 10 en consomme au quotidien, et 60% des collégiens ont déjà bu de l’alcool. Pourtant, même à faible dose, l’alcool a des conséquences délétères sur la santé de l’individu.",
   "Quand la consommation commence tôt, l’alcool peut devenir un élément central de la construction identitaire. Il peut aussi permettre de vaincre sa timidité ou servir de béquille face à un mal-être psychique, mais ce masque alcoolisé n’est qu’un leurre qui masque les cris, les SOS. Cet usage nocif chez les plus jeunes peut avoir des conséquences dramatiques : déscolarisation, rupture familiale, impact sur le développement, conduites à risques, etc.",
   "Mais le rétablissement est possible. Psychothérapies, médicaments, groupes de parole et d’entraide, hospitalisation : il existe diverses méthodes pour sortir du cercle vicieux de la dépendance. Encore faut-il avoir le déclic pour se rendre compte du caractère problématique de sa consommation. Cette sortie du déni est sans doute l’étape la plus difficile.",
   "Je reçois aujourd’hui Baptiste, un jeune homme qui a souffert d’alcoolodépendance pendant 10 ans. Il nous raconte comment il s’est retrouvé pris au piège dans un vaisseau de verre, et comment il en est sorti, notamment par la co-écriture de son témoignage « D’avoir trop trinqué, ma vie s’est arrêtée » avec Judith Lossman et par son activité de patient-expert pour accompagner celles et ceux qui sont aujourd’hui aux prises avec l’alcool vers un monde où le plus beau reste à faire."
  ],
  "rediff": "18 décembre 2025",
  "comprendre": "Un trouble addictif se reconnaît à une envie forte de consommer, à une difficulté à contrôler sa consommation et à sa poursuite malgré les conséquences. L’alcool fait partie des substances concernées. Les soins associent souvent une équipe d’addictologie et une psychothérapie. Il est possible de se rétablir.",
  "sources": [
   {
    "nom": "Psycom, Troubles addictifs",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-addictifs/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles addictifs",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-addictifs/",
    "desc": "Comprendre les troubles addictifs, les soins et le rôle de l’entourage."
   }
  ],
  "invite": "Baptiste",
  "citation": "Je me suis très longtemps senti coupable avec beaucoup de honte […]. Dans la sobriété je me suis rendu compte d’une seule chose, c’est que je n’étais pas une mauvaise personne.",
  "transcription": true
 },
 {
  "slug": "attire-par-les-etoiles",
  "titre": "Attiré par les étoiles",
  "theme": "Troubles bipolaires",
  "type": "temoignage",
  "duree": 64,
  "date": "23 juin 2021",
  "saison": 1,
  "episode": 6,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1624174497987-65f66d0ca685d707427198a42fee049a.jpeg",
  "deezer": "310111742",
  "apple": "1000526665522",
  "spotify": "3Zy5pwE4yDE5rTtDT9eA6r",
  "description": [
   "Ils touchent moins de 2% de la population et pourtant, à entendre les bruits de couloir, on a l’impression que tout le monde en souffre. Je parle bien entendu des troubles bipolaires. Le terme est largement détourné de son sens premier, pour qualifier une personne ambivalente, changeante ou lunatique. La réalité est autre.",
   "Les troubles bipolaires sont des troubles de l’humeur complexes, qui peuvent s’exprimer de plusieurs manières : phases maniaques, phases hypomaniaques, phases dépressives, euthymie, états mixtes, c’est une véritable palette d’états qui va au-delà de la simplification induite par la notion de bipolarité. Entre le tout blanc et le tout noir, il y a une infinité de nuances.",
   "Je reçois aujourd’hui Thomas, un jeune homme souffrant de troubles bipolaires de type II. Il nous raconte comment il vit son trouble au quotidien, et nous explique son choix personnel de ne bénéficier que d’une prise en charge psychothérapique pour apprendre à cohabiter avec la maladie."
  ],
  "comprendre": "Les troubles bipolaires se caractérisent par une variation anormale de l’humeur : des phases d’excitation, maniaques ou hypomaniaques, alternent avec des phases de dépression, séparées par des périodes de stabilité. Les stabilisateurs de l’humeur, la psychothérapie et la psychoéducation aident à prévenir les rechutes. Il est possible de se rétablir.",
  "sources": [
   {
    "nom": "Psycom, Troubles bipolaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-bipolaires/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles bipolaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-bipolaires/",
    "desc": "Comprendre les troubles bipolaires et les soins possibles."
   }
  ],
  "invite": "Thomas",
  "citation": "La frontière je la cerne, je l’ai nommée, je la repère et j’ai réussi à créer cette géographie de savoir ce qui m’appartient et ce qui ne m’appartient pas.",
  "transcription": true
 },
 {
  "slug": "le-syndrome-de-l-imposteur",
  "titre": "Le syndrome de l’imposteur",
  "theme": "Dépression, anxiété",
  "type": "temoignage",
  "duree": 60,
  "date": "9 juin 2021",
  "saison": 1,
  "episode": 5,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1623265959376-6c5fa29f4bc6ff4d1f101d9337c636a4.jpeg",
  "deezer": "306815982",
  "apple": "1000524879934",
  "spotify": "6cky0dFVa9zv36ZSQHaZJN",
  "description": [
   "Vouloir être la meilleure, penser que la chance est la seule cause de sa réussite, ne pas se sentir légitime, ne pas trouver sa place, se trouver stupide et pas à la hauteur. On dit souvent que le mieux est l’ennemi du bien. Le mieux peut parfois aussi s’avérer être l’ennemi du bien-être.",
   "Savant mélange d’anxiété de performance, de honte, de perfectionnisme poussé à l’extrême, d’une faible estime de soi et d’une dévalorisation de ses réussites, le syndrome de l’imposteur est relativement fréquent. Il touche notamment beaucoup d’étudiants, et en réalité plus de 60% de la population à un moment ou l’autre de la vie.",
   "Si le terme de syndrome de l’imposteur peut être critiqué dans la mesure où il ne s’agit pas d’une pathologie, ce sentiment d’être un imposteur n’en demeure pas moins une réalité. Quand faire au mieux devient une souffrance, les troubles dépressifs attendent souvent au tournant.",
   "Je reçois aujourd’hui Leila, étudiante à Sciences Po et cofondatrice de l’association Stimuli, qui nous explique les difficultés qu’elle éprouve pour trouver sa place dans un milieu auquel elle considère ne pas appartenir. Elle retrace avec nous son parcours, de son enfance au Maroc jusqu’à sa prise en charge actuelle pour ce qui s’est avéré être un trouble anxieux généralisé, doublé d’une dépression, en passant par son engagement contre la stigmatisation et pour la sensibilisation aux troubles psychiques."
  ],
  "comprendre": "Les troubles dépressifs associent une humeur triste, une perte d’intérêt et une baisse d’énergie pendant au moins deux semaines. Ils s’accompagnent souvent d’anxiété : soucis excessifs, tensions, troubles du sommeil. Il est possible de se rétablir, avec une psychothérapie et, si besoin, des médicaments.",
  "sources": [
   {
    "nom": "Psycom, Troubles dépressifs",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-depressifs/"
   },
   {
    "nom": "Psycom, Troubles anxieux et phobies",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-anxieux-et-phobies/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles dépressifs",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-depressifs/",
    "desc": "Comprendre les troubles dépressifs et les soins possibles."
   },
   {
    "nom": "Troubles anxieux et phobies",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-anxieux-et-phobies/",
    "desc": "Comprendre les troubles anxieux et les soins possibles."
   }
  ],
  "invite": "Leila",
  "citation": "Je continue à voir ma psychiatre, parce que je continue encore mon traitement aujourd’hui et encore une fois, je pense que prendre des médicaments sans psychothérapie c’est vraiment à proscrire !",
  "transcription": true
 },
 {
  "slug": "nomoretca",
  "titre": "#NoMoreTCA",
  "theme": "Anorexie masculine, boulimie, hyperphagie",
  "type": "horsserie",
  "duree": 36,
  "date": "1 juin 2021",
  "saison": 1,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1622356522929-9dcc1b72bd255322c7344ac45655fa17.jpeg",
  "deezer": "305157942",
  "apple": "1000523850560",
  "spotify": "4oYpXABvw7l8PGeTmlrr3X",
  "description": [
   "À l’occasion de la journée mondiale des troubles des conduites alimentaires, organisée en France par la Fédération Française Anorexie Boulimie, nous vous proposons un premier numéro hors-série dans lequel Mickael, votre hôte habituel, passe de l’autre côté du micro pour livrer son témoignage personnel de ces troubles, ses stratégies pour aller mieux et ce qui l’a poussé à créer Les Maux Bleus."
  ],
  "comprendre": "Les troubles des conduites alimentaires regroupent notamment l’anorexie, la boulimie et la frénésie alimentaire, autrefois appelée hyperphagie boulimique. L’anorexie touche surtout les jeunes filles, mais elle peut aussi toucher les jeunes hommes. Les soins associent suivi médical, rééducation nutritionnelle et psychothérapie.",
  "sources": [
   {
    "nom": "Psycom, Troubles des conduites alimentaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-des-conduites-alimentaires-tca/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles des conduites alimentaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-des-conduites-alimentaires-tca/",
    "desc": "Comprendre les troubles des conduites alimentaires et les soins possibles."
   }
  ],
  "invite": "Mickael",
  "citation": "La première chose que ça a suscitée chez moi, c’est que je me suis senti moins seul, et c’est là que j’ai compris en fait vraiment à quoi pouvait servir ce podcast.",
  "transcription": true
 },
 {
  "slug": "amour-gloire-et-cliches",
  "titre": "Amour, gloire et clichés",
  "theme": "Santé mentale, pop culture et clichés",
  "type": "temoignage",
  "duree": 70,
  "date": "26 mai 2021",
  "saison": 1,
  "episode": 4,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1621853915969-3c70acc581d4769637aabf66843eb05b.jpeg",
  "deezer": "303730032",
  "apple": "1000523218893",
  "spotify": "6HOVnTSKrX3ExFA9ys8dLZ",
  "description": [
   "Combien parmi vos proches ont l’image d’un schizophrène violent aux personnalités multiples en lutte incessante ? Combien pensent qu’être atteint de troubles bipolaires signifie être lunatique et avoir des sautes d’humeur d’une seconde à l’autre ? Combien pensent qu’il suffit d’un peu de volonté pour se sortir d’un épisode dépressif ? Connaissez-vous des personnes publiques françaises qui ont rendu leur trouble psychique public ?",
   "Les clichés et les tabous sur la santé mentale sont encore nombreux. L’essentiel, pour nous, est aujourd’hui d’y apporter une réponse, et de tenter de déconstruire les idées reçues qui circulent encore à tort dans la société, contribuant à stigmatiser les personnes souffrant de troubles mentaux, et empêchant de ce fait leur plein épanouissement.",
   "Ces clichés peuvent être abordés de plusieurs manières, selon les intérêts propres à chacun. Nous avons choisi de les aborder aujourd’hui sous le prisme de la pop culture. Vous entendrez donc parler dans cet épisode de Mariah Carey, d’Angelina Jolie ou encore d’Alexander McQueen.",
   "Je reçois aujourd’hui le Dr. Jean-Victor Blanc, psychiatre à l’hôpital Saint-Antoine, auteur du livre Pop & Psy, paru en 2019, et qui travaille au quotidien pour la déstigmatiser les troubles mentaux et améliorer le quotidien des personnes en souffrance psychique."
  ],
  "comprendre": "Une idée reçue tenace associe trouble psychique et danger. Les personnes vivant avec un trouble psychique sont pourtant plus souvent victimes de violence qu’auteurs d’agressions. Les troubles schizophréniques et bipolaires concernent chacun 1 % de la population et sont à l’origine de 3 à 5 % des actes violents. La stigmatisation retarde l’accès aux soins.",
  "sources": [
   {
    "nom": "Psycom, Mythes et réalités sur la santé mentale, 2022",
    "url": "https://www.psycom.org/wp-content/uploads/2023/11/PSYCOM_MYTHES_ET_REALITES_SM_Affiches_A3_2022.pdf"
   },
   {
    "nom": "HAS, Dangerosité psychiatrique, communiqué, 2011",
    "url": "https://www.has-sante.fr/jcms/c_1069484/fr/dangerosite-psychiatrique-reperer-les-signes-d-alerte-pour-prevenir-les-actes-de-violence"
   },
   {
    "nom": "Psycom, Ce qu’on peut faire contre la stigmatisation",
    "url": "https://www.psycom.org/sinformer/la-stigmatisation/ce-quon-peut-faire-contre-la-stigmatisation/"
   }
  ],
  "ressources": [
   {
    "nom": "Ce qu’on peut faire contre la stigmatisation",
    "url": "https://www.psycom.org/sinformer/la-stigmatisation/ce-quon-peut-faire-contre-la-stigmatisation/",
    "desc": "Comprendre la stigmatisation et agir contre elle."
   },
   {
    "nom": "Journalistes : pour informer sans stigmatiser",
    "url": "https://www.psycom.org/sinformer/nos-supports-dinformation/journalistes-pour-informer-sans-stigmatiser/",
    "desc": "Les clichés les plus courants et les mots pour les éviter."
   }
  ],
  "invite": "Jean-Victor Blanc",
  "citation": "Est-ce que c’est mieux d’en parler quitte à recevoir de la discrimination ? Ou est-ce que c’est mieux de le cacher, vivre avec ça et porter ça tout seul ?",
  "transcription": true
 },
 {
  "slug": "cinquante-nuances-de-gris",
  "titre": "Cinquante nuances de gris",
  "theme": "Dépression, anxiété",
  "type": "temoignage",
  "duree": 74,
  "date": "12 mai 2021",
  "saison": 1,
  "episode": 3,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1620804355201-4be10aceffa1fe758ed90fc7fe54408b.jpeg",
  "deezer": "663439061",
  "apple": "1000521517697",
  "spotify": "0Xwx6lMlzoHC6SBCEFv0qw",
  "description": [
   "La dépression est un trouble de l’humeur fréquent. Si fréquent que l’Organisation Mondiale de la Santé prédit qu’elle sera la première cause d’invalidité dans le monde d’ici à 2030. Qu’on ne s’y méprenne pas : la dépression n’est pas un vague à l’âme temporaire comme on peut tous en connaître, mais un véritable état de souffrance durable. Non, il ne suffit pas « de se bouger » pour sortir d’un épisode dépressif. Il ne s’agit pas d’une affaire de volonté.",
   "La dépression a 1001 visages : grande fatigue ou insomnie, perte d’appétit et de plaisir, libido en berne, ruminations incessantes, dévalorisation de soi, désociabilisation, etc. Chaque personne, dans le contexte qui lui est propre, vit sa dépression de manière différente, et cette dernière peut avoir un impact plus ou moins important sur le fonctionnement quotidien.",
   "Des prises en charge médicamenteuse et psychothérapique s’avèrent la plupart du temps nécessaires. Tout d’abord pour permettre à la personne de garder la tête hors de l’eau, et éviter un risque suicidaire. Puis pour éviter les rechutes. Cependant, dans certains cas, les traitements ne sont pas suffisants et la dépression peut devenir chronique et s’installer durablement.",
   "Je reçois aujourd’hui Alexandre, un jeune homme de 26 ans, qui souffre de dépression chronique et d’anxiété de performance depuis une dizaine d’années. Il nous explique ce qu’il vit au quotidien et comment il se maintient à flots contre vents et marées."
  ],
  "rediff": "25 août 2024",
  "comprendre": "Les troubles dépressifs associent une humeur triste, une perte d’intérêt et une baisse d’énergie pendant au moins deux semaines. Ils s’accompagnent souvent d’anxiété : soucis excessifs, tensions, troubles du sommeil. Il est possible de se rétablir, avec une psychothérapie et, si besoin, des médicaments.",
  "sources": [
   {
    "nom": "Psycom, Troubles dépressifs",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-depressifs/"
   },
   {
    "nom": "Psycom, Troubles anxieux et phobies",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-anxieux-et-phobies/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles dépressifs",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-depressifs/",
    "desc": "Comprendre les troubles dépressifs et les soins possibles."
   },
   {
    "nom": "Troubles anxieux et phobies",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-anxieux-et-phobies/",
    "desc": "Comprendre les troubles anxieux et les soins possibles."
   }
  ],
  "invite": "Alexandre",
  "citation": "Ça ira mieux. Ça ira mieux dès que vous en parlerez à quelqu’un de confiance qui peut vous tendre la main et qui peut vous aider.",
  "transcription": true
 },
 {
  "slug": "les-etudiants-fantomes",
  "titre": "Les étudiants fantômes",
  "theme": "Santé mentale des étudiants",
  "type": "temoignage",
  "duree": 35,
  "date": "28 avril 2021",
  "saison": 1,
  "episode": 2,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1619430170288-60aca5ec50bba6db0f3f232fcc382ef4.jpeg",
  "deezer": "297061522",
  "apple": "1000519116177",
  "spotify": "7twadoO1HrrWlhR8VoWpz9",
  "description": [
   "Début avril 2021, la France a lancé sa toute première campagne nationale de santé mentale. Et pour cause, les demandes de consultations auprès de professionnels de santé mentale ont doublé depuis l’an dernier.",
   "Les derniers chiffres sont inquiétants, particulièrement chez les jeunes. Une étude menée auprès de 800 étudiants a montré que 60% d’entre eux montraient des signes de détresse psychique, un quart des signes de dépression, 40% des signes d’anxiété, et la moitié souffrait de solitude. L’Observatoire de la vie étudiante note par ailleurs un doublement des pensées suicidaires.",
   "Les étudiants sont un groupe particulièrement vulnérable. Ils sont dans une période de transition entre le cocon familial protecteur et les responsabilités de l’âge adulte. La pandémie de coronavirus a mis un coup d’arrêt quasi-total à toute sociabilité, part essentielle de la période estudiantine, durant laquelle le jeune adulte se construit socialement et professionnellement. Le président de l’Université de Strasbourg parle même de « mort sociale des étudiants, bloqués derrière leur écran ».",
   "L’étude COVIPREV montre que 40% des Français souhaiteraient disposer d’une ligne d’écoute téléphonique. De tels dispositifs existent, mais ils sont méconnus.",
   "Je reçois aujourd’hui Patrick Skehan, délégué général de l’association Nightline. Il revient avec nous sur la situation des étudiants, l’impact de la crise actuelle, et nous explique comment les initiatives telles que Nightline peuvent venir en aide aux étudiants qui expriment un besoin simple, mais pourtant fondamental : celui de parler, de parler à quelqu’un, quelqu’un qui voudrait simplement les écouter."
  ],
  "comprendre": "La santé mentale des étudiants reste fragile. En 2024, près d’un quart présentaient des signes de détresse psychologique, et 16 % avaient eu des pensées suicidaires dans l’année. Plus de la moitié n’avaient jamais consulté de psychologue. Des lignes d’écoute, comme Nightline, sont tenues par et pour des étudiants.",
  "sources": [
   {
    "nom": "Observatoire national de la vie étudiante, Bien-être et santé des étudiant·es, Cahiers de l’OVE, 2026",
    "url": "https://www.enseignementsup-recherche.gouv.fr/sites/default/files/2026-09/OVE%20-%20Cahiers%20de%20l%27OVE%20-%20juillet%202026%20-%20Bien-e%CC%82tre%20et%20sante%CC%81%20des%20e%CC%81tudiants_0.pdf"
   }
  ],
  "ressources": [
   {
    "nom": "Nightline",
    "url": "https://www.nightline.fr/",
    "desc": "Écoute nocturne, gratuite et anonyme, par et pour les étudiants, par téléphone ou tchat."
   },
   {
    "nom": "La santé mentale des jeunes",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/la-sante-mentale-des-jeunes/",
    "desc": "Repères sur la santé mentale de 12 à 25 ans et les lieux où trouver de l’aide."
   }
  ],
  "invite": "Patrick Skehan",
  "citation": "L’idée derrière Nightline c’est la possibilité de parler avec un pair, quelqu’un qui est peut être plus à même de comprendre ce qu’on est en train de vivre.",
  "transcription": true
 },
 {
  "slug": "l-obsession-du-controle",
  "titre": "L’obsession du contrôle",
  "theme": "Anorexie, boulimie",
  "type": "temoignage",
  "duree": 55,
  "date": "14 avril 2021",
  "saison": 1,
  "episode": 1,
  "image": "https://assets.pippa.io/shows/606887bc31d3d15b89d568fe/1618149033477-d6aeb901d9a1693749b2f6e28205c53c.jpeg",
  "deezer": "294022582",
  "apple": "1000517180156",
  "spotify": "1nOssVRNUjxkiwQWJuNyh6",
  "description": [
   "Les troubles du comportement alimentaire sont des troubles psychiques graves, caractérisés par une alimentation anormale, des comportements visant à un contrôle excessif du poids et une déformation de l’image corporelle.",
   "Des attitudes ambivalentes à l’égard du corps, une faible estime de soi et la mise en place d’un régime amaigrissant classique sont souvent à l’origine de la mise en place des troubles ainsi que de leur maintien dans un véritable cercle vicieux guidé par un désir de contrôle, qui devient obsessionnel.",
   "Ces troubles impactent à la fois le bien-être mental et la santé physique, mais également le fonctionnement social et ils peuvent entrainer de lourdes conséquences sur tous ces plans lorsqu’ils ne sont pas pris en charge. Les plus connus sont l’anorexie, la boulimie et l’hyperphagie, dont l’image d’Épinal est pourtant à 1000 lieues de la diversité des situations vécues par les personnes qui en souffrent et qui représenteraient environ 10% de la population, et majoritairement des femmes.",
   "Je reçois Coralie, une jeune femme de 28 ans, qui souffre de troubles du comportement alimentaire, de type anorexique, avec des crises de boulimie intermittentes. Elle revient avec nous sur son parcours."
  ],
  "comprendre": "L’anorexie mentale associe une perte de poids intentionnelle et une peur de grossir. La boulimie se traduit par des crises où l’on mange beaucoup et vite, suivies de comportements pour éviter la prise de poids, comme les vomissements. Les soins associent suivi médical, rééducation nutritionnelle et psychothérapie.",
  "sources": [
   {
    "nom": "Psycom, Troubles des conduites alimentaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-des-conduites-alimentaires-tca/"
   }
  ],
  "ressources": [
   {
    "nom": "Troubles des conduites alimentaires",
    "url": "https://www.psycom.org/sinformer/la-sante-mentale/les-troubles-psy/troubles-des-conduites-alimentaires-tca/",
    "desc": "Comprendre les troubles des conduites alimentaires et les soins possibles."
   }
  ],
  "invite": "Coralie",
  "citation": "C’est là que la vendeuse m’a apporté les sous-vêtements, et c’était pas le 38 mais le 34 qui taillait juste. En fait je n’avais pas remarqué avant ce moment-là que je flottais dans mes culottes...",
  "transcription": true
 }
];

/* ——— Outils communs aux deux pages ——— */
const TYPES = { temoignage: "Témoignage", rencontre: "Rencontre", serie: "Série", horsserie: "Hors-série" };
const TEINTES = ["#191472", "#3A2CA5", "#110C60", "#2A1FB8"];

function echapper(t) {
  return String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function illustration(ep, i, classe) {
  const teinte = TEINTES[i % TEINTES.length];
  return `<div class="${classe}" style="--teinte:${teinte}">
    <span class="vignette-theme">${echapper(ep.theme)}</span>
    <img src="illustrations/${ep.slug}.jpg" data-distant="${ep.image || ''}" alt="" loading="lazy" onerror="illustrationDistante(this)">
  </div>`;
}

/* Illustration locale si elle existe, sinon celle du flux Acast, sinon la vignette bleue */
function illustrationDistante(img) {
  const d = img.dataset.distant;
  if (d && img.src !== d) { img.src = d; } else { img.remove(); }
}
