import type { ButtonHTMLAttributes, ReactNode } from "react";

type VarianteBouton = "primaire" | "secondaire" | "contour" | "danger";

type TailleBouton = "petite" | "moyenne" | "grande";

interface BoutonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: VarianteBouton;
  taille?: TailleBouton;
  icone?: ReactNode;
  iconeDroite?: ReactNode;
  pleineLargeur?: boolean;
  chargement?: boolean;
  enfants: ReactNode;
}

const variantes: Record<VarianteBouton, string> = {
  primaire: `
    border border-[var(--accent)]
    bg-[var(--accent)]
    text-white
    hover:bg-[var(--accent-hover)]
    hover:border-[var(--accent-hover)]
  `,

  secondaire: `
    border border-[var(--border)]
    bg-[var(--surface)]
    text-[var(--text)]
    hover:border-[var(--accent)]
    hover:text-[var(--accent)]
  `,

  contour: `
    border border-[var(--accent)]
    bg-transparent
    text-[var(--accent)]
    hover:bg-[var(--accent-soft)]
  `,

  danger: `
    border border-red-600
    bg-red-600
    text-white
    hover:bg-red-700
    hover:border-red-700
  `,
};

const tailles: Record<TailleBouton, string> = {
  petite: "min-h-9 px-3 text-xs gap-2",
  moyenne: "min-h-11 px-5 text-sm gap-2.5",
  grande: "min-h-13 px-7 text-base gap-3",
};

export function Bouton({
  variante = "primaire",
  taille = "moyenne",
  icone,
  iconeDroite,
  pleineLargeur = false,
  chargement = false,
  enfants,
  disabled = false,
  className = "",
  type = "button",
  ...props
}: BoutonProps) {
  const estDesactive = disabled || chargement;

  return (
    <button
      type={type}
      disabled={estDesactive}
      aria-busy={chargement}
      className={`
        inline-flex items-center justify-center
        rounded-full font-semibold
        transition-all duration-200
        active:scale-[0.98]
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[var(--accent)]
        disabled:cursor-not-allowed
        disabled:opacity-50
        disabled:pointer-events-none
        ${variantes[variante]}
        ${tailles[taille]}
        ${pleineLargeur ? "w-full" : ""}
        ${className}
      `}
      {...props}
    >
      {chargement ? (
        <>
          <span
            className="
              h-4 w-4 animate-spin rounded-full
              border-2 border-current
              border-r-transparent
            "
            aria-hidden="true"
          />
          <span>Chargement...</span>
        </>
      ) : (
        <>
          {icone && (
            <span className="inline-flex shrink-0" aria-hidden="true">
              {icone}
            </span>
          )}

          <span>{enfants}</span>

          {iconeDroite && (
            <span className="inline-flex shrink-0" aria-hidden="true">
              {iconeDroite}
            </span>
          )}
        </>
      )}
    </button>
  );
}
