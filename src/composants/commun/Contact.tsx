import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
  GitBranch,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";

import { Bouton } from "./Bouton";

const EMAIL = "papamamadoudiouf23@gmail.com";
const TELEPHONE = "+221 77 974 53 50";
const WHATSAPP = "221779745350";

const RESEAUX = [
  {
    nom: "GitHub",
    description: "Mes projets et mon code source",
    lien: "https://github.com/papamamadoudiouf23-lgtm",
    icone: Code2,
  },
  {
    nom: "LinkedIn",
    description: "Mon profil professionnel",
    lien: "https://www.linkedin.com/in/papa-mamadou-diouf-15801933b/",
    icone: BriefcaseBusiness,
  },
  {
    nom: "GitLab",
    description: "Mes dépôts et projets",
    lien: "https://gitlab.com/p0846714",
    icone: GitBranch,
  },
];

export function Contact() {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [sujet, setSujet] = useState("");
  const [message, setMessage] = useState("");
  const [confirmation, setConfirmation] = useState("");

  function preparerMessage(evenement: FormEvent<HTMLFormElement>) {
    evenement.preventDefault();

    const nomNettoye = nom.trim();
    const emailNettoye = email.trim();
    const sujetNettoye = sujet.trim();
    const messageNettoye = message.trim();

    if (!nomNettoye || !emailNettoye || !sujetNettoye || !messageNettoye) {
      setConfirmation(
        "Veuillez remplir correctement tous les champs du formulaire.",
      );
      return;
    }

    if (messageNettoye.length < 10) {
      setConfirmation(
        "Votre message doit contenir au moins 10 caractères.",
      );
      return;
    }

    const corps = [
      `Nom : ${nomNettoye}`,
      `E-mail : ${emailNettoye}`,
      `Sujet : ${sujetNettoye}`,
      "",
      messageNettoye,
    ].join("\n");

    const lien = `mailto:${EMAIL}?subject=${encodeURIComponent(
      sujetNettoye,
    )}&body=${encodeURIComponent(corps)}`;

    setConfirmation(
      "Votre message est prêt. Confirmez son envoi dans votre application de messagerie.",
    );

    window.location.href = lien;
  }

  const champs = `
    w-full rounded-xl
    border border-[var(--border)]
    bg-[var(--bg-secondaire)]
    px-4 py-3.5
    text-sm text-[var(--text)]
    outline-none transition
    placeholder:text-[var(--text-muted)]
    focus:border-[var(--accent)]
    focus:ring-2 focus:ring-[var(--accent)]/15
  `;

  return (
    <section
      id="contact"
      aria-labelledby="titre-contact"
      className="
        relative overflow-hidden
        border-t border-[var(--border)]
        py-24 sm:py-28 lg:py-32
      "
    >
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -top-40 left-1/3
          h-[450px] w-[450px] rounded-full
          bg-[var(--accent)] opacity-[0.06] blur-[130px]
        "
      />

      <div className="relative mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
        <div className="mb-14 max-w-3xl">
          <span className="text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
            07 / Contact
          </span>

          <h2
            id="titre-contact"
            className="
              mt-6 text-4xl font-semibold
              leading-[1.08] tracking-[-0.06em]
              sm:text-5xl lg:text-6xl
            "
          >
            Construisons quelque chose
            <br />
            <span className="texte-degrade">ensemble.</span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-8 text-[var(--text-secondaire)] sm:text-base">
            Une collaboration, une opportunité professionnelle ou un projet
            à développer ? Je serai heureux d'échanger avec vous.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          {/* Coordonnées et réseaux sociaux */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
              <h3 className="text-lg font-semibold">
                Prenons contact
              </h3>

              <p className="mt-2 text-sm leading-7 text-[var(--text-secondaire)]">
                Retrouvez-moi sur mes différents canaux de communication.
              </p>

              <div className="mt-7 space-y-5">
                <a
                  href={`mailto:${EMAIL}`}
                  aria-label={`M'envoyer un e-mail à ${EMAIL}`}
                  className="group flex items-center gap-4"
                >
                  <span
                    aria-hidden="true"
                    className="
                      flex h-11 w-11 shrink-0 items-center justify-center
                      rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]
                    "
                  >
                    <Mail size={19} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-[var(--text-muted)]">
                      E-mail
                    </span>
                    <span className="mt-1 block break-all text-sm font-medium">
                      {EMAIL}
                    </span>
                  </span>

                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className="text-[var(--text-muted)] transition group-hover:text-[var(--accent)]"
                  />
                </a>

                <a
                  href={`tel:${TELEPHONE.replaceAll(" ", "")}`}
                  aria-label={`M'appeler au ${TELEPHONE}`}
                  className="group flex items-center gap-4"
                >
                  <span
                    aria-hidden="true"
                    className="
                      flex h-11 w-11 shrink-0 items-center justify-center
                      rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]
                    "
                  >
                    <Phone size={19} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-[var(--text-muted)]">
                      Téléphone
                    </span>
                    <span className="mt-1 block text-sm font-medium">
                      {TELEPHONE}
                    </span>
                  </span>

                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className="text-[var(--text-muted)] transition group-hover:text-[var(--accent)]"
                  />
                </a>

                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Me contacter sur WhatsApp (nouvel onglet)"
                  className="group flex items-center gap-4"
                >
                  <span
                    aria-hidden="true"
                    className="
                      flex h-11 w-11 shrink-0 items-center justify-center
                      rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]
                    "
                  >
                    <MessageCircle size={19} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-[var(--text-muted)]">
                      WhatsApp
                    </span>
                    <span className="mt-1 block text-sm font-medium">
                      Discuter directement
                    </span>
                  </span>

                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className="text-[var(--text-muted)] transition group-hover:text-[var(--accent)]"
                  />
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
              <h3 className="text-sm font-semibold">
                Retrouvez-moi en ligne
              </h3>

              <div className="mt-5 flex flex-wrap gap-3">
                {RESEAUX.map((reseau) => {
                  const Icone = reseau.icone;

                  return (
                    <a
                      key={reseau.nom}
                      href={reseau.lien}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${reseau.nom} : ${reseau.description} (nouvel onglet)`}
                      title={reseau.description}
                      className="
                        inline-flex items-center gap-2
                        rounded-xl border border-[var(--border)]
                        px-4 py-3 text-sm font-medium
                        transition
                        hover:border-[var(--accent)]
                        hover:text-[var(--accent)]
                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-[var(--accent)]
                      "
                    >
                      <Icone size={18} aria-hidden="true" />
                      {reseau.nom}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Formulaire de contact */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:p-10">
            <h3 className="text-xl font-semibold">
              Envoyez-moi un message
            </h3>

            <p className="mt-2 text-sm text-[var(--text-secondaire)]">
              Remplissez les champs ci-dessous pour préparer votre message.
            </p>

            <form
              onSubmit={preparerMessage}
              className="mt-8 space-y-5"
            >
              <div>
                <label
                  htmlFor="contact-nom"
                  className="mb-2 block text-sm font-medium"
                >
                  Votre nom
                </label>

                <input
                  id="contact-nom"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  value={nom}
                  onChange={(evenement) => {
                    setNom(evenement.target.value);
                    setConfirmation("");
                  }}
                  placeholder="Votre nom complet"
                  className={champs}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium"
                >
                  Votre adresse e-mail
                </label>

                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={150}
                  value={email}
                  onChange={(evenement) => {
                    setEmail(evenement.target.value);
                    setConfirmation("");
                  }}
                  placeholder="exemple@email.com"
                  className={champs}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-sujet"
                  className="mb-2 block text-sm font-medium"
                >
                  Sujet
                </label>

                <input
                  id="contact-sujet"
                  type="text"
                  required
                  maxLength={150}
                  value={sujet}
                  onChange={(evenement) => {
                    setSujet(evenement.target.value);
                    setConfirmation("");
                  }}
                  placeholder="Objet de votre message"
                  className={champs}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium"
                >
                  Votre message
                </label>

                <textarea
                  id="contact-message"
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={5}
                  value={message}
                  onChange={(evenement) => {
                    setMessage(evenement.target.value);
                    setConfirmation("");
                  }}
                  placeholder="Décrivez votre demande ou votre projet..."
                  className={`${champs} resize-y`}
                />
              </div>

              <Bouton
                type="submit"
                taille="grande"
                pleineLargeur
                className="sm:w-auto"
                iconeDroite={<Send size={17} />}
                enfants="Préparer mon message"
              />

              {confirmation && (
                <p
                  role="status"
                  aria-live="polite"
                  className="text-sm leading-6 text-[var(--text-secondaire)]"
                >
                  {confirmation}
                </p>
              )}

              <p className="text-xs leading-6 text-[var(--text-muted)]">
                Ce formulaire ouvre votre application de messagerie.
                Vous devrez ensuite confirmer l'envoi depuis cette application.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
