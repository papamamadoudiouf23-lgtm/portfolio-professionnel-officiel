import { useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Code2,
  Database,
  Download,
  FileText,
  GitBranch,
  Layers3,
  MonitorSmartphone,
  Palette,
  Server,
  Smartphone,
  Sparkles,
  Workflow,
  Wrench,
  Bot,
  Package,
  ShieldCheck,
  GraduationCap,
  Leaf,
  ShoppingBasket,
  HeartHandshake,
  MapPinned,
  Building2,
  Globe,
  CheckCircle2,
  Rocket,
  Lightbulb,
} from "lucide-react";

import { Contact } from "../composants/commun/Contact";

/* =========================================================
   CONFIGURATION
========================================================= */

const cheminCV = "/documents/cv-papa-mamadou-diouf.pdf";
const cheminPortrait = "/images/profil/portrait.jpg";

/* =========================================================
   TECHNOLOGIES
========================================================= */

const groupesTechnologies = [
  {
    titre: "Frontend",
    description: "Interfaces modernes et expériences utilisateur.",
    icone: MonitorSmartphone,
    technologies: [
      { nom: "HTML5", logo: "html" },
      { nom: "CSS3", logo: "css" },
      { nom: "JavaScript", logo: "js" },
      { nom: "TypeScript", logo: "ts" },
      { nom: "React", logo: "react" },
      { nom: "Vue.js", logo: "vue" },
      { nom: "Next.js", logo: "nextjs" },
      { nom: "Tailwind CSS", logo: "tailwind" },
      { nom: "Bootstrap", logo: "bootstrap" },
    ],
  },
  {
    titre: "Backend",
    description: "Développement de la logique applicative.",
    icone: Server,
    technologies: [
      { nom: "PHP", logo: "php" },
      { nom: "Laravel", logo: "laravel" },
      { nom: "Symfony", logo: "symfony" },
      { nom: "Node.js", logo: "nodejs" },
      { nom: "Express", logo: "express" },
    ],
  },
  {
    titre: "Bases de données",
    description: "Stockage, organisation et gestion des données.",
    icone: Database,
    technologies: [
      { nom: "MySQL", logo: "mysql" },
      { nom: "PostgreSQL", logo: "postgres" },
      { nom: "SQLite", logo: "sqlite" },
      { nom: "Redis", logo: "redis" },
      { nom: "Prisma", logo: "prisma" },
    ],
  },
  {
    titre: "Mobile",
    description: "Applications mobiles multiplateformes.",
    icone: Smartphone,
    technologies: [
      { nom: "Flutter", logo: "flutter" },
      { nom: "Dart", logo: "dart" },
    ],
  },
  {
    titre: "DevOps et systèmes",
    description: "Environnements, outils et déploiement.",
    icone: Workflow,
    technologies: [
      { nom: "Docker", logo: "docker" },
      { nom: "Nginx", logo: "nginx" },
      { nom: "Linux", logo: "linux" },
      { nom: "Ubuntu", logo: "ubuntu" },
    ],
  },
  {
    titre: "Outils de développement",
    description: "Conception, versionnement et tests.",
    icone: Wrench,
    technologies: [
      { nom: "Git", logo: "git" },
      { nom: "GitHub", logo: "github" },
      { nom: "GitLab", logo: "gitlab" },
      { nom: "Figma", logo: "figma" },
      { nom: "Postman", logo: "postman" },
    ],
  },
  {
    titre: "Éditeurs et environnements",
    description: "Environnements de travail et développement.",
    icone: Code2,
    technologies: [
      { nom: "VS Code", logo: "vscode" },
      { nom: "Android Studio", logo: "androidstudio" },
      { nom: "Cursor", logo: "cursor" },
    ],
  },
  {
    titre: "Intelligence artificielle",
    description: "Assistants IA et outils d'aide au développement.",
    icone: Bot,
    technologies: [
      { nom: "ChatGPT", logo: "chatgpt" },
      { nom: "Claude", logo: "claude" },
      { nom: "Gemini", logo: "gemini" },
      { nom: "Perplexity", logo: "perplexity" },
      { nom: "DeepSeek", logo: "deepseek" },
      { nom: "GitHub Copilot", logo: "copilot" },
    ],
  },
];

/* =========================================================
   DOMAINES D'EXPERTISE
========================================================= */

const axes = [
  {
    numero: "01",
    titre: "Interfaces web",
    description:
      "Conception d'interfaces modernes, responsives et accessibles, avec une attention particulière portée à l'expérience utilisateur.",
    icone: MonitorSmartphone,
    tags: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    numero: "02",
    titre: "Logique applicative",
    description:
      "Développement de fonctionnalités, organisation des composants et structuration des applications.",
    icone: Braces,
    tags: ["JavaScript", "PHP", "Node.js"],
  },
  {
    numero: "03",
    titre: "Architecture et qualité",
    description:
      "Organisation du code, réutilisabilité, maintenabilité et recherche de solutions adaptées aux besoins.",
    icone: Layers3,
    tags: ["Architecture", "Git", "Bonnes pratiques"],
  },
  {
    numero: "04",
    titre: "Environnements techniques",
    description:
      "Utilisation des outils de développement, gestion des environnements et préparation des applications au déploiement.",
    icone: GitBranch,
    tags: ["Linux", "Docker", "Postman"],
  },
];

/* =========================================================
   PROJETS DU PORTFOLIO
========================================================= */

type StatutProjet = "realise" | "preparation" | "a-documenter";

type Projet = {
  numero: string;
  nom: string;
  domaine: string;
  description: string;
  statut: StatutProjet;
  icone: typeof Globe;
  details?: string[];
};

const projets: Projet[] = [
  {
    numero: "01",
    nom: "e-Sénégal",
    domaine: "Services numériques",
    description:
      "Reproduction et modernisation d'une plateforme de services numériques inspirée de la plateforme e-Sénégal, avec une approche orientée vers une expérience utilisateur plus moderne.",
    statut: "realise",
    icone: Globe,
  },
  {
    numero: "02",
    nom: "Gestion intelligente des files d'attente",
    domaine: "Services numériques · Santé · Administration",
    description:
      "Plateforme de gestion des files d'attente permettant aux usagers de prendre un ticket à distance et de suivre leur passage dans un service.",
    statut: "realise",
    icone: Building2,
  },
  {
    numero: "03",
    nom: "Plateforme de tourisme",
    domaine: "Tourisme",
    description:
      "Projet de plateforme numérique consacré au secteur du tourisme.",
    statut: "realise",
    icone: MapPinned,
  },
  {
    numero: "04",
    nom: "Plateforme e-commerce",
    domaine: "Commerce numérique",
    description:
      "Projet de plateforme de commerce électronique.",
    statut: "realise",
    icone: ShoppingBasket,
  },
  {
    numero: "05",
    nom: "ALTIS",
    domaine: "Projet numérique",
    description:
      "Projet intégré au portefeuille. Sa présentation détaillée sera complétée lorsque son périmètre fonctionnel sera documenté.",
    statut: "a-documenter",
    icone: Package,
  },
  {
    numero: "06",
    nom: "AGROCONNECT",
    domaine: "Agriculture · Élevage",
    description:
      "Projet de marché agricole numérique destiné à faciliter la mise en relation entre producteurs, éleveurs, commerçants, grossistes et acheteurs.",
    statut: "preparation",
    icone: Leaf,
    details: [
      "Mise en relation des acteurs agricoles",
      "Recherche de fournisseurs et de produits",
      "Annonces et commandes",
      "Échanges entre vendeurs et acheteurs",
    ],
  },
  {
    numero: "07",
    nom: "MARCHÉ FRAIS",
    domaine: "Commerce · Produits locaux",
    description:
      "Projet de boutique numérique dédiée à la commercialisation de produits frais et locaux.",
    statut: "preparation",
    icone: ShoppingBasket,
    details: [
      "Fruits et légumes",
      "Céréales et produits locaux",
      "Viande, volaille et poisson",
      "Commandes et suivi de livraison",
    ],
  },
  {
    numero: "08",
    nom: "ÉDUCAMPUS",
    domaine: "Éducation · Gestion scolaire",
    description:
      "Projet de plateforme numérique destinée à faciliter la gestion et le suivi des activités scolaires.",
    statut: "preparation",
    icone: GraduationCap,
    details: [
      "Gestion des inscriptions",
      "Suivi des élèves et enseignants",
      "Gestion des notes et absences",
      "Espace de suivi pour les parents",
    ],
  },
  {
    numero: "09",
    nom: "SUTURA",
    domaine: "Mobilité · Transport féminin",
    description:
      "Projet de mobilité dédié aux femmes, avec un système de réservation et un environnement de transport pensé autour de la sécurité.",
    statut: "preparation",
    icone: HeartHandshake,
    details: [
      "Mise en relation avec des conductrices",
      "Réservation de trajets",
      "Suivi et partage de trajet",
      "Assistance et dispositif SOS",
    ],
  },
  {
    numero: "10",
    nom: "SAFE JIGGEN",
    domaine: "Protection · Prévention · Assistance",
    description:
      "Projet de plateforme numérique de protection et d'assistance destinée aux femmes.",
    statut: "preparation",
    icone: ShieldCheck,
    details: [
      "Bouton SOS et cercle de confiance",
      "Partage de position",
      "Répertoire de structures d'aide",
      "Signalements confidentiels et prévention",
    ],
  },
];

/* =========================================================
   STYLES PROPRES À LA PAGE
========================================================= */

const stylesPage = `
  .accueil-portfolio {
    background: var(--bg);
    color: var(--text);
  }

  .accueil-hero {
    background:
      radial-gradient(circle at 12% 18%, var(--accent-soft), transparent 32%),
      radial-gradient(circle at 90% 12%, rgba(101, 121, 255, .08), transparent 28%),
      linear-gradient(135deg, var(--bg-secondaire), var(--bg));
  }

  /* CADRE DU PORTRAIT */

  .portrait-cadre {
    position: relative;
    isolation: isolate;
    width: 100%;
    aspect-ratio: 4 / 5;
    box-sizing: border-box;
    overflow: visible;
    border-radius: 2rem;
    padding: 5px;
    background: linear-gradient(145deg, var(--accent), var(--bleu));
    box-shadow: var(--ombre);
  }

  .portrait-cadre::before {
    content: "";
    position: absolute;
    inset: -15px;
    z-index: -1;
    border: 1px solid var(--border-fort);
    border-radius: 2.5rem;
    pointer-events: none;
  }

  .portrait-image {
    position: absolute;
    inset: 5px;
    display: block;
    width: calc(100% - 10px);
    height: calc(100% - 10px);
    box-sizing: border-box;
    object-fit: cover;
    object-position: center 35%;
    border-radius: 1.8rem;
    filter: none;
    image-rendering: auto;
  }

  .section-label {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--accent);
    font-size: 12px;
    font-weight: 800;
    letter-spacing: .15em;
    text-transform: uppercase;
  }

  .section-label::before {
    content: "";
    width: 24px;
    height: 2px;
    background: var(--accent);
    border-radius: 10px;
  }

  .texte-degrade {
    background: linear-gradient(100deg, var(--text) 10%, var(--accent) 75%, var(--bleu));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .carte-portfolio {
    border: 1px solid var(--border);
    background: var(--surface);
    transition:
      border-color 250ms ease,
      background-color 250ms ease,
      box-shadow 250ms ease,
      transform 250ms ease;
  }

  .carte-portfolio:hover {
    border-color: var(--border-fort);
    box-shadow: var(--ombre);
    transform: translateY(-4px);
  }

  .technologie-logo {
    filter: none;
  }

  .badge-projet-realise {
    color: var(--accent);
    background: var(--accent-soft);
    border: 1px solid var(--border);
  }

  .badge-projet-preparation {
    color: var(--bleu);
    background: rgba(101, 121, 255, .10);
    border: 1px solid rgba(101, 121, 255, .18);
  }

  .badge-projet-documentation {
    color: var(--text-secondaire);
    background: var(--bg-tertiaire);
    border: 1px solid var(--border);
  }

  .bloc-cv {
    background:
      radial-gradient(circle at 90% 0%, var(--accent-soft), transparent 35%),
      linear-gradient(135deg, var(--bg-tertiaire), var(--bg-secondaire));
    border: 1px solid var(--border);
  }

  .bouton-principal {
    background: var(--accent);
    color: #17171b;
    transition: background-color 200ms ease, transform 200ms ease;
  }

  .bouton-principal:hover {
    background: var(--accent-hover);
    transform: translateY(-2px);
  }

  .bouton-secondaire {
    background: var(--surface);
    color: var(--text);
    border: 1px solid var(--border-fort);
    transition: border-color 200ms ease, color 200ms ease;
  }

  .bouton-secondaire:hover {
    border-color: var(--accent);
    color: var(--accent);
  }

  @media (prefers-reduced-motion: reduce) {
    .accueil-portfolio *,
    .accueil-portfolio *::before,
    .accueil-portfolio *::after {
      animation-duration: .01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: .01ms !important;
    }
  }
`;

/* =========================================================
   COMPOSANT : LOGO DE SECOURS
========================================================= */

function LogoSecours({ nom }: { nom: string }) {
  return (
    <div
      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-tertiaire)] text-sm font-bold text-[var(--accent)]"
      aria-label={`Logo ${nom}`}
    >
      {nom.slice(0, 2).toUpperCase()}
    </div>
  );
}

/* =========================================================
   COMPOSANT : CARTE TECHNOLOGIE
========================================================= */
function CarteTechnologie({
  nom,
  logo,
}: {
  nom: string;
  logo: string;
}) {
  const [erreur, setErreur] = useState(false);

  const logosPersonnalises: Record<string, string> = {
    html: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    css: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    js: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    ts: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    react: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    vue: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
    nextjs: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    tailwind: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    bootstrap: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",

    php: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    laravel: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
    symfony: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/symfony/symfony-original.svg",
    nodejs: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    express: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",

    mysql: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    postgres: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    sqlite: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg",
    redis: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
    prisma: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",

    flutter: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
    dart: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg",

    docker: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    nginx: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg",
    linux: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
    ubuntu: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ubuntu/ubuntu-plain.svg",

    git: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    github: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    gitlab: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg",
    figma: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    postman: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",

    vscode: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
    androidstudio: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg",

    // Éditeurs et environnements
    cursor: "https://cdn.simpleicons.org/cursor",

    // Intelligence artificielle
    chatgpt: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
    claude: "https://cdn.simpleicons.org/anthropic",
    gemini: "https://cdn.simpleicons.org/googlegemini",
    perplexity: "https://cdn.simpleicons.org/perplexity",
    deepseek: "https://cdn.simpleicons.org/deepseek",
    copilot: "https://cdn.simpleicons.org/githubcopilot",
    };

  const logoUrl = logosPersonnalises[logo];

  return (
    <div className="carte-portfolio group flex items-center gap-3 rounded-2xl p-3 hover:scale-[1.02]">
      {logoUrl && !erreur ? (
        <img
          src={logoUrl}
          alt={`Logo ${nom}`}
          className="technologie-logo h-9 w-9 object-contain"
          loading="lazy"
          decoding="async"
          onError={() => setErreur(true)}
        />
      ) : (
        <LogoSecours nom={nom} />
      )}

      <span className="text-sm font-semibold text-[var(--text)]">
        {nom}
      </span>
    </div>
  );
}

/* =========================================================
   COMPOSANT : BADGE DE STATUT
========================================================= */

function BadgeStatut({ statut }: { statut: StatutProjet }) {
  if (statut === "realise") {
    return (
      <span className="badge-projet-realise inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold">
        <CheckCircle2 size={14} />
        Réalisé · Déploiement restant
      </span>
    );
  }

  if (statut === "a-documenter") {
    return (
      <span className="badge-projet-documentation inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold">
        <FileText size={14} />
        Informations à compléter
      </span>
    );
  }

  return (
    <span className="badge-projet-preparation inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold">
      <Rocket size={14} />
      À développer
    </span>
  );
}

/* =========================================================
   COMPOSANT : CARTE PROJET
========================================================= */

function CarteProjet({ projet }: { projet: Projet }) {
  const Icone = projet.icone;

  return (
    <article className="carte-portfolio group flex h-full flex-col rounded-3xl p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)] transition-colors group-hover:border-[var(--accent)]">
          <Icone size={26} strokeWidth={1.7} />
        </div>

        <span className="text-sm font-bold tracking-widest text-[var(--text-muted)]">
          {projet.numero}
        </span>
      </div>

      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
        {projet.domaine}
      </p>

      <h3 className="mb-3 text-xl font-bold text-[var(--text)]">
        {projet.nom}
      </h3>

      <p className="mb-5 text-sm leading-7 text-[var(--text-secondaire)]">
        {projet.description}
      </p>

      {projet.details && (
        <ul className="mb-6 space-y-2">
          {projet.details.map((detail) => (
            <li
              key={detail}
              className="flex items-start gap-2 text-sm text-[var(--text-secondaire)]"
            >
              <CheckCircle2
                size={15}
                className="mt-0.5 shrink-0 text-[var(--accent)]"
              />
              {detail}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto border-t border-[var(--border)] pt-5">
        <BadgeStatut statut={projet.statut} />
      </div>
    </article>
  );
}

/* =========================================================
   PAGE ACCUEIL
========================================================= */

export function Accueil() {
  const [menuTechnologies, setMenuTechnologies] = useState("Tous");

  const categories = [
    "Tous",
    ...groupesTechnologies.map((groupe) => groupe.titre),
  ];

  const technologiesAffichees =
    menuTechnologies === "Tous"
      ? groupesTechnologies
      : groupesTechnologies.filter(
          (groupe) => groupe.titre === menuTechnologies
        );

  const projetsRealises = projets.filter(
    (projet) => projet.statut === "realise"
  ).length;

  return (
    <main className="accueil-portfolio overflow-hidden">
      <style>{stylesPage}</style>

      {/* HERO */}

      <section className="accueil-hero relative px-6 pb-24 pt-24 lg:px-12 lg:pb-32 lg:pt-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--accent)] shadow-sm">
              <Sparkles size={16} />
              Portfolio professionnel
            </div>

            <p className="mb-4 text-sm font-bold uppercase tracking-[.22em] text-[var(--text-secondaire)]">
              Bonjour, je suis
            </p>

            <h1 className="mb-5 text-4xl font-black leading-tight tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">
              Papa Mamadou
              <span className="mt-2 block texte-degrade">
                Diouf
              </span>
            </h1>

            <h2 className="mb-6 text-xl font-bold text-[var(--text)] sm:text-2xl">
              Développeur Full Stack
            </h2>

            <p className="mb-8 max-w-2xl text-base leading-8 text-[var(--text-secondaire)] sm:text-lg">
              Je conçois et développe des solutions numériques modernes,
              des applications web et mobiles, en accordant une importance
              particulière à la qualité du code, à l'expérience utilisateur
              et à la résolution de problèmes concrets.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projets"
                className="bouton-principal inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold shadow-lg"
              >
                Découvrir mes projets
                <ArrowUpRight size={17} />
              </a>

              <a
                href={cheminCV}
                download
                className="bouton-secondaire inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold"
              >
                <Download size={17} />
                Télécharger mon CV
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 border-t border-[var(--border)] pt-8">
              <div>
                <p className="text-3xl font-black text-[var(--text)]">
                  {projets.length}
                </p>
                <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                  Projets au portfolio
                </p>
              </div>

              <div>
                <p className="text-3xl font-black text-[var(--text)]">
                  {projetsRealises}
                </p>
                <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                  Projets réalisés
                </p>
              </div>

              <div>
                <p className="text-3xl font-black text-[var(--text)]">
                  Full Stack
                </p>
                <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                  Domaine de développement
                </p>
              </div>
            </div>
          </div>

          {/* PORTRAIT CORRIGÉ */}

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-[var(--accent-soft)] blur-3xl" />

            <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-[rgba(101,121,255,0.10)] blur-3xl" />

            <div className="portrait-cadre">
              <img
                src={cheminPortrait}
                alt="Portrait de Papa Mamadou Diouf"
                className="portrait-image"
                width={2624}
                height={3936}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />

              <div className="absolute -bottom-5 -left-7 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Code2 size={22} />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[var(--text)]">
                      Développement
                    </p>
                    <p className="text-xs text-[var(--text-secondaire)]">
                      Web et mobile
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <a
          href="#presentation"
          aria-label="Découvrir la suite"
          className="mx-auto mt-20 flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] transition hover:text-[var(--accent)]"
        >
          Découvrir
          <ArrowDown size={16} />
        </a>
      </section>

      {/* PRÉSENTATION */}

      <section
        id="presentation"
        className="scroll-mt-20 px-6 py-24 lg:px-12"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="section-label">Présentation</span>

            <h2 className="mt-5 text-3xl font-black leading-tight text-[var(--text)] sm:text-4xl">
              Transformer des idées en{" "}
              <span className="texte-degrade">
                solutions numériques.
              </span>
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-[var(--text-secondaire)]">
            <p>
              Le développement informatique représente pour moi un moyen
              de concevoir des outils utiles, accessibles et adaptés aux
              besoins réels des utilisateurs.
            </p>

            <p>
              Mon approche repose sur la compréhension du besoin,
              la conception d'une solution structurée, le développement
              et l'amélioration continue.
            </p>

            <p>
              Je m'intéresse particulièrement aux applications web,
              aux applications mobiles et aux plateformes numériques
              capables de simplifier les activités quotidiennes.
            </p>
          </div>
        </div>
      </section>

      {/* EXPERTISE */}

      <section
        id="expertise"
        className="bg-[var(--bg-secondaire)] px-6 py-24 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <span className="section-label">Domaines d'expertise</span>

            <h2 className="mt-5 text-3xl font-black text-[var(--text)] sm:text-4xl">
              Mes compétences techniques
            </h2>

            <p className="mt-5 leading-8 text-[var(--text-secondaire)]">
              Des compétences complémentaires pour intervenir sur
              différentes étapes du développement d'une application.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {axes.map((axe) => {
              const Icone = axe.icone;

              return (
                <article
                  key={axe.numero}
                  className="carte-portfolio rounded-3xl p-7"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icone size={23} />
                    </div>

                    <span className="text-sm font-black tracking-widest text-[var(--text-muted)]">
                      {axe.numero}
                    </span>
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-[var(--text)]">
                    {axe.titre}
                  </h3>

                  <p className="mb-6 text-sm leading-7 text-[var(--text-secondaire)]">
                    {axe.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {axe.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[var(--border)] bg-[var(--bg-tertiaire)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondaire)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}

      <section
        id="technologies"
        className="px-6 py-24 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <span className="section-label">Environnement technique</span>

            <h2 className="mt-5 text-3xl font-black text-[var(--text)] sm:text-4xl">
              Technologies et outils
            </h2>

            <p className="mt-5 leading-8 text-[var(--text-secondaire)]">
              Les technologies et outils que j'utilise dans mes activités
              de conception, de développement et de gestion de projets.
            </p>
          </div>

          <div className="mb-9 flex flex-wrap gap-2">
            {categories.map((categorie) => (
              <button
                key={categorie}
                type="button"
                onClick={() => setMenuTechnologies(categorie)}
                aria-pressed={menuTechnologies === categorie}
                className={`rounded-full px-4 py-2.5 text-xs font-bold transition ${
                  menuTechnologies === categorie
                    ? "border border-[var(--accent)] bg-[var(--accent)] text-[#17171b]"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondaire)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                }`}
              >
                {categorie}
              </button>
            ))}
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {technologiesAffichees.map((groupe) => {
              const Icone = groupe.icone;

              return (
                <article
                  key={groupe.titre}
                  className="rounded-3xl border border-[var(--border)] bg-[var(--bg-secondaire)] p-6"
                >
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)]">
                      <Icone size={21} />
                    </div>

                    <div>
                      <h3 className="font-bold text-[var(--text)]">
                        {groupe.titre}
                      </h3>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        {groupe.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {groupe.technologies.map((technologie) => (
                      <CarteTechnologie
                        key={technologie.nom}
                        nom={technologie.nom}
                        logo={technologie.logo}
                      />
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJETS */}

      <section
        id="projets"
        className="scroll-mt-20 bg-[var(--bg-secondaire)] px-6 py-24 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="section-label">Portfolio de projets</span>

              <h2 className="mt-5 text-3xl font-black text-[var(--text)] sm:text-4xl">
                Des projets orientés vers des besoins concrets.
              </h2>

              <p className="mt-5 leading-8 text-[var(--text-secondaire)]">
                Une sélection de projets réalisés et de solutions
                numériques en préparation dans différents domaines.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4">
              <p className="text-3xl font-black text-[var(--accent)]">
                {projets.length}
              </p>
              <p className="text-xs font-semibold text-[var(--text-muted)]">
                Projets référencés
              </p>
            </div>
          </div>

          <div className="mb-8 flex flex-wrap gap-4 text-xs font-semibold text-[var(--text-secondaire)]">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
              Réalisé · Déploiement restant
            </span>

            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--bleu)]" />
              À développer
            </span>

            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-muted)]" />
              Informations à compléter
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projets.map((projet) => (
              <CarteProjet
                key={projet.numero}
                projet={projet}
              />
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-[var(--border-fort)] bg-[var(--surface)] p-7 sm:p-9">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-bold text-[var(--text)]">
                  Une idée de projet ?
                </h3>

                <p className="mt-2 max-w-xl text-sm leading-7 text-[var(--text-secondaire)]">
                  Échangeons autour de vos besoins et des solutions
                  numériques envisageables.
                </p>
              </div>

              <a
                href="#contact"
                className="bouton-principal inline-flex w-fit items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
              >
                Me contacter
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CV */}

      <section
        id="cv"
        className="px-6 py-24 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="bloc-cv relative overflow-hidden rounded-[2rem] px-7 py-12 sm:px-12 sm:py-16">
            <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-[var(--accent-soft)] blur-3xl" />
            <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[rgba(101,121,255,0.10)] blur-3xl" />

            <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-[.2em] text-[var(--accent)]">
                  Curriculum vitæ
                </span>

                <h2 className="mt-5 text-3xl font-black text-[var(--text)] sm:text-4xl">
                  Découvrir mon parcours professionnel.
                </h2>

                <p className="mt-5 leading-8 text-[var(--text-secondaire)]">
                  Retrouvez mon profil, mes compétences et mes informations
                  professionnelles dans mon CV.
                </p>
              </div>

              <a
                href={cheminCV}
                download
                className="bouton-principal inline-flex shrink-0 items-center gap-3 rounded-xl px-6 py-4 text-sm font-bold"
              >
                <FileText size={19} />
                Télécharger mon CV
                <Download size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* APPROCHE */}

      <section
        id="approche"
        className="bg-[var(--bg-secondaire)] px-6 py-24 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <span className="section-label">Ma démarche</span>

            <h2 className="mt-5 text-3xl font-black text-[var(--text)] sm:text-4xl">
              Une approche structurée du développement.
            </h2>

            <p className="mt-5 leading-8 text-[var(--text-secondaire)]">
              Chaque projet doit répondre à un besoin clairement identifié
              et suivre une démarche cohérente.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                numero: "01",
                titre: "Comprendre",
                description:
                  "Analyser le besoin, les utilisateurs et les objectifs du projet.",
                icone: Lightbulb,
              },
              {
                numero: "02",
                titre: "Concevoir",
                description:
                  "Définir une structure claire et une expérience utilisateur adaptée.",
                icone: Palette,
              },
              {
                numero: "03",
                titre: "Développer",
                description:
                  "Construire la solution avec des technologies appropriées.",
                icone: Code2,
              },
              {
                numero: "04",
                titre: "Améliorer",
                description:
                  "Tester, corriger et faire évoluer la solution.",
                icone: ArrowDownRight,
              },
            ].map((etape) => {
              const Icone = etape.icone;

              return (
                <article
                  key={etape.numero}
                  className="carte-portfolio rounded-3xl p-6"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icone size={22} />
                    </div>

                    <span className="text-sm font-black tracking-widest text-[var(--text-muted)]">
                      {etape.numero}
                    </span>
                  </div>

                  <h3 className="mb-3 text-lg font-bold text-[var(--text)]">
                    {etape.titre}
                  </h3>

                  <p className="text-sm leading-7 text-[var(--text-secondaire)]">
                    {etape.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      {/* CONTACT */}
      <Contact />

      {/* PIED DE PAGE */}
    </main>
  );
}

export default Accueil;