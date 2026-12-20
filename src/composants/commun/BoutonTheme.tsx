import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

interface BoutonThemeProps {
  texteClair?: string;
  texteSombre?: string;
}

type Theme = "clair" | "sombre";

const CLE_THEME = "portfolio-theme";

// Lit le thème enregistré ou la préférence du système.
function lireThemeInitial(): Theme {
  if (typeof window === "undefined") {
    return "sombre";
  }

  try {
    const themeEnregistre = localStorage.getItem(CLE_THEME);

    if (themeEnregistre === "clair" || themeEnregistre === "sombre") {
      return themeEnregistre;
    }
  } catch {
    // Le stockage local peut être indisponible.
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "sombre"
    : "clair";
}

// État partagé entre toutes les instances du bouton.
let themeActuel: Theme = lireThemeInitial();

const abonnes = new Set<() => void>();

// Informe tous les boutons lorsqu'un thème change.
function notifierAbonnes() {
  abonnes.forEach((abonne) => abonne());
}

// Permet aux composants de s'abonner aux changements.
function sAbonner(abonne: () => void) {
  abonnes.add(abonne);

  return () => {
    abonnes.delete(abonne);
  };
}

// Récupère le thème actuel.
function obtenirTheme(): Theme {
  return themeActuel;
}

// Valeur utilisée côté serveur.
function obtenirThemeServeur(): Theme {
  return "sombre";
}

// Applique le thème à toute l'application.
function appliquerTheme(theme: Theme) {
  themeActuel = theme;

  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", theme);
  }

  try {
    localStorage.setItem(CLE_THEME, theme);
  } catch {
    // Le thème reste fonctionnel sans stockage local.
  }

  notifierAbonnes();
}

// Synchronise le thème lorsqu'il change dans un autre onglet.
function gererChangementStockage(event: StorageEvent) {
  if (event.key !== CLE_THEME && event.key !== null) {
    return;
  }

  const themeEnregistre = event.key === null
    ? null
    : event.newValue;

  const nouveauTheme: Theme =
    themeEnregistre === "clair" || themeEnregistre === "sombre"
      ? themeEnregistre
      : "sombre";

  themeActuel = nouveauTheme;

  document.documentElement.setAttribute(
    "data-theme",
    nouveauTheme,
  );

  notifierAbonnes();
}

export function BoutonTheme({
  texteClair = "Passer en thème clair",
  texteSombre = "Passer en thème sombre",
}: BoutonThemeProps = {}) {
  const theme = useSyncExternalStore(
    sAbonner,
    obtenirTheme,
    obtenirThemeServeur,
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", themeActuel);

    window.addEventListener("storage", gererChangementStockage);

    return () => {
      window.removeEventListener("storage", gererChangementStockage);
    };
  }, []);

  const estSombre = theme === "sombre";
  const texteAccessible = estSombre ? texteClair : texteSombre;

  const changerTheme = () => {
    appliquerTheme(estSombre ? "clair" : "sombre");
  };

  return (
    <button
      type="button"
      onClick={changerTheme}
      aria-label={texteAccessible}
      aria-pressed={estSombre}
      title={texteAccessible}
      className="
        inline-flex h-10 w-10 items-center justify-center
        rounded-full border border-[var(--border)]
        bg-[var(--surface)]
        text-[var(--text-secondaire)]
        transition-all duration-200
        hover:border-[var(--accent)]
        hover:text-[var(--accent)]
        focus-visible:outline-2
        focus-visible:outline-[var(--accent)]
        focus-visible:outline-offset-4
      "
    >
      {estSombre ? (
        <Sun size={17} aria-hidden="true" />
      ) : (
        <Moon size={17} aria-hidden="true" />
      )}
    </button>
  );
}