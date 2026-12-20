import {
  ArrowUp,
  ArrowUpRight,
  Code2,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";

interface PiedDePageProps {
  copyright?: string;
  liens?: Array<{ label: string; href: string }>;
}

const navigation = [
  { label: "Présentation", href: "#presentation" },
  { label: "Expertise", href: "#expertise" },
  { label: "Technologies", href: "#technologies" },
  { label: "Projets", href: "#projets" },
  { label: "CV", href: "#cv" },
  { label: "Contact", href: "#contact" },
];

export function PiedDePage({
  copyright = `© ${new Date().getFullYear()} Papa Mamadou Diouf. Tous droits réservés.`,
  liens = [],
}: PiedDePageProps = {}) {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg-secondaire)] text-[var(--text)]">

      {/* Décoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full opacity-[0.07] blur-3xl"
        style={{ background: "var(--accent)" }}
      />

      <div className="relative mx-auto max-w-[1500px] px-6 py-14 sm:px-10 lg:px-16">

        {/* Partie principale */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr]">

          {/* Identité */}
          <div>
            <a
              href="#accueil"
              aria-label="Retour à l'accueil"
              className="group inline-flex items-center gap-3"
            >
              <span
                className="flex h-12 w-12 items-center justify-center rounded-xl text-sm font-black tracking-wider text-white shadow-lg transition-transform duration-300 group-hover:-translate-y-1"
                style={{ background: "var(--accent)" }}
              >
                PMD
              </span>

              <span>
                <span className="block text-base font-bold tracking-wide">
                  Papa Mamadou Diouf
                </span>
                <span className="mt-1 block text-xs text-[var(--text-muted)]">
                  Développeur Full Stack
                </span>
              </span>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[var(--text-secondaire)]">
              Je conçois des applications web et mobiles modernes,
              avec une attention particulière portée à la qualité,
              à l'expérience utilisateur et aux besoins concrets.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 text-xs text-[var(--accent)]">
              <Sparkles size={15} />
              <span>Transformer les idées en solutions numériques.</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-[var(--text)]">
              Navigation
            </h3>

            <nav aria-label="Navigation du pied de page">
              <ul className="grid grid-cols-2 gap-x-5 gap-y-4">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="group inline-flex items-center gap-2 text-sm text-[var(--text-secondaire)] transition-colors hover:text-[var(--accent)]"
                    >
                      <span className="h-1 w-1 rounded-full bg-[var(--accent)] opacity-50 transition-opacity group-hover:opacity-100" />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-[var(--text)]">
              Restons en contact
            </h3>

            <p className="mb-5 text-sm leading-6 text-[var(--text-secondaire)]">
              Un projet, une collaboration ou une opportunité ?
              N'hésitez pas à me contacter.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:papamamadoudiouf23@gmail.com"
                className="group flex items-center gap-3 text-sm text-[var(--text-secondaire)] transition-colors hover:text-[var(--accent)]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)] transition-colors group-hover:border-[var(--accent)]">
                  <Mail size={16} />
                </span>
                <span className="break-all">papamamadoudiouf23@gmail.com</span>
                <ArrowUpRight size={14} className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>

              <a
                href="tel:+221779745350"
                className="group flex items-center gap-3 text-sm text-[var(--text-secondaire)] transition-colors hover:text-[var(--accent)]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)] transition-colors group-hover:border-[var(--accent)]">
                  <Phone size={16} />
                </span>
                <span>+221 77 974 53 50</span>
                <ArrowUpRight size={14} className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            </div>

            {/* Liens externes facultatifs */}
            {liens.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-4">
                {liens.map((lien) => (
                  <a
                    key={lien.href}
                    href={lien.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                  >
                    {lien.label}
                    <ArrowUpRight size={12} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Séparation */}
        <div className="my-10 h-px bg-[var(--border)]" />

        {/* Barre inférieure */}
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">

          <p className="text-center text-xs text-[var(--text-muted)]">
            {copyright}
          </p>

          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <Code2 size={14} className="text-[var(--accent)]" />
            <span>Conçu avec soin et passion.</span>
          </div>

          <a
            href="#accueil"
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold text-[var(--text-secondaire)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Retour en haut
            <ArrowUp
              size={14}
              className="transition-transform group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default PiedDePage;
