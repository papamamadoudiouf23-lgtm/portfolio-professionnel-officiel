/**
 * Menu mobile pour le portfolio.
 * Bascule entre l'affichage caché/visible et les liens de navigation.
 * Gère l'état ouvert/fermé, la fermeture au clic sur un lien
 * et l'accessibilité ARIA.
 * Menu caché par défaut, s'affiche uniquement lorsqu'il est ouvert.
 */
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";

interface MenuMobileProps {
  /** Etat contrôlé : vrai si le menu est ouvert */
 ouvert?: boolean;
  /** Callback appelé quand l'état change */
  onOuvertChange?: (ouvert: boolean) => void;
  /** Tableau d'éléments de menu : { label, href } */
  items: Array<{ label: string; href: string }>;
}

/**
 * Menu mobile résponsive qui s'affiche sur petits écrans.
 * - Caché par défaut (hidden) sur tous les écrans
 * - S'affiche uniquement lorsqu'il est ouvert
 * - Se ferme après sélection d'un lien
 * - Gère les attributs ARIA
 * - Gestion du focus au clavier
 */
export function MenuMobile({
  ouvert,
  onOuvertChange,
  items,
}: MenuMobileProps) {
  // Source unique de vérité : si prop ouvert fournie, l'utiliser,
  // sinon gérer un état interne par défaut à false.
  const [isOpen, setIsOpen] = useState<boolean>(
    ouvert ?? false
  );

  // Synchroniser le callback externe quand l'état change
  useEffect(() => {
    if (onOuvertChange) {
      onOuvertChange(isOpen);
    }
  }, [isOpen, onOuvertChange]);

  const fermerMenu = () => {
    setIsOpen(false);
    if (onOuvertChange) onOuvertChange(false);
  };

  // Gestion du focus quand le menu s'ouvre
  useEffect(() => {
    if (isOpen) {
      // Attendre un temps microtick pour que le DOM soit mis à jour
      const toggleFocus = () => {
        const firstLink = document.querySelector(
          'nav[aria-label="Menu de navigation"] a'
        ) as HTMLAnchorElement;
        if (firstLink) {
          firstLink.focus();
        }
      };
      setTimeout(toggleFocus, 100);
    }
  }, [isOpen]);

  // Fermer le menu quand un lien est sélectionné
  useEffect(() => {
    if (!isOpen) return;
    // On ferme le menu après un court délai pour permettre le changement de route
    setTimeout(() => {
      if (isOpen) setIsOpen(false);
    }, 300);
  }, [isOpen]);

  return (
    <nav
      aria-label="Menu de navigation"
      className="fixed inset-0 z-50 hidden sm:block pt-6 transition-transform duration-300"
      style={{
        // Fond semi-transparent quand menu ouvert
        ...(isOpen
          ? {
              backdropFilter: "blur(4px)",
              background: "rgba(16, 23, 20, 0.9)",
            }
          : {}),
      }}
    >
      <div className="max-w-md w-full mx-auto px-4 py-8 space-y-6">
        {items.map((item, index) => (
          <Link
            key={index}
            to={item.href}
            className="block rounded-md px-4 py-3 text-lg font-medium transition-colors duration-200 hover:bg-[var(--accent)] hover:text-[var(--bg-inverse)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            style={{
              background: "var(--bg-secondaire)",
              color: "var(--text-inverse)",
              border: "1px solid var(--border)",
            }}
            aria-expanded={isOpen}
            aria-controls="menu-mobile"
          >
            {item.label}
          </Link>
        ))}
      </div>
      {/* Bouton de fermeture (X) */}
      {isOpen && (
        <button
          onClick={fermerMenu}
          className="absolute top-4 right-4 p-2 rounded-full transition-colors"
          aria-label="Fermer le menu"
          aria-expanded={isOpen}
          aria-controls="menu-mobile"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </nav>
  );
}