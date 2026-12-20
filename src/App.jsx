import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  ChevronRight,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  Globe,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  X,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const HERO_BG_URL = '/hero-bg.jpg';

const CONSULTING_SERVICES = [
  {
    code: '01',
    title: 'Études & Prospective alimentaire',
    description:
      'Diagnostics territoriaux, Plans Alimentaires Territoriaux (PAT), systèmes alimentaires durables et sécurité alimentaire.',
  },
  {
    code: '02',
    title: 'Évaluations & Suivi-évaluation',
    description:
      'Évaluations à mi-parcours et finales, dispositifs S&E, capitalisation d’expériences et montage multi-bailleurs (ONU, BM, UE, AFD).',
  },
  {
    code: '03',
    title: 'Chaînes de valeur & Développement économique',
    description:
      'Structuration de filières agricoles, professionnalisation des coopératives et OP, modèles économiques et inclusion des femmes et jeunes.',
  },
  {
    code: '04',
    title: 'Territoires, Climat & Gestion des déchets',
    description:
      'Coopération décentralisée, Plans Climats (PCTI), migration/développement, eau & assainissement (EHA) et gestion communale des déchets.',
  },
];

const EXPERIENCES = [
  {
    id: 'gescod',
    period: 'Janv. 2022 – Juin 2026',
    role: 'Représentant Pays au Sénégal',
    organization: 'Gescod — Grand Est Solidarités et Coopérations pour le Développement',
    orgUrl: 'https://www.gescod.org',
    location: 'Dakar, puis Thiès (Sénégal)',
    summary:
      'Direction et représentation nationale de Gescod au Sénégal : pilotage stratégique, management des équipes projets et financières, recherche de financements et contrôle qualité sur 11 projets territoriaux.',
    missions: [
      'Coordination, suivi et évaluation de la mise en œuvre des projets',
      'Représentation institutionnelle de Gescod au Sénégal et liaison avec le siège',
      'Management des chefs, coordinateurs, chargés de projets et équipes support (admin, logistique, finances)',
      'Veille stratégique, montage de projets et mobilisation de financements',
    ],
    projects: [
      {
        title: 'Maîtrise d’ouvrage Eau & Assainissement — Commune de Gorée',
        role: 'Coordinateur',
        period: 'Janv. 2022 – Déc. 2024',
        highlights:
          'Renforcement des capacités communales et étude de faisabilité du traitement des eaux usées sur l’île de Gorée.',
      },
      {
        title: 'Dispositif intégré de gestion des déchets — Commune de Nguéniène',
        role: 'Suivi & Contrôle qualité',
        period: 'Janv. 2022 – Déc. 2024',
        highlights:
          'Infrastructures de collecte et stockage (ISDND), gouvernance partagée, éco-redevance citoyenne, évaluation à mi-parcours et finale.',
      },
      {
        title: 'Marque territoriale partagée — Casamance',
        role: 'Suivi & Contrôle qualité',
        period: 'Janv. – Déc. 2022',
        highlights:
          'Gouvernance partagée et stratégie d’attractivité économique pour la marque territoriale Casamance.',
      },
      {
        title: 'Accès à l’eau et à l’assainissement rural — Basse Casamance',
        role: 'Suivi & Contrôle qualité',
        period: 'Janv. 2022 – Sept. 2024',
        highlights:
          'Systèmes d’assainissement écologique, capitalisation et étude avant-projet d’un programme triennal EHA.',
      },
      {
        title: 'Dispositif complet et sécurisé de gestion des déchets — Meckhé',
        role: 'Suivi & Contrôle qualité',
        period: 'Oct. 2022 – Fév. 2026',
        highlights:
          'Régie municipale, construction ISDND, collecte hybride, filière recyclage, recettes communales et évaluations mi-parcours/finale.',
      },
      {
        title: 'Égalité, autonomisation et insertion économique des femmes — Casamance',
        role: 'Suivi & Contrôle qualité',
        period: 'Oct. 2022 – Avr. 2025',
        highlights:
          'Lutte contre les VBG, formation professionnelle, 3 caisses solidaires d’épargne/crédit et clubs de jeunes filles leaders.',
      },
      {
        title: 'Ateliers de rédaction de projets de coopération décentralisée (Ambassade de France)',
        role: 'Coordinateur / Animateur',
        period: 'Déc. 2022 – Janv. 2023',
        highlights:
          'Appui méthodologique à 60 collectivités territoriales du Sénégal (sessions à Fatick et Thiès).',
      },
      {
        title: 'Renforcement des capacités en urbanisme — Commune de Meckhé',
        role: 'Coordinateur de projet',
        period: 'Mai 2023 – Juil. 2024',
        highlights:
          'Diagnostic de préfiguration PDU, mise en place d’un SIG, formation des élus et étude sur la fiscalité locale.',
      },
      {
        title: 'Structuration et professionnalisation de la filière apicole — Casamance',
        role: 'Suivi & Contrôle qualité',
        period: 'Juin 2023 – Mai 2025',
        highlights:
          'Référentiel de certification, miellerie-école et organisation d’un congrès international sur l’apiculture.',
      },
      {
        title: 'Mobilisation des ressources financières des collectivités — Ziguinchor',
        role: 'Suivi & Contrôle qualité',
        period: 'Janv. 2024 – Déc. 2026',
        highlights:
          'Diagnostics et actions pilotes dans 3 communes, programmation budgétaire et échanges entre pairs.',
      },
      {
        title: 'Étude de faisabilité — Entrepreneuriat maraîcher des jeunes à Nguéniène',
        role: 'Coordinateur de projet',
        period: 'Nov. 2024 – En cours',
        highlights:
          'Diagnostic agricole communal, étude de faisabilité et conception d’un programme d’entrepreneuriat maraîcher.',
      },
    ],
  },
  {
    id: 'fao',
    period: 'Déc. 2018 – Déc. 2021',
    role: 'Coordinateur National de Projet',
    organization:
      'FAO — Organisation des Nations Unies pour l’Alimentation et l’Agriculture (Financement Banque Mondiale / GAFSP)',
    location: 'Dakar & Tambacounda (Sénégal)',
    summary:
      'Coordination nationale du projet « Renforcement des moyens de subsistance des femmes rurales » : gestion budgétaire, représentation régionale FAO et appui aux chaînes de valeur.',
    missions: [
      'Planification, gestion technique et financière et reporting auprès de la FAO et de la Banque Mondiale',
      'Représentation institutionnelle de la FAO en région de Tambacounda et liaison avec les ministères et agences ONU',
      'Suivi des protocoles d’accord avec les partenaires opérationnels et animation des comités de pilotage',
      'Appui au processus de capitalisation et participation à l’évaluation à mi-parcours',
    ],
    projects: [
      {
        title: 'Renforcement des moyens de subsistance des femmes rurales — Tambacounda',
        role: 'Coordinateur National de Projet',
        period: 'Déc. 2018 – Déc. 2021',
        highlights:
          'Professionnalisation des OP (APROVAG, Yakaar Niani Wulli), chaînes de valeur banane, fonio et arachide, partenariats privés, modèles économiques et business plans de micro-entreprises.',
      },
    ],
  },
  {
    id: 'grdr-pat',
    period: 'Mai 2018 – Nov. 2018',
    role: 'Chargé de Mission Sénégal',
    organization: 'Grdr — Groupe de recherche et de réalisations pour le développement rural',
    location: 'Dakar (Sénégal)',
    summary:
      'Pilotage du Plan Alimentaire Territorial (PAT) du département de Rufisque et coordination TAPSA en maraîchage agroécologique.',
    missions: [
      'Coordination de l’élaboration du PAT de Rufisque avec le Conseil Départemental et les communes',
      'Rédaction d’un guide méthodologique sur les systèmes alimentaires territorialisés',
      'Montage de dossiers de cofinancement (Dakar, Sénégal oriental, Casamance) et plaidoyer institutionnel',
    ],
    projects: [
      {
        title: 'Système Alimentaire Durable & lutte contre la malnutrition (Dakar & Tambacounda)',
        role: 'Chargé de mission',
        period: 'Mai – Nov. 2018',
        highlights:
          'Approvisionnement de cantines scolaires en produits locaux, transformation nutritionnelle, plaidoyer pour l’agriculture périurbaine et PAT de Rufisque.',
      },
      {
        title: 'Transition Agroécologique Paysanne pour la Souveraineté Alimentaire (TAPSA)',
        role: 'Coordinateur région de Dakar',
        period: 'Mai – Nov. 2018',
        highlights:
          'Appui à la recherche-action en maraîchage agroécologique avec les organisations paysannes.',
      },
    ],
  },
  {
    id: 'grdr-casamance',
    period: 'Mai 2015 – Avr. 2018',
    role: 'Coordinateur Grdr Casamance',
    organization: 'Grdr — Régions de Ziguinchor et de Sédhiou',
    orgUrl: 'https://www.grdr.org',
    location: 'Ziguinchor (Sénégal)',
    summary:
      'Direction de la cellule Casamance : management d’équipe, gestion financière multi-bailleurs et coordination de 5 programmes phares en littoral, agroalimentaire, migration et énergie rurale.',
    missions: [
      'Coordination générale, suivi-évaluation et gestion administrative/financière des programmes en Casamance',
      'Management des ressources humaines, animation associative et recherche de financements',
      'Représentation institutionnelle auprès des collectivités, ARD et partenaires techniques',
    ],
    projects: [
      {
        title: 'Développement durable des zones littorales (Sénégal, Guinée-Bissau, Guinée)',
        role: 'Coordinateur Sénégal',
        period: 'Mai 2015 – Juin 2017',
        highlights:
          'Monographies territoriales, analyse prospective systémique, plans d’actions sobres en carbone, valorisation de la mangrove et atlas cartographique.',
      },
      {
        title: 'Production & commercialisation durable d’huile de palme/palmiste — Ouonck',
        role: 'Suivi & Contrôle qualité',
        period: 'Mai 2015 – Déc. 2017',
        highlights:
          'Accompagnement de 9 groupements féminins (500 femmes / 3 500 bénéficiaires indirects), cahier des charges durable, certification FRA et gouvernance forestière.',
      },
      {
        title: 'Co-Développement Économique Local — Région de Sédhiou (PAICODEL-S)',
        role: 'Suivi de la mise en œuvre',
        period: 'Mai 2015 – Fév. 2016',
        highlights:
          'Profils migratoires communaux, fonds d’appui co-développement avec la diaspora et appui à l’ARD de Sédhiou.',
      },
      {
        title: 'Approvisionnement des cantines scolaires et marchés en maraîchage sain',
        role: 'Chef de projet',
        period: 'Juil. 2015 – Avr. 2018',
        highlights:
          'Sécurisation foncière des femmes maraîchères, équipement productif et circuits courts vers les écoles de Ziguinchor.',
      },
      {
        title: 'Projet PAMELA — Accès durable à l’électricité des activités économiques',
        role: 'Chef de projet & Suivi-Éval.',
        period: 'Mars 2016 – Avr. 2018',
        highlights:
          'Approche croisée Sénégal/Madagascar : études filières, appui aux exploitants électriques, business plans et micro-crédits.',
      },
    ],
  },
  {
    id: 'grdr-gouvernance',
    period: 'Juin 2013 – Avr. 2015',
    role: 'Référent Gouvernance Territoriale & Prospective Alimentaire',
    organization: 'Grdr Afrique de l’Ouest — PCTI Dakar & Décentralisation',
    location: 'Dakar, puis Ziguinchor (Sénégal)',
    summary:
      'Coordination de l’étude de référence sur le Système Alimentaire de Dakar (PCTI), appui transversal climat en Afrique de l’Ouest et contribution à l’étude AFD « Migration et Développement ».',
    missions: [
      'Appui aux collectivités locales ouest-africaines dans l’élaboration de Plans Climats Territoriaux Intégrés (PCTI)',
      'Coordination et rédaction du rapport d’étude sur le système alimentaire de la région de Dakar',
      'Appui technique climat aux équipes Grdr et participation à l’étude financée par l’AFD sur la migration locale',
    ],
    projects: [
      {
        title: 'Étude sur le Système Alimentaire de Dakar (PCTI Région de Dakar)',
        role: 'Coordinateur & Auteur',
        period: 'Juin 2013 – Juil. 2014',
        highlights:
          'Enquêtes filières, co-animation du comité de pilotage, analyse des vulnérabilités alimentaires et publication du rapport officiel.',
      },
      {
        title: 'Étude AFD « La dimension locale de la dialectique Migration et Développement »',
        role: 'Référent thématique',
        period: 'Août 2014 – Avr. 2015',
        highlights:
          'Contribution méthodologique, collecte de données terrain et participation au comité de pilotage.',
      },
    ],
  },
  {
    id: 'nature-mauritanie',
    period: 'Fév. 2011 – Janv. 2013',
    role: 'Coordinateur National',
    organization: 'ONG Nature Mauritanie (SCD / Fondation Nicolas Hulot)',
    location: 'Nouakchott (Mauritanie)',
    summary:
      'Assistance technique et coordination nationale des projets de conservation de la biodiversité, gestion des aires protégées et développement organisationnel de l’ONG.',
    missions: [
      'Planification, suivi-évaluation et gestion technique/financière de l’ensemble du portefeuille projets',
      'Élaboration du plan stratégique pluriannuel, manuel de procédures et stratégie de communication',
      'Représentation institutionnelle et participation à l’étude « Preliminary Study of Birds Populations of the Repos Bay »',
    ],
    projects: [
      {
        title: 'Gestion participative et durable de la rôneraie de Boully',
        role: 'Chef de projet',
        period: 'Fév. 2011 – Janv. 2013',
        highlights:
          'Unité de production apicole moderne, valorisation de la rôneraie et éducation environnementale scolaire.',
      },
      {
        title: 'Conservation des oiseaux migrateurs (CMB) & Living on the Edge (LOTE)',
        role: 'Coordinateur de projet',
        period: 'Juin 2011 – Déc. 2012',
        highlights:
          'Restauration des habitats littoraux et sahéliens et amélioration durable des moyens d’existence communautaires.',
      },
      {
        title: 'Transfert de compétences à la société civile littorale (TRANSCO)',
        role: 'Coordinateur de projet',
        period: 'Fév. 2011 – Déc. 2012',
        highlights:
          'Renforcement institutionnel et technique de Nature Mauritanie et participation active à l’évaluation finale.',
      },
    ],
  },
  {
    id: 'grdr-spap',
    period: 'Fév. 2010 – Janv. 2011',
    role: 'Superviseur Antenne Sud — Projet SPAP (UE)',
    organization: 'Grdr — Régions du Gorgol et du Guidimakha',
    location: 'Kaédi (Mauritanie)',
    summary:
      'Coordination régionale sous cofinancement Union Européenne : ouvrages hydro-agricoles, sécurité alimentaire, crédit stockage et plaidoyer transfrontalier sur les semences paysannes.',
    missions: [
      'Supervision d’ouvrages hydro-agricoles (seuils d’épandage de crue, gabions filtrants)',
      'Suivi financier, décaissements et accompagnement des Organisations Agro-Pastorales',
      'Missions de plaidoyer auprès des ministères, CILSS et CEDEAO pour les semences paysannes',
    ],
    projects: [
      {
        title: 'Sécurisation de la Production Agropastorale (SPAP) — Sud Mauritanie',
        role: 'Coordinateur Antenne Sud',
        period: 'Fév. 2010 – Janv. 2011',
        highlights:
          'Aménagements hydro-agricoles, essais variétaux, santé animale et plans de développement agropastoraux.',
      },
      {
        title: 'Protection et valorisation des semences paysannes — Bassin du Fleuve Sénégal',
        role: 'Superviseur',
        period: 'Fév. 2010 – Janv. 2011',
        highlights:
          'Répertoire cartographique variétal, réseau transfrontalier et banque de semences paysannes.',
      },
      {
        title: 'Crédit stockage en Sud Mauritanie',
        role: 'Superviseur',
        period: 'Fév. 2010 – Janv. 2011',
        highlights:
          'Accès au crédit garanti en nature pour 150 producteurs et autonomisation financière de 5 groupements.',
      },
    ],
  },
  {
    id: 'early-career',
    period: '2004 – Janv. 2010',
    role: 'Suivi-Évaluation, Qualité Filières & Consultations Terrain',
    organization: 'COSPE / CILSS · APROVAG · PRODAM · SEMIS / DGPRE · ADG',
    location: 'Matam, Tambacounda, Saint-Louis & Dakar (Sénégal)',
    summary:
      'Six années fondatrices en suivi-évaluation participatif (Fonds Italie-CILSS), labellisation banane biologique & SIM (APROVAG), inventaire hydraulique national et diagnostics d’exploitations familiales.',
    missions: [
      'Assistant Technique Suivi-Évaluation ZARESE Matam — ONG COSPE / Fonds Italie-CILSS (2008–2010) : PTBA, passation de marchés, PLD et microprojets résilience',
      'Responsable Commercialisation & Qualité — APROVAG Tambacounda (2007–2008) : charte banane bio, SIM et négociations ARM',
      'Consultant PRODAM & SEMIS/DGPRE (2006–2007) : auto-évaluation des OP de Matam, inventaire ouvrages hydrauliques et PLHA',
      'Stages ENSA — ONG ADG Dialacoto (2005–2006) & Ferme de Mbouss Niayes (2004)',
    ],
    projects: [
      {
        title: 'Fonds Italie-CILSS (FLCD-RPS) — ZARESE de Matam',
        role: 'Assistant Technique S&E',
        period: 'Juil. 2008 – Janv. 2010',
        highlights:
          'Mise à jour des PLD communaux, unités laitières, périmètres maraîchers, forêts communautaires et infrastructures rurales.',
      },
      {
        title: 'Filière Banane Biologique & Système d’Information Marché — APROVAG',
        role: 'Resp. Commercialisation & Qualité',
        period: 'Oct. 2007 – Juil. 2008',
        highlights:
          'Label banane bio APROVAG, conception du SIM, statistiques agricoles, business plans et régulation marché (ARM).',
      },
      {
        title: 'Auto-évaluation des OP (PRODAM) & Plans Locaux Hydraulique (SEMIS/DGPRE)',
        role: 'Consultant',
        period: 'Oct. 2006 – Oct. 2007',
        highlights:
          'Formation des OP de Matam au suivi-évaluation participatif ; inventaire national hydraulique et PLHA (Matam, Saint-Louis, Diourbel).',
      },
    ],
  },
];

const RADAR_DOMAINS = [
  {
    id: 'food',
    label: 'Systèmes Alimentaires',
    shortLabel: 'SYST. ALIM.',
    score: 98,
    details: [
      'Prospective alimentaire & Plans Alimentaires Territoriaux (PAT)',
      'Systèmes alimentaires durables & transition agroécologique',
      'Sécurité alimentaire, résilience et moyens d’existence',
      'Analyse de systèmes agraires, production et mise en marché',
    ],
  },
  {
    id: 'pm',
    label: 'Gestion & Suivi-Éval.',
    shortLabel: 'GESTION & S&E',
    score: 96,
    details: [
      'Direction pays, management d’équipes et gestion budgétaire',
      'Cycle de projet, procédures bailleurs (ONU, BM, UE, AFD) & marchés',
      'Évaluations à mi-parcours, finales et capitalisation d’expériences',
      'Montage de programmes complexes et recherche de financements',
    ],
  },
  {
    id: 'gov',
    label: 'Gouvernance & Climat',
    shortLabel: 'CLIMAT & GOUV.',
    score: 94,
    details: [
      'Élaboration de Plans Climats Territoriaux Intégrés (PCTI)',
      'Coopération décentralisée & gouvernance des collectivités',
      'Adaptation au changement climatique & politiques agricoles régionales',
      'Migration, développement territorial et mobilités humaines',
    ],
  },
  {
    id: 'value',
    label: 'Chaînes de Valeur & OP',
    shortLabel: 'FILIÈRES & OP',
    score: 93,
    details: [
      'Appui aux coopératives, GIE, OSC et organisations paysannes (OP)',
      'Filières banane bio, fonio, arachide, apiculture et huile de palme',
      'Modèles économiques, business plans et inclusion du genre',
      'Auto-évaluation des OP et concertation multi-acteurs',
    ],
  },
  {
    id: 'env',
    label: 'Eau, Déchets & Biodiv.',
    shortLabel: 'EHA & BIODIV.',
    score: 90,
    details: [
      'Eau, hygiène et assainissement (EHA) et maîtrise d’ouvrage locale',
      'Dispositifs communaux de gestion des déchets et ISDND',
      'Conservation de la biodiversité et gestion des aires protégées',
      'Connaissance approfondie du Sénégal et de la Mauritanie',
    ],
  },
];

const TOOLS = [
  'R & RStudio',
  'Python (VS Code)',
  'Power BI',
  'Excel Avancé',
  'KoboCollect',
  'ODK',
  'CyberTracker',
  'MS Project',
  'GanttProject',
  'SIG & Cartographie',
  'Suite Office',
];

const METHODS = [
  'Approche territoriale',
  'Approche systémique',
  'Méthode du cadre logique',
  'Planification GANTT',
  'Démarches participatives',
  'Plans de financement',
  'Inclusion du genre',
];

const LANGUAGES = [
  { name: 'Français', level: 'Très bien parlé · Très bien écrit', pct: 100 },
  { name: 'Poular', level: 'Langue maternelle · Très bien parlé', pct: 100 },
  { name: 'Wolof', level: 'Très bien parlé', pct: 95 },
  { name: 'Anglais', level: 'Assez bien parlé · Assez bien écrit', pct: 76 },
];

const EDUCATION = [
  {
    year: 'Février 2006',
    degree: 'Diplôme d’Ingénieur Agronome (Bac +5)',
    detail: 'Spécialité Économie et Sociologie Rurale',
    institution: 'École Nationale Supérieure d’Agriculture (ENSA) de Thiès, Sénégal',
    featured: true,
  },
  {
    year: 'Novembre 2026',
    degree: 'Certificat — Introduction à la statistique avec R',
    detail: 'Analyse statistique et traitement de données sous R',
    institution: 'Université Paris-Saclay',
  },
  {
    year: 'Août 2026',
    degree: 'Certificat de Compétences Professionnelles en Suivi-Évaluation de Projet',
    detail: 'Conception de dispositifs S&E, indicateurs d’impact et pilotage',
    institution: 'ImpaQt by Opportunités, Sénégal',
  },
  {
    year: 'Mai 2026',
    degree: 'Diplôme en Gestion de Projet',
    detail: 'Planification stratégique, gestion des risques et pilotage budgétaire',
    institution: 'Académie Canadienne de Management et de Technologie (ACMT)',
  },
  {
    year: 'Juin 2013',
    degree: 'Diplôme Universitaire en Gestion des Aires Protégées',
    detail: 'Conservation de la biodiversité et gouvernance environnementale',
    institution: 'Université d’Alexandrie',
  },
  {
    year: '2018 – 2020',
    degree: '8 Certifications Internationales Nations Unies / FAO',
    detail:
      'Achieving Gender Equality (2020) · Prevention of Fraud & Corrupt Practices (2020) · Prevention of Harassment & Abuse of Authority (2020) · Working Together Harmoniously (2020) · Introduction aux protocoles d’accord (2020) · Prevention of Sexual Exploitation & Abuse (2019) · Ethics & Integrity at the UN (2019) · BSAFE Sécurité (2018)',
    institution: 'FAO — Système des Nations Unies',
  },
  {
    year: 'Juillet 2000',
    degree: 'Baccalauréat de l’Enseignement Général — Série S2',
    detail: 'Sciences Expérimentales',
    institution: 'Lycée Abdoulaye Sadji de Rufisque, Dakar, Sénégal',
  },
];

function computeRadarPoints(scores, cx, cy, maxRadius) {
  const count = scores.length;
  return scores.map((score, i) => {
    const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
    const r = (score / 100) * maxRadius;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
      axisX: cx + maxRadius * Math.cos(angle),
      axisY: cy + maxRadius * Math.sin(angle),
      labelX: cx + (maxRadius + 36) * Math.cos(angle),
      labelY: cy + (maxRadius + 28) * Math.sin(angle),
    };
  });
}

export default function App() {
  const rootRef = useRef(null);
  const heroSentinelRef = useRef(null);
  const radarPolygonRef = useRef(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDomainIdx, setActiveDomainIdx] = useState(0);
  const [selectedExp, setSelectedExp] = useState(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [sendStatus, setSendStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'activation' | 'error'
  const [sendFeedback, setSendFeedback] = useState('');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: 'Opportunité de collaboration — Mamadou Niokane',
    message: '',
    honey: '',
  });

  const CONTACT_EMAIL = 'mamadou.niokane@yahoo.fr';

  const buildEmailBody = () => {
    const parts = [];
    if (contactForm.message.trim()) {
      parts.push(contactForm.message.trim());
    } else {
      parts.push(
        'Bonjour Mamadou,\n\nJe souhaite échanger avec vous au sujet d’une opportunité de collaboration.'
      );
    }
    const senderInfo = [contactForm.name.trim(), contactForm.email.trim()]
      .filter(Boolean)
      .join(' — ');
    if (senderInfo) {
      parts.push(`\nCordialement,\n${senderInfo}`);
    }
    return parts.join('\n');
  };

  const encodedSubject = encodeURIComponent(
    contactForm.subject.trim() || 'Contact — Mamadou Niokane'
  );
  const encodedBody = encodeURIComponent(buildEmailBody());

  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    CONTACT_EMAIL
  )}&su=${encodedSubject}&body=${encodedBody}`;
  const outlookHref = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(
    CONTACT_EMAIL
  )}&subject=${encodedSubject}&body=${encodedBody}`;
  const yahooHref = `https://compose.mail.yahoo.com/?to=${encodeURIComponent(
    CONTACT_EMAIL
  )}&subject=${encodedSubject}&body=${encodedBody}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      window.prompt('Copiez l’adresse e-mail :', CONTACT_EMAIL);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (contactForm.honey) return; // Honeypot anti-spam
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      setSendStatus('error');
      setSendFeedback('Merci de renseigner votre nom, votre e-mail et votre message.');
      return;
    }

    setSendStatus('sending');
    setSendFeedback('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: contactForm.name.trim(),
          email: contactForm.email.trim(),
          _replyto: contactForm.email.trim(),
          _subject: contactForm.subject.trim() || 'Nouveau message depuis mamadouniokane.com',
          message: contactForm.message.trim(),
          _template: 'table',
          _captcha: 'false',
          _honey: contactForm.honey,
        }),
      });

      const data = await response.json().catch(() => ({}));
      const isSuccess = response.ok && (data.success === true || data.success === 'true');
      const needsActivation =
        typeof data.message === 'string' && data.message.toLowerCase().includes('activation');

      if (isSuccess) {
        setSendStatus('sent');
        setSendFeedback(`Votre message a bien été envoyé à ${CONTACT_EMAIL}.`);
        setContactForm({
          name: '',
          email: '',
          subject: 'Opportunité de collaboration — Mamadou Niokane',
          message: '',
          honey: '',
        });
      } else if (needsActivation) {
        setSendStatus('activation');
        setSendFeedback(
          `Activation unique requise : un e-mail de confirmation vient d’être envoyé à ${CONTACT_EMAIL} (vérifiez aussi les spams). Cliquez une seule fois sur le lien pour activer la réception directe.`
        );
      } else {
        setSendStatus('error');
        setSendFeedback(
          'L’envoi direct n’a pas abouti. Vous pouvez utiliser Gmail, Yahoo Mail ou Outlook ci-dessous.'
        );
      }
    } catch {
      setSendStatus('error');
      setSendFeedback(
        'Impossible de joindre le service d’envoi. Utilisez Gmail, Yahoo Mail ou Outlook ci-dessous.'
      );
    }
  };

  // Navbar Morphing via IntersectionObserver
  useEffect(() => {
    const sentinel = heroSentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsScrolled(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Lock body scroll and support Escape key when any modal is open
  useEffect(() => {
    const anyModalOpen = Boolean(selectedExp || contactModalOpen);
    if (!anyModalOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedExp(null);
        setContactModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedExp, contactModalOpen]);

  // All GSAP animations inside gsap.context() with ctx.revert() cleanup
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      // Hero Stagger Fade-Up (0.12s delay per element)
      gsap.fromTo(
        '.hero-anim',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      // About Section Fade-Up
      gsap.fromTo(
        '.about-anim',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#apropos',
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-divider',
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          duration: 1,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '#apropos',
            start: 'top 78%',
            once: true,
          },
        }
      );

      // Experience Timeline Cards Slide-In + One-Shot Dot Pulse
      gsap.utils.toArray('.timeline-item').forEach((item, index) => {
        const card = item.querySelector('.timeline-card-wrap');
        const dot = item.querySelector('.timeline-dot');
        const fromX = index % 2 === 0 ? -44 : 44;

        gsap.fromTo(
          card,
          { x: fromX, y: 20, opacity: 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              once: true,
              onEnter: () => {
                if (dot) dot.classList.add('dot-pulse-active');
              },
            },
          }
        );
      });

      // Skills Radar SVG Axes & Polygon Stroke Animation
      const radarAxes = gsap.utils.toArray('.radar-axis');
      radarAxes.forEach((axis) => {
        const len = axis.getTotalLength ? axis.getTotalLength() : 140;
        gsap.set(axis, { strokeDasharray: len, strokeDashoffset: len });
      });

      const poly = radarPolygonRef.current;
      let polyLen = 800;
      if (poly && poly.getTotalLength) {
        polyLen = poly.getTotalLength();
        gsap.set(poly, {
          strokeDasharray: polyLen,
          strokeDashoffset: polyLen,
          fillOpacity: 0,
        });
      }

      const radarTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#competences',
          start: 'top 76%',
          once: true,
        },
      });

      radarTl
        .to(radarAxes, {
          strokeDashoffset: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power2.inOut',
        })
        .to(
          poly,
          {
            strokeDashoffset: 0,
            duration: 1.15,
            ease: 'power3.out',
          },
          '-=0.2'
        )
        .to(
          poly,
          {
            fillOpacity: 0.24,
            duration: 0.6,
            ease: 'power2.inOut',
          },
          '-=0.45'
        )
        .fromTo(
          '.radar-vertex',
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            transformOrigin: 'center center',
            duration: 0.45,
            stagger: 0.08,
            ease: 'back.out(1.7)',
            clearProps: 'transform,opacity',
          },
          '-=0.5'
        );

      gsap.fromTo(
        '.skills-card-anim',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.skills-cards-grid',
            start: 'top 86%',
            once: true,
          },
        }
      );

      // Education Stagger Fade-Up
      gsap.fromTo(
        '.edu-card',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#formation',
            start: 'top 82%',
            once: true,
          },
        }
      );

      // Contact Icons & Links Stagger
      gsap.fromTo(
        '.contact-anim',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#contact',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const cx = 210;
  const cy = 195;
  const maxR = 128;
  const radarPoints = computeRadarPoints(
    RADAR_DOMAINS.map((d) => d.score),
    cx,
    cy,
    maxR
  );
  const polygonStr = radarPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const gridLevels = [0.25, 0.5, 0.75, 1];
  const activeDomain = RADAR_DOMAINS[activeDomainIdx];

  const navLinks = [
    { href: '#apropos', label: 'À propos' },
    { href: '#experience', label: 'Expérience' },
    { href: '#competences', label: 'Compétences' },
    { href: '#formation', label: 'Formation' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#0B1218] text-[#F4F7F6]">
      {/* Global CSS Noise Overlay via inline SVG <feTurbulence> at 0.05 opacity */}
      <svg className="noise-overlay" aria-hidden="true">
        <filter id="aura-noise-filter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#aura-noise-filter)" />
      </svg>

      {/* A. NAVBAR — La Signature Flottante */}
      <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <nav
          aria-label="Navigation principale"
          className={`pointer-events-auto flex items-center justify-between gap-4 md:gap-8 rounded-full px-4 sm:px-6 py-2.5 border transition-all duration-500 ease-out w-full max-w-4xl ${
            isScrolled
              ? 'bg-white/85 backdrop-blur-xl text-[#141B22] border-[#10B981]/30 shadow-[0_14px_40px_-10px_rgba(11,18,24,0.32)]'
              : 'bg-[#0B1218]/45 backdrop-blur-md text-[#F4F7F6] border-white/15'
          }`}
        >
          <a
            href="#hero"
            className="link-lift flex items-center gap-2.5 font-bold tracking-tight text-sm sm:text-base"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#10E59A] font-mono text-xs font-bold text-[#051B14] shadow-[0_0_18px_rgba(16,229,154,0.6)]">
              MN
            </span>
            <span className="hidden sm:inline">M. Niokane</span>
          </a>

          <ul className="hidden md:flex items-center gap-6 text-xs font-medium tracking-wide">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`link-lift link-underline py-1 ${
                    isScrolled
                      ? 'text-[#141B22]/90 hover:text-[#047857]'
                      : 'text-[#F4F7F6]/90 hover:text-[#2EE59D]'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="/CV-Mamadou-Niokane.pdf"
              download="CV-Mamadou-Niokane.pdf"
              className="btn-magnetic inline-flex items-center gap-2 rounded-full bg-[#10E59A] px-4 py-2 text-xs font-bold text-[#051B14] shadow-[0_8px_24px_-6px_rgba(16,229,154,0.7)] hover:bg-[#3BF2B0]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Télécharger CV</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Ouvrir le menu"
              className={`md:hidden flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                isScrolled
                  ? 'border-[#141B22]/20 text-[#141B22]'
                  : 'border-white/25 text-[#F4F7F6]'
              }`}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto fixed top-20 left-4 right-4 z-50 rounded-[2rem] border border-[#2EE59D]/35 bg-[#0E1821]/95 p-6 backdrop-blur-2xl shadow-2xl md:hidden">
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-[#F4F7F6] hover:bg-[#2EE59D]/15"
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="h-4 w-4 text-[#2EE59D]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* B. SECTION HERO — La Première Impression */}
      <section
        id="hero"
        className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-[#0B1218] px-6 pt-24 pb-12"
      >
        {/* Sentinel for Navbar IntersectionObserver */}
        <div
          ref={heroSentinelRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-32 w-full"
        />

        {/* Luminous Teal-Emerald Abstract Background + Crisp Dark Gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-45 scale-105"
          style={{ backgroundImage: `url(${HERO_BG_URL})` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B1218]/65 via-[#0C1720]/82 to-[#0B1218]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[440px] w-[440px] sm:h-[620px] sm:w-[620px] rounded-full bg-[#10B981]/22 blur-[135px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-[#06B6D4]/15 blur-[120px]"
        />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
          {/* Profile Photo */}
          <div className="hero-anim relative mb-5">
            <div className="aura-ring-glow relative h-32 w-32 sm:h-36 sm:w-36 rounded-full border-2 border-[#2EE59D] bg-gradient-to-b from-[#164237] via-[#112B26] to-[#0B1218] overflow-hidden">
              <img
                src="/mamadou-niokane-2x.png"
                srcSet="/mamadou-niokane-2x.png 288w, /mamadou-niokane.png 433w"
                sizes="(min-width: 640px) 144px, 128px"
                width={144}
                height={144}
                fetchPriority="high"
                decoding="async"
                alt="Portrait de Mamadou Niokane, Consultant Indépendant et Ingénieur Agronome"
                className="h-full w-full object-cover object-top scale-105 pt-1"
              />
            </div>
            <span
              aria-hidden="true"
              title="Disponible"
              className="absolute bottom-2 right-2 flex h-4 w-4 rounded-full border-2 border-[#0B1218] bg-[#2EE59D] shadow-[0_0_12px_rgba(46,229,157,0.9)]"
            />
          </div>

          {/* Monospace Pre-label */}
          <div className="hero-anim mb-3 inline-flex items-center rounded-full border border-[#2EE59D]/45 bg-[#10B981]/15 px-4 py-1.5 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#7AF7C5]">
            <span>Sénégal &amp; Afrique de l’Ouest · Consultant Indépendant</span>
          </div>

          {/* Massive Name with Accent Glow */}
          <h1 className="hero-anim aura-text-glow font-sans text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] font-extrabold tracking-[-0.04em] leading-[1.03] text-white">
            Mamadou Niokane
          </h1>

          {/* Dramatic Italic Serif Professional Title */}
          <p className="hero-anim mt-2.5 font-serif italic text-2xl sm:text-4xl md:text-[2.75rem] text-[#5EF2B8] tracking-normal">
            Consultant Indépendant · Ingénieur Agronome
          </p>

          <p className="hero-anim mt-3 max-w-2xl text-sm sm:text-base text-[#E6F1EE]/85 leading-relaxed">
            Études, évaluations et suivi-évaluation de projets · Prospective &amp; systèmes
            alimentaires · Chaînes de valeur agricoles · Coopération décentralisée,
            migration/développement et gestion des déchets.
          </p>

          {/* Monospace Indicators */}
          <div className="hero-anim mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full border border-[#2EE59D]/25 bg-white/[0.06] px-5 py-2.5 font-mono text-xs sm:text-sm text-white backdrop-blur-md">
            <span>20 ans d’expérience</span>
            <span className="text-[#2EE59D] font-bold" aria-hidden="true">
              |
            </span>
            <span>25+ projets pilotés</span>
            <span className="text-[#2EE59D] font-bold" aria-hidden="true">
              |
            </span>
            <span>ex-FAO · Gescod · Grdr</span>
          </div>

          {/* CTAs */}
          <div className="hero-anim mt-7 flex flex-wrap items-center justify-center gap-4">
            <a
              href="/CV-Mamadou-Niokane.pdf"
              download="CV-Mamadou-Niokane.pdf"
              className="btn-magnetic inline-flex items-center gap-2.5 rounded-full bg-[#10E59A] px-7 py-3.5 text-sm font-bold text-[#051B14] shadow-[0_14px_38px_-10px_rgba(16,229,154,0.85)] hover:bg-[#3BF2B0]"
            >
              <Download className="h-4 w-4" />
              <span>Télécharger CV</span>
            </a>

            <a
              href="#contact"
              className="btn-magnetic inline-flex items-center gap-2.5 rounded-full border border-[#2EE59D]/45 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-white hover:border-[#2EE59D] hover:bg-[#2EE59D]/15"
            >
              <span>Me contacter</span>
              <ArrowUpRight className="h-4 w-4 text-[#2EE59D]" />
            </a>
          </div>
        </div>
      </section>

      {/* C. À PROPOS — Le Manifeste Personnel */}
      <section
        id="apropos"
        className="scroll-mt-24 relative bg-[#F4F7F6] text-[#141B22] py-24 md:py-36 px-6 rounded-t-[2.5rem] sm:rounded-t-[3rem]"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_2px_1.55fr] gap-10 lg:gap-14 items-start">
            {/* Left Column: Dramatic Italic Serif Title */}
            <div className="about-anim">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#047857]">
                01 // Manifeste
              </span>
              <h2 className="mt-3 font-serif italic text-6xl sm:text-7xl leading-[0.95] text-[#141B22]">
                À propos
              </h2>
              <p className="mt-5 font-mono text-xs text-[#141B22]/70 leading-relaxed">
                ENSA Thiès · FAO · Gescod · Grdr · Nature Mauritanie
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-[2rem] border border-[#059669]/20 bg-white p-4 shadow-sm">
                  <p className="font-mono text-2xl font-bold text-[#047857]">2</p>
                  <p className="mt-1 text-xs font-medium text-[#141B22]/80">
                    Pays d’ancrage (Sénégal &amp; Mauritanie)
                  </p>
                </div>
                <div className="rounded-[2rem] border border-[#059669]/20 bg-white p-4 shadow-sm">
                  <p className="font-mono text-2xl font-bold text-[#047857]">4</p>
                  <p className="mt-1 text-xs font-medium text-[#141B22]/80">
                    Langues parlées (FR, EN, Poular, Wolof)
                  </p>
                </div>
              </div>
            </div>

            {/* Thin Vertical Accent Divider (2px) */}
            <div
              aria-hidden="true"
              className="about-divider h-[2px] w-full lg:h-full lg:min-h-[340px] lg:w-[2px] bg-[#059669] rounded-full"
            />

            {/* Right Column: Narrative */}
            <div className="space-y-6 text-lg sm:text-[20px] leading-[1.78] text-[#141B22]/90 font-normal">
              <p className="about-anim">
                Ingénieur agronome diplômé de l’
                <strong className="font-semibold text-[#141B22]">
                  ENSA de Thiès (Économie et Sociologie Rurale)
                </strong>
                , j’accompagne depuis vingt ans la transformation durable des territoires ruraux et
                urbains en Afrique de l’Ouest, principalement au Sénégal et en Mauritanie.
              </p>
              <p className="about-anim">
                De la <strong className="font-semibold text-[#141B22]">Représentation Pays de Gescod</strong>{' '}
                à la{' '}
                <strong className="font-semibold text-[#141B22]">
                  Coordination Nationale de projet à la FAO
                </strong>{' '}
                (financement Banque Mondiale / GAFSP), en passant par le Grdr et Nature Mauritanie,
                j’articule
                vision stratégique, ingénierie financière, suivi-évaluation rigoureux et dialogue
                multi-acteurs entre collectivités territoriales, organisations paysannes, ONG et
                bailleurs internationaux.
              </p>
              <p className="about-anim">
                Mon fil conducteur : bâtir des{' '}
                <strong className="font-semibold text-[#141B22]">
                  systèmes alimentaires durables, des territoires résilients au climat
                </strong>{' '}
                et des chaînes de valeur inclusives qui renforcent l’autonomie économique des femmes,
                des jeunes et des communautés locales.
              </p>

              <div className="about-anim flex flex-wrap gap-2.5 pt-3">
                {[
                  'Études & Évaluations',
                  'Prospective & Systèmes alimentaires',
                  'Suivi-évaluation',
                  'Coopération décentralisée',
                  'Migration & Développement',
                  'Gestion des déchets',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#059669]/30 bg-[#10B981]/12 px-4 py-1.5 font-mono text-xs font-semibold text-[#047857]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Services de Conseil */}
          <div className="about-anim mt-16 md:mt-20 border-t border-[#141B22]/10 pt-12">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#047857]">
                  Offre de Conseil Indépendant
                </span>
                <h3 className="mt-2 font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#141B22]">
                  Domaines d’intervention
                </h3>
              </div>
              <p className="max-w-md text-sm text-[#141B22]/75">
                Appui stratégique et opérationnel pour bailleurs, agences ONU, ONG, collectivités
                territoriales et bureaux d’études.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CONSULTING_SERVICES.map((service) => (
                <article
                  key={service.code}
                  className="exp-card rounded-[2rem] border border-[#059669]/20 bg-white p-6 shadow-sm"
                >
                  <span className="font-mono text-xs font-bold text-[#047857]">
                    {service.code} //
                  </span>
                  <h4 className="mt-2.5 font-sans text-base font-bold leading-snug text-[#141B22]">
                    {service.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#141B22]/78">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* D. EXPÉRIENCE — La Timeline Vivante */}
      <section id="experience" className="scroll-mt-24 relative bg-[#0B1218] py-24 md:py-36 px-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-40 right-0 h-96 w-96 rounded-full bg-[#10B981]/16 blur-[140px]"
        />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mb-16 md:mb-24 max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#2EE59D]">
              02 // Parcours Professionnel
            </span>
            <h2 className="mt-3 font-sans text-4xl sm:text-5xl font-bold tracking-tight text-white">
              La Timeline{' '}
              <span className="font-serif italic font-normal text-[#5EF2B8]">Vivante</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#E6F1EE]/82 leading-relaxed">
              Vingt années de direction pays, de coordination de programmes internationaux et
              d’appui territorial. Cliquez sur une étape pour explorer les projets détaillés.
            </p>
          </div>

          {/* Vertical Timeline */}
          <div className="relative">
            {/* Center 1px accent line on desktop, left on mobile */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-4 md:left-1/2 w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-[#2EE59D] via-[#10B981]/60 to-transparent"
            />

            <div className="space-y-10 md:space-y-14">
              {EXPERIENCES.map((exp, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <div
                    key={exp.id}
                    className={`timeline-item relative flex flex-col md:flex-row items-start ${
                      isLeft ? 'md:justify-start' : 'md:justify-end'
                    }`}
                  >
                    {/* Timeline Dot */}
                    <div
                      aria-hidden="true"
                      className="timeline-dot absolute left-4 md:left-1/2 top-9 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-[3px] border-[#0B1218] bg-[#2EE59D]"
                    />

                    {/* Card Wrapper */}
                    <div
                      className={`timeline-card-wrap w-full pl-12 md:pl-0 md:w-[calc(50%-2.5rem)] ${
                        isLeft ? 'md:pr-2' : 'md:pl-2'
                      }`}
                    >
                      <article className="exp-card rounded-[2rem] bg-[#F4F7F6] p-6 sm:p-8 text-[#141B22] shadow-[0_18px_42px_-18px_rgba(0,0,0,0.65)] border border-white/60">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#047857]">
                            {exp.period}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#141B22]/[0.07] px-3 py-1 font-mono text-[11px] font-medium text-[#141B22]/80">
                            <MapPin className="h-3 w-3 text-[#059669]" />
                            {exp.location}
                          </span>
                        </div>

                        <h3 className="mt-3 font-sans text-xl sm:text-2xl font-bold tracking-tight text-[#141B22]">
                          {exp.role}
                        </h3>

                        <p className="mt-1 text-sm font-medium text-[#141B22]/72">
                          {exp.organization}
                        </p>

                        <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#141B22]/85">
                          {exp.summary}
                        </p>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#141B22]/10 pt-4">
                          <span className="font-mono text-[11px] font-medium text-[#141B22]/65">
                            {exp.projects.length}{' '}
                            {exp.projects.length > 1 ? 'projets réalisés' : 'projet majeur'}
                          </span>

                          <button
                            type="button"
                            onClick={() => setSelectedExp(exp)}
                            className="btn-magnetic inline-flex items-center gap-1.5 rounded-full bg-[#0D1A22] px-4 py-2 text-xs font-semibold text-white hover:bg-[#059669]"
                          >
                            <span>Missions &amp; projets</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#2EE59D]" />
                          </button>
                        </div>
                      </article>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* E. COMPÉTENCES — Le Tableau de Bord (Pattern 1 : Radar de Compétences) */}
      <section
        id="competences"
        className="scroll-mt-24 relative bg-[#F4F7F6] text-[#141B22] py-24 md:py-36 px-6 rounded-[2.5rem] sm:rounded-[3rem]"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#047857]">
                03 // Tableau de Bord
              </span>
              <h2 className="mt-3 font-sans text-4xl sm:text-5xl font-bold tracking-tight text-[#141B22]">
                Radar de{' '}
                <span className="font-serif italic font-normal text-[#059669]">Compétences</span>
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-[#141B22]/75">
              Cliquez sur un pôle du radar pour explorer les expertises détaillées, complétées par
              la boîte à outils analytique et les langues.
            </p>
          </div>

          {/* Centerpiece Dark Luminous Emerald Radar Dashboard */}
          <div className="rounded-[2.5rem] sm:rounded-[3rem] bg-gradient-to-br from-[#0F1B24] via-[#0C161E] to-[#0B1218] p-6 sm:p-10 lg:p-12 text-[#F4F7F6] shadow-[0_32px_80px_-24px_rgba(11,18,24,0.5)] border border-[#2EE59D]/25">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Animated SVG Radar Chart */}
              <div className="lg:col-span-6 flex flex-col items-center">
                <svg
                  viewBox="0 0 420 390"
                  className="w-full max-w-[420px] overflow-visible"
                  role="img"
                  aria-label="Graphique radar des 5 domaines clés de compétences"
                >
                  <defs>
                    <radialGradient id="radarGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#2EE59D" stopOpacity="0.48" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity="0.08" />
                    </radialGradient>
                  </defs>

                  {/* Concentric Pentagon Grid */}
                  {gridLevels.map((lvl) => {
                    const ringPts = computeRadarPoints(
                      RADAR_DOMAINS.map(() => lvl * 100),
                      cx,
                      cy,
                      maxR
                    )
                      .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
                      .join(' ');
                    return (
                      <polygon
                        key={lvl}
                        points={ringPts}
                        fill="none"
                        stroke="rgba(244, 247, 246, 0.16)"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {/* Animated Axes */}
                  {radarPoints.map((pt, i) => (
                    <line
                      key={RADAR_DOMAINS[i].id}
                      className="radar-axis"
                      x1={cx}
                      y1={cy}
                      x2={pt.axisX}
                      y2={pt.axisY}
                      stroke="rgba(46, 229, 157, 0.52)"
                      strokeWidth="1.25"
                    />
                  ))}

                  {/* Animated Data Polygon */}
                  <polygon
                    ref={radarPolygonRef}
                    points={polygonStr}
                    fill="url(#radarGlow)"
                    fillOpacity={0.24}
                    stroke="#2EE59D"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />

                  {/* Interactive Vertices & Monospace Labels */}
                  {radarPoints.map((pt, i) => {
                    const domain = RADAR_DOMAINS[i];
                    const isSelected = i === activeDomainIdx;
                    const textAnchor =
                      Math.abs(pt.labelX - cx) < 15
                        ? 'middle'
                        : pt.labelX > cx
                        ? 'start'
                        : 'end';

                    return (
                      <g
                        key={domain.id}
                        onClick={() => setActiveDomainIdx(i)}
                        onMouseEnter={() => setActiveDomainIdx(i)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isSelected ? 13 : 9}
                          fill="rgba(46, 229, 157, 0.25)"
                          className="radar-vertex transition-all duration-300"
                        />
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isSelected ? 5.5 : 4}
                          fill={isSelected ? '#FFFFFF' : '#2EE59D'}
                          stroke="#2EE59D"
                          strokeWidth="2"
                          className="radar-vertex transition-all duration-300"
                        />
                        <text
                          x={pt.labelX}
                          y={pt.labelY}
                          textAnchor={textAnchor}
                          className="font-mono text-[10.5px] sm:text-[11px] font-semibold transition-colors"
                          fill={isSelected ? '#FFFFFF' : 'rgba(244, 247, 246, 0.88)'}
                        >
                          {domain.shortLabel}
                        </text>
                        <text
                          x={pt.labelX}
                          y={pt.labelY + 14}
                          textAnchor={textAnchor}
                          className="font-mono text-[10.5px] font-semibold"
                          fill="#2EE59D"
                        >
                          {domain.score}%
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Interactive Domain Details Panel */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex flex-wrap gap-2">
                  {RADAR_DOMAINS.map((domain, idx) => (
                    <button
                      key={domain.id}
                      type="button"
                      onClick={() => setActiveDomainIdx(idx)}
                      className={`btn-magnetic rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
                        idx === activeDomainIdx
                          ? 'bg-[#10E59A] text-[#051B14] shadow-[0_0_24px_rgba(16,229,154,0.55)]'
                          : 'border border-white/20 bg-white/[0.06] text-[#F4F7F6]/90 hover:border-[#2EE59D]/60'
                      }`}
                    >
                      {domain.shortLabel}
                    </button>
                  ))}
                </div>

                <div className="rounded-[2rem] border border-[#2EE59D]/35 bg-white/[0.06] p-6 sm:p-7">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-sans text-xl sm:text-2xl font-bold text-white">
                      {activeDomain.label}
                    </h3>
                    <span className="font-mono text-2xl font-bold text-[#2EE59D]">
                      {activeDomain.score}%
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {activeDomain.details.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-[#F4F7F6]/92"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2EE59D]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Complementary Dashboard Cards: Tools, Methods & Languages */}
          <div className="skills-cards-grid mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Outils Data & Gestion */}
            <div className="skills-card-anim rounded-[2rem] bg-white p-7 border border-[#141B22]/10 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#10B981]/15 text-[#047857]">
                  <Cpu className="h-5 w-5" />
                </div>
                <h3 className="font-sans text-lg font-bold text-[#141B22]">Outils &amp; Data</h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {TOOLS.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-[#059669]/20 bg-[#F4F7F6] px-3 py-1 font-mono text-xs font-medium text-[#141B22]/90"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Méthodologies */}
            <div className="skills-card-anim rounded-[2rem] bg-white p-7 border border-[#141B22]/10 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#10B981]/15 text-[#047857]">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="font-sans text-lg font-bold text-[#141B22]">Méthodes</h3>
              </div>
              <ul className="mt-5 space-y-2.5">
                {METHODS.map((method) => (
                  <li
                    key={method}
                    className="flex items-center gap-2.5 text-sm text-[#141B22]/85"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                    <span>{method}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Langues & Atouts */}
            <div className="skills-card-anim rounded-[2rem] bg-white p-7 border border-[#141B22]/10 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#10B981]/15 text-[#047857]">
                  <Globe className="h-5 w-5" />
                </div>
                <h3 className="font-sans text-lg font-bold text-[#141B22]">Langues</h3>
              </div>
              <div className="mt-5 space-y-4">
                {LANGUAGES.map((lang) => (
                  <div key={lang.name}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-[#141B22]">{lang.name}</span>
                      <span className="font-mono text-xs font-bold text-[#047857]">
                        {lang.pct}%
                      </span>
                    </div>
                    <p className="text-xs text-[#141B22]/70">{lang.level}</p>
                  </div>
                ))}
              </div>
              <p className="mt-5 border-t border-[#141B22]/10 pt-3 font-mono text-[11px] text-[#141B22]/70">
                Permis B · Habitué aux environnements ONU, ONG &amp; équipes mixtes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* F. FORMATION — Les Fondations */}
      <section id="formation" className="scroll-mt-24 relative bg-[#0B1218] py-24 md:py-36 px-6">
        <div className="mx-auto max-w-4xl">
          <div className="mb-14">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#2EE59D]">
              04 // Diplômes &amp; Certifications
            </span>
            <h2 className="mt-3 font-sans text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Les{' '}
              <span className="font-serif italic font-normal text-[#5EF2B8]">Fondations</span>
            </h2>
          </div>

          <div className="space-y-5">
            {EDUCATION.map((item) => (
              <article
                key={`${item.year}-${item.degree}`}
                className={`edu-card rounded-[2rem] border p-6 sm:p-8 transition-colors duration-300 hover:border-[#2EE59D]/55 ${
                  item.featured
                    ? 'border-[#2EE59D]/50 bg-gradient-to-br from-[#122A25] to-[#111C24] shadow-[0_20px_50px_-20px_rgba(16,185,129,0.35)]'
                    : 'border-white/15 bg-[#121D27]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#2EE59D]">
                        {item.year}
                      </span>
                      {item.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#10E59A]/20 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#7AF7C5]">
                          <Award className="h-3 w-3 text-[#2EE59D]" />
                          Diplôme d’Ingénieur
                        </span>
                      )}
                    </div>
                    <h3 className="font-sans text-lg sm:text-xl font-bold text-white">
                      {item.degree}
                    </h3>
                    <p className="text-sm font-medium text-[#E6F1EE]/90">{item.institution}</p>
                    <p className="pt-1 text-xs sm:text-sm leading-relaxed text-[#D7E6E2]/80">
                      {item.detail}
                    </p>
                  </div>

                  <div className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#2EE59D]/30 bg-[#10B981]/15 text-[#2EE59D]">
                    {item.featured ? (
                      <GraduationCap className="h-5 w-5" />
                    ) : (
                      <BookOpen className="h-5 w-5" />
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* G. CONTACT — Le Pont */}
      <section id="contact" className="scroll-mt-24 relative bg-[#0B1218] pb-24 px-6">
        <div className="mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-[2.5rem] sm:rounded-[3rem] border border-[#2EE59D]/40 bg-gradient-to-br from-[#102B27] via-[#0E1C25] to-[#0B1218] p-8 sm:p-14 md:p-16 text-center shadow-[0_32px_90px_-30px_rgba(16,185,129,0.4)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#10B981]/30 blur-[110px]"
            />

            <div className="relative z-10">
              <span className="contact-anim inline-block font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#5EF2B8]">
                05 // Le Pont
              </span>
              <h2 className="contact-anim mt-3 font-serif italic text-5xl sm:text-6xl md:text-7xl text-white">
                Travaillons ensemble
              </h2>
              <p className="contact-anim mx-auto mt-5 max-w-xl text-sm sm:text-base text-[#E6F1EE]/85 leading-relaxed">
                Disponible pour des directions de programmes, missions d’expertise en systèmes
                alimentaires durables, évaluations de projets et conseil en gouvernance territoriale.
              </p>

              {/* Contact Links with Stagger, Lift & Animated Underline */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
                <div className="contact-anim inline-flex items-center">
                  <a
                    href="mailto:mamadou.niokane@yahoo.fr"
                    className="link-lift link-underline gap-2.5 text-sm sm:text-base text-white hover:text-[#5EF2B8]"
                  >
                    <Mail className="h-4 w-4 text-[#2EE59D]" />
                    <span className="font-mono">mamadou.niokane@yahoo.fr</span>
                  </a>
                </div>

                <div className="contact-anim inline-flex items-center">
                  <a
                    href="tel:+221778035061"
                    className="link-lift link-underline gap-2.5 text-sm sm:text-base text-white hover:text-[#5EF2B8]"
                  >
                    <Phone className="h-4 w-4 text-[#2EE59D]" />
                    <span className="font-mono">(+221) 77 803 50 61</span>
                  </a>
                </div>

                <div className="contact-anim inline-flex items-center">
                  <a
                    href="https://www.linkedin.com/in/mamadouniokane"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-lift link-underline gap-2.5 text-sm sm:text-base text-white hover:text-[#5EF2B8]"
                  >
                    <Linkedin className="h-4 w-4 text-[#2EE59D]" />
                    <span className="font-mono">linkedin.com/in/mamadouniokane</span>
                  </a>
                </div>
              </div>

              <div className="contact-anim mt-5 inline-flex items-center justify-center gap-2 text-xs sm:text-sm text-[#E6F1EE]/85">
                <MapPin className="h-4 w-4 shrink-0 text-[#2EE59D]" />
                <span>BP 31101 Quartier Moussa Ndiaye, Samsam II, Thiaroye, Dakar, Sénégal</span>
              </div>

              {/* Primary Magnetic CTA */}
              <div className="contact-anim mt-10 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setContactModalOpen(true)}
                  className="btn-magnetic inline-flex items-center gap-2.5 rounded-full bg-[#10E59A] px-8 py-4 text-sm sm:text-base font-bold text-[#051B14] shadow-[0_18px_42px_-10px_rgba(16,229,154,0.85)] hover:bg-[#3BF2B0]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Envoyer un message</span>
                </button>

                <a
                  href="/CV-Mamadou-Niokane.pdf"
                  download="CV-Mamadou-Niokane.pdf"
                  className="btn-magnetic inline-flex items-center gap-2.5 rounded-full border border-[#2EE59D]/45 bg-white/[0.07] px-7 py-4 text-sm sm:text-base font-semibold text-white hover:border-[#2EE59D] hover:bg-[#2EE59D]/15"
                >
                  <Download className="h-4 w-4 text-[#2EE59D]" />
                  <span>Télécharger mon CV</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. PIED DE PAGE */}
      <footer className="rounded-t-[4rem] border-t border-white/15 bg-[#070D12] px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="text-sm text-[#E6F1EE]/85">
            <span className="font-semibold text-white">Mamadou Niokane</span>
            <span className="mx-2 text-[#2EE59D]">·</span>
            <span>Ingénieur Agronome</span>
            <span className="mx-2 text-[#2EE59D]">·</span>
            <span className="font-mono text-xs">2026</span>
          </div>

          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#2EE59D]/35 bg-[#10B981]/15 px-4 py-1.5 font-mono text-xs font-medium text-[#7AF7C5]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2EE59D] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2EE59D]" />
            </span>
            <span>En ligne</span>
          </div>
        </div>
      </footer>

      {/* Contact Message Modal — Direct Email & Webmail */}
      {contactModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          onClick={() => setContactModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1218]/80 p-4 sm:p-6 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[2rem] border border-[#2EE59D]/40 bg-[#101B24] p-6 sm:p-8 text-[#F4F7F6] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setContactModalOpen(false)}
              aria-label="Fermer la fenêtre de contact"
              className="btn-magnetic absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:border-[#2EE59D] hover:bg-[#2EE59D]/20"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#2EE59D]">
              Contact direct
            </span>

            <h3
              id="contact-modal-title"
              className="mt-2 pr-10 font-serif italic text-3xl sm:text-4xl text-white"
            >
              Envoyer un message
            </h3>

            {/* Destinataire + Copier */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#2EE59D]/30 bg-[#0B1218]/80 px-4 py-3">
              <div className="flex items-center gap-2.5 text-sm">
                <span className="font-mono text-xs uppercase text-[#5EF2B8]">À :</span>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-mono text-sm text-white hover:text-[#5EF2B8] hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2EE59D]/35 bg-[#10B981]/15 px-3 py-1 font-mono text-xs font-semibold text-[#7AF7C5] transition-colors hover:bg-[#10B981]/30"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#2EE59D]" />
                    <span>Copié !</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#2EE59D]" />
                    <span>Copier</span>
                  </>
                )}
              </button>
            </div>

            {/* Formulaire d'envoi direct vers mamadou.niokane@yahoo.fr */}
            {sendStatus === 'sent' ? (
              <div className="mt-6 rounded-2xl border border-[#2EE59D]/45 bg-[#10B981]/15 p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#10E59A] text-[#051B14]">
                  <Check className="h-6 w-6" />
                </div>
                <h4 className="mt-4 font-sans text-lg font-bold text-white">Message envoyé !</h4>
                <p className="mt-2 text-sm text-[#E6F1EE]/85">{sendFeedback}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSendStatus('idle');
                    setSendFeedback('');
                  }}
                  className="btn-magnetic mt-5 inline-flex items-center gap-2 rounded-full border border-[#2EE59D]/45 bg-white/[0.06] px-5 py-2.5 text-xs font-semibold text-white hover:border-[#2EE59D] hover:bg-[#2EE59D]/15"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="mt-5 space-y-4 text-left">
                {/* Champ honeypot anti-spam invisible */}
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  value={contactForm.honey}
                  onChange={(e) => setContactForm((prev) => ({ ...prev, honey: e.target.value }))}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#E6F1EE]/80"
                    >
                      Votre nom *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Ex. Aminata Diallo"
                      className="mt-1.5 w-full rounded-2xl border border-white/15 bg-[#0B1218]/75 px-4 py-2.5 text-sm text-white placeholder-white/35 focus:border-[#2EE59D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#E6F1EE]/80"
                    >
                      Votre e-mail *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="Ex. nom@organisation.org"
                      className="mt-1.5 w-full rounded-2xl border border-white/15 bg-[#0B1218]/75 px-4 py-2.5 text-sm text-white placeholder-white/35 focus:border-[#2EE59D] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#E6F1EE]/80"
                  >
                    Objet
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={contactForm.subject}
                    onChange={(e) =>
                      setContactForm((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-2xl border border-white/15 bg-[#0B1218]/75 px-4 py-2.5 text-sm text-white placeholder-white/35 focus:border-[#2EE59D] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#E6F1EE]/80"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Décrivez brièvement votre besoin (étude, évaluation, mission de conseil...)"
                    className="mt-1.5 w-full rounded-2xl border border-white/15 bg-[#0B1218]/75 px-4 py-2.5 text-sm text-white placeholder-white/35 focus:border-[#2EE59D] focus:outline-none"
                  />
                </div>

                {sendFeedback && (
                  <p
                    role="status"
                    className={`rounded-2xl border px-4 py-3 text-xs leading-relaxed ${
                      sendStatus === 'activation'
                        ? 'border-[#2EE59D]/45 bg-[#10B981]/15 text-[#7AF7C5]'
                        : 'border-amber-400/40 bg-amber-500/10 text-amber-200'
                    }`}
                  >
                    {sendFeedback}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sendStatus === 'sending'}
                  className="btn-magnetic flex w-full items-center justify-center gap-2 rounded-full bg-[#10E59A] px-6 py-3.5 text-sm font-bold text-[#051B14] shadow-[0_14px_34px_-10px_rgba(16,229,154,0.8)] hover:bg-[#3BF2B0] disabled:cursor-wait disabled:opacity-70"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {sendStatus === 'sending' ? 'Envoi en cours...' : 'Envoyer le message'}
                  </span>
                </button>
              </form>
            )}

            {/* Webmails directs (fonctionne sans client mail configuré) */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-center font-mono text-[11px] uppercase tracking-wider text-[#E6F1EE]/70">
                Ou ouvrir directement via votre messagerie web
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                <a
                  href={gmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-magnetic inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3 py-2.5 text-xs font-semibold text-white hover:border-[#2EE59D] hover:bg-[#2EE59D]/15"
                >
                  <span>Gmail</span>
                  <ExternalLink className="h-3 w-3 text-[#2EE59D]" />
                </a>
                <a
                  href={yahooHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-magnetic inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3 py-2.5 text-xs font-semibold text-white hover:border-[#2EE59D] hover:bg-[#2EE59D]/15"
                >
                  <span>Yahoo Mail</span>
                  <ExternalLink className="h-3 w-3 text-[#2EE59D]" />
                </a>
                <a
                  href={outlookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-magnetic inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3 py-2.5 text-xs font-semibold text-white hover:border-[#2EE59D] hover:bg-[#2EE59D]/15"
                >
                  <span>Outlook</span>
                  <ExternalLink className="h-3 w-3 text-[#2EE59D]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Experience Projects & Missions Modal */}
      {selectedExp && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exp-modal-title"
          onClick={() => setSelectedExp(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1218]/80 p-4 sm:p-6 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[86vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-[#2EE59D]/40 bg-[#101B24] p-6 sm:p-9 text-[#F4F7F6] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedExp(null)}
              aria-label="Fermer la fenêtre"
              className="btn-magnetic absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:border-[#2EE59D] hover:bg-[#2EE59D]/20"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#2EE59D]">
              {selectedExp.period} · {selectedExp.location}
            </span>

            <h3
              id="exp-modal-title"
              className="mt-2 pr-10 font-sans text-2xl sm:text-3xl font-bold text-white"
            >
              {selectedExp.role}
            </h3>

            <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[#E6F1EE]/85">
              <span>{selectedExp.organization}</span>
              {selectedExp.orgUrl && (
                <a
                  href={selectedExp.orgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#5EF2B8] hover:underline"
                >
                  <span>Site</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>

            {/* Missions Clés */}
            <div className="mt-7">
              <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#5EF2B8]">
                <Briefcase className="h-3.5 w-3.5 text-[#2EE59D]" />
                <span>Missions clés</span>
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedExp.missions.map((mission) => (
                  <li
                    key={mission}
                    className="flex items-start gap-3 text-sm text-[#F4F7F6]/90 leading-relaxed"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2EE59D]" />
                    <span>{mission}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Projets Réalisés */}
            <div className="mt-8">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#5EF2B8]">
                Projets réalisés ({selectedExp.projects.length})
              </h4>
              <div className="mt-4 space-y-3.5">
                {selectedExp.projects.map((proj) => (
                  <div
                    key={`${proj.title}-${proj.period}`}
                    className="rounded-[1.5rem] border border-white/15 bg-white/[0.06] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#2EE59D]">
                        {proj.period}
                      </span>
                      <span className="rounded-full bg-[#10B981]/20 px-3 py-0.5 font-mono text-[11px] font-medium text-[#7AF7C5]">
                        {proj.role}
                      </span>
                    </div>
                    <h5 className="mt-2 font-sans text-base font-semibold text-white">
                      {proj.title}
                    </h5>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#E6F1EE]/85">
                      {proj.highlights}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
