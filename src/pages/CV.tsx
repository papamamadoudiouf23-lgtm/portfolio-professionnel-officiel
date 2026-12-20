import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Languages,
  Laptop,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UserRound,
  Heart,
  MonitorSmartphone,
  Braces,
  Workflow,
  Wrench,
  GitBranch,
  Database,
  Smartphone,
} from "lucide-react";
import { Link } from "react-router-dom";

const cheminCV = "/documents/cv-papa-mamadou-diouf.pdf";

/* =========================================
   DOMAINES D'EXPERTISE
========================================= */

const expertises = [
  {
    numero: "01",
    titre: "Interfaces web",
    description:
      "Conception d'interfaces modernes, responsives et accessibles, avec une attention particulière portée à l'expérience utilisateur.",
    icone: MonitorSmartphone,
  },
  {
    numero: "02",
    titre: "Logique applicative",
    description:
      "Structuration des composants, gestion des états et organisation du code pour construire des applications évolutives.",
    icone: Braces,
  },
  {
    numero: "03",
    titre: "Architecture et qualité",
    description:
      "Organisation des projets, lisibilité du code et recherche de solutions techniques cohérentes et maintenables.",
    icone: Workflow,
  },
  {
    numero: "04",
    titre: "DevOps et environnements",
    description:
      "Gestion des versions avec Git et GitHub, préparation des environnements de développement et découverte des pratiques liées au déploiement.",
    icone: Wrench,
  },
];

/* =========================================
   COMPÉTENCES TECHNIQUES
========================================= */

const competences = [
  {
    categorie: "Fondamentaux du web",
    icone: Code2,
    elements: ["HTML", "CSS", "JavaScript", "TypeScript"],
  },
  {
    categorie: "Frontend",
    icone: MonitorSmartphone,
    elements: ["React", "Tailwind CSS"],
  },
  {
    categorie: "Backend",
    icone: Braces,
    elements: ["PHP", "Laravel"],
  },
  {
    categorie: "Bases de données",
    icone: Database,
    elements: ["MySQL"],
  },
  {
    categorie: "Développement mobile",
    icone: Smartphone,
    elements: ["Flutter", "Dart"],
  },
  {
    categorie: "Versionnement",
    icone: GitBranch,
    elements: ["Git", "GitHub"],
  },
];

/* =========================================
   OUTILS DE TRAVAIL
========================================= */

const outils = [
  "Visual Studio Code",
  "Cursor",
  "Android Studio",
  "Postman",
  "ChatGPT",
];

/* =========================================
   CENTRES D'INTÉRÊT
========================================= */

const centresInteret = [
  "Intelligence artificielle",
  "Cybersécurité",
  "Design numérique",
  "Développement Web",
  "Développement Mobile",
  "Innovation technologique",
];

/* =========================================
   COMPOSANT : TITRE DE SECTION
========================================= */

function SectionTitle({
  icon,
  children,
  description,
}: {
  icon: ReactNode;
  children: ReactNode;
  description?: string;
}) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
          {icon}
        </span>

        <div>
          <h2 className="text-lg font-bold tracking-tight">{children}</h2>

          {description && (
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================
   COMPOSANT : CARTE DE FORMATION
========================================= */

function CarteFormation({
  titre,
  etablissement,
  description,
  annee,
}: {
  titre: string;
  etablissement: string;
  description: string;
  annee?: string;
}) {
  return (
    <article className="relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">{titre}</h3>

          <p className="mt-1 text-sm font-medium text-[var(--accent)]">
            {etablissement}
          </p>
        </div>

        {annee && (
          <span className="rounded-full bg-[var(--accent)]/10 px-3 py-1 text-xs font-medium text-[var(--accent)]">
            {annee}
          </span>
        )}
      </div>

      <p className="mt-3 text-sm leading-7 text-[var(--text-secondaire)]">
        {description}
      </p>
    </article>
  );
}

/* =========================================
   COMPOSANT : CARTE D'EXPERTISE
========================================= */

function CarteExpertise({
  numero,
  titre,
  description,
  icone,
}: {
  numero: string;
  titre: string;
  description: string;
  icone: ReactNode;
}) {
  return (
    <article className="flex gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition duration-300 hover:border-[var(--accent)]/50">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
        {icone}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-semibold tracking-widest text-[var(--accent)]">
            {numero}
          </span>

          <h3 className="text-sm font-bold">{titre}</h3>
        </div>

        <p className="mt-2 text-xs leading-6 text-[var(--text-secondaire)]">
          {description}
        </p>
      </div>
    </article>
  );
}

/* =========================================
   PAGE CV
========================================= */

export default function CV() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--bg)] px-4 py-8 text-[var(--text)] sm:px-6 lg:py-12">

      {/* Décoration d'arrière-plan */}

      <div
        className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[var(--accent)]/5 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -left-40 top-[650px] h-80 w-80 rounded-full bg-[var(--accent)]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">

        {/* Barre supérieure */}

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondaire)] transition hover:text-[var(--accent)]"
          >
            <ArrowLeft
              size={17}
              className="transition group-hover:-translate-x-1"
            />

            Retour au portfolio
          </Link>

          <a
            href={cheminCV}
            download
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[var(--accent)]/15 transition hover:-translate-y-0.5 hover:opacity-90"
          >
            <Download size={17} />
            Télécharger le CV
          </a>
        </div>

        {/* IDENTITÉ */}

        <section className="relative mb-8 overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-9 lg:p-12">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[var(--accent)]/10 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/20 bg-[var(--accent)]/10 px-4 py-2 text-xs font-semibold tracking-wider text-[var(--accent)]">
                <Sparkles size={14} />
                CURRICULUM VITAE
              </div>

              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Bonjour, je suis
              </p>

              <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Papa Mamadou
                <span className="block text-[var(--accent)]">Diouf.</span>
              </h1>

              <h2 className="mt-5 text-xl font-semibold sm:text-2xl">
                Développeur Full Stack
                <span className="text-[var(--accent)]"> | Web & Mobile</span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-[var(--text-secondaire)] sm:text-base">
                Passionné par le développement informatique, je conçois
                des interfaces web et développe mes compétences dans
                la réalisation d'applications numériques. Je m'intéresse
                à la logique applicative, à l'architecture logicielle
                et aux environnements de développement. Curieux et
                motivé, je cherche continuellement à approfondir mes
                connaissances à travers des projets concrets.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="mailto:papamamadoudiouf23@gmail.com"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Mail size={16} />
                  Me contacter
                </a>

                <a
                  href={cheminCV}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                >
                  Voir le PDF
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>

            {/* Monogramme */}

            <div className="hidden lg:flex lg:items-center lg:justify-center">
              <div className="relative flex h-52 w-52 items-center justify-center rounded-[2.5rem] border border-[var(--accent)]/20 bg-[var(--accent)]/5">
                <div className="absolute inset-3 rounded-[2rem] border border-dashed border-[var(--accent)]/30" />

                <span className="text-7xl font-black tracking-tighter text-[var(--accent)]">
                  PD
                </span>

                <span className="absolute bottom-5 text-[10px] font-semibold tracking-[0.3em] text-[var(--text-muted)]">
                  DEVELOPER
                </span>
              </div>
            </div>
          </div>

          {/* Coordonnées */}

          <div className="relative mt-10 grid gap-4 border-t border-[var(--border)] pt-7 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                <MapPin size={17} />
              </span>

              <div>
                <p className="text-xs text-[var(--text-muted)]">
                  Localisation
                </p>

                <p className="text-sm font-medium">Sénégal</p>
              </div>
            </div>

            <a
              href="mailto:papamamadoudiouf23@gmail.com"
              className="flex items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                <Mail size={17} />
              </span>

              <div className="min-w-0">
                <p className="text-xs text-[var(--text-muted)]">E-mail</p>

                <p className="break-all text-sm font-medium">
                  papamamadoudiouf23@gmail.com
                </p>
              </div>
            </a>

            <a
              href="tel:+221779745350"
              className="flex items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                <Phone size={17} />
              </span>

              <div>
                <p className="text-xs text-[var(--text-muted)]">
                  Téléphone
                </p>

                <p className="text-sm font-medium">
                  +221 77 974 53 50
                </p>
              </div>
            </a>
          </div>
        </section>

        {/* CONTENU PRINCIPAL */}

        <div className="grid items-start gap-8 lg:grid-cols-[1.55fr_0.85fr]">

          {/* COLONNE PRINCIPALE */}

          <div className="space-y-9">

            {/* Profil */}

            <section>
              <SectionTitle
                icon={<UserRound size={20} />}
                description="Qui suis-je ?"
              >
                Profil professionnel
              </SectionTitle>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <p className="text-sm leading-8 text-[var(--text-secondaire)]">
                  Développeur Full Stack orienté Web et Mobile, je possède
                  des connaissances en développement frontend, backend
                  et mobile. Je travaille notamment avec HTML, CSS,
                  JavaScript, TypeScript, React, Tailwind CSS, PHP,
                  Laravel, MySQL et Flutter. Je m'intéresse également
                  à l'architecture des applications, à l'intelligence
                  artificielle, à la cybersécurité et au design numérique.
                </p>
              </div>
            </section>

            {/* Domaines d'expertise */}

            <section>
              <SectionTitle
                icon={<Workflow size={20} />}
                description="Mes principaux axes de travail"
              >
                Domaines d'expertise
              </SectionTitle>

              <div className="grid gap-3 sm:grid-cols-2">
                {expertises.map((expertise) => {
                  const Icone = expertise.icone;

                  return (
                    <CarteExpertise
                      key={expertise.numero}
                      numero={expertise.numero}
                      titre={expertise.titre}
                      description={expertise.description}
                      icone={<Icone size={21} />}
                    />
                  );
                })}
              </div>
            </section>

            {/* Projets */}

            <section>
              <SectionTitle
                icon={<BriefcaseBusiness size={20} />}
                description="Réalisations personnelles"
              >
                Projets informatiques
              </SectionTitle>

              <div className="space-y-4">

                {/* ALIMBA */}

                <article className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                        <Code2 size={21} />
                      </span>

                      <h3 className="text-lg font-bold">ALIMBA</h3>
                    </div>

                    <span className="rounded-full bg-[var(--accent)]/10 px-3 py-1.5 text-xs font-semibold text-[var(--accent)]">
                      En développement
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-[var(--text-secondaire)]">
                    Conception et développement frontend d'une plateforme
                    SaaS de gestion commerciale alimentaire destinée au
                    marché sénégalais. Le projet comprend plusieurs espaces
                    et interfaces adaptés aux différents profils
                    d'utilisateurs, avec une attention particulière portée
                    à l'expérience utilisateur et à l'organisation de
                    l'application.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {[
                      "React",
                      "TypeScript",
                      "Tailwind CSS",
                      "Vite",
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--text-secondaire)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>

                {/* Portfolio */}

                <article className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                      <Laptop size={21} />
                    </span>

                    <h3 className="text-lg font-bold">
                      Portfolio professionnel
                    </h3>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-[var(--text-secondaire)]">
                    Conception et développement d'un site web personnel
                    destiné à présenter mon profil, mes compétences,
                    mes domaines d'expertise, mes projets et mon parcours
                    professionnel.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {[
                      "React",
                      "TypeScript",
                      "Tailwind CSS",
                      "Vite",
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--text-secondaire)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            </section>

            {/* Formation */}

            <section>
              <SectionTitle
                icon={<GraduationCap size={20} />}
                description="Parcours académique et formation professionnelle"
              >
                Formation
              </SectionTitle>

              <div className="space-y-4">
                <CarteFormation
                  titre="Développement Web et Mobile"
                  etablissement="Orange Digital Center – Sonatel Academy"
                  description="Concours réussi pour intégrer le parcours de formation en développement Web et Mobile. Le niveau du parcours est annoncé comme équivalent à une Licence 3."
                />

                <CarteFormation
                  titre="Licence 2 en informatique"
                  etablissement="Parcours universitaire"
                  description="Formation en informatique avec une orientation vers le développement Web et Mobile."
                />

                <CarteFormation
                  titre="Baccalauréat série S2"
                  etablissement="Diplôme obtenu"
                  annee="2023"
                  description="Obtention du baccalauréat scientifique, série S2."
                />
              </div>
            </section>
          </div>

          {/* COLONNE LATÉRALE */}

          <aside className="space-y-8">

            {/* Compétences */}

            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <SectionTitle
                icon={<Code2 size={20} />}
                description="Langages, frameworks et technologies"
              >
                Compétences techniques
              </SectionTitle>

              <div className="space-y-5">
                {competences.map((groupe) => {
                  const Icone = groupe.icone;

                  return (
                    <div key={groupe.categorie}>
                      <div className="mb-3 flex items-center gap-2">
                        <Icone
                          size={15}
                          className="text-[var(--accent)]"
                        />

                        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                          {groupe.categorie}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {groupe.elements.map((competence) => (
                          <span
                            key={competence}
                            className="rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium transition hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
                          >
                            {competence}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Outils */}

            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <SectionTitle
                icon={<Laptop size={20} />}
                description="Environnement de développement"
              >
                Outils de travail
              </SectionTitle>

              <div className="grid grid-cols-2 gap-2">
                {outils.map((outil) => (
                  <div
                    key={outil}
                    className="flex items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-3 text-xs font-medium"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />

                    {outil}
                  </div>
                ))}
              </div>
            </section>

            {/* Langues */}

            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <SectionTitle icon={<Languages size={20} />}>
                Langues
              </SectionTitle>

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium">Français</span>

                  <span className="text-xs text-[var(--accent)]">
                    Courant
                  </span>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-[var(--border)]">
                  <div className="h-full w-4/5 rounded-full bg-[var(--accent)]" />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium">Wolof</span>

                  <span className="text-xs text-[var(--accent)]">
                    Langue maternelle
                  </span>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-[var(--border)]">
                  <div className="h-full w-full rounded-full bg-[var(--accent)]" />
                </div>
              </div>
            </section>

            {/* Centres d'intérêt */}

            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <SectionTitle icon={<Heart size={20} />}>
                Centres d'intérêt
              </SectionTitle>

              <div className="flex flex-wrap gap-2">
                {centresInteret.map((interet) => (
                  <span
                    key={interet}
                    className="rounded-lg bg-[var(--accent)]/8 px-3 py-2 text-xs text-[var(--text-secondaire)]"
                  >
                    {interet}
                  </span>
                ))}
              </div>
            </section>

            {/* PDF */}

            <section className="overflow-hidden rounded-2xl bg-[var(--accent)] p-6 text-white shadow-lg shadow-[var(--accent)]/15">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                <FileText size={25} />
              </div>

              <h3 className="text-lg font-bold">Mon CV en PDF</h3>

              <p className="mt-2 text-sm leading-6 text-white/80">
                Retrouvez également mon curriculum vitæ au format PDF.
              </p>

              <a
                href={cheminCV}
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex items-center justify-between rounded-xl border border-white/30 px-4 py-3 text-sm font-medium transition hover:bg-white/10"
              >
                Consulter le document
                <ArrowUpRight size={17} />
              </a>

              <a
                href={cheminCV}
                download
                className="mt-3 flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-bold text-[var(--accent)] transition hover:bg-white/90"
              >
                Télécharger mon CV
                <ArrowDown size={17} />
              </a>
            </section>
          </aside>
        </div>

        {/* PIED DE PAGE */}

        <footer className="mt-12 border-t border-[var(--border)] py-8 text-center">
          <p className="text-sm font-medium">
            Papa Mamadou Diouf
          </p>

          <p className="mt-2 text-xs text-[var(--text-muted)]">
            Développeur Full Stack | Web & Mobile
          </p>

          <p className="mt-4 text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} · Tous droits réservés.
          </p>
        </footer>
      </div>
    </main>
  );
}
