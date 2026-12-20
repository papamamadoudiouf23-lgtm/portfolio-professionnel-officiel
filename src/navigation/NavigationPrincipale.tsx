/**
 * Navigation principale du portfolio.
 * Contient les liens vers les différentes sections.
 * Utilise les variables CSS du thème actuel.
 * Un seul élément nav, états hover et focus accessibles.
 */
import { Link } from "react-router-dom";

interface NavigationPrincipaleProps {
  /** Tableau d'éléments de navigation : { label, href } */
  items: Array<{ label: string; href: string }>;
}

/**
 * Navigation principale horizontale.
 * Affiche les liens avec un style épuré, hover et focus visibles.
 * Utilise un seul élément nav.
 */
export function NavigationPrincipale({
  items,
}: NavigationPrincipaleProps) {
  return (
    <nav className="flex gap-2 justify-center py-2" aria-label="Navigation principale">
      {items.map((item, index) => (
        <Link
          key={index}
          to={item.href}
          className="relative inline-flex items-center rounded-md bg-[var(--bg)] px-3 py-1.5 text-sm font-medium text-[var(--text)] transition-colors duration-200 hover:text-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          style={{
            color: "var(--text)",
          }}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}