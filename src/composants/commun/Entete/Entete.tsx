import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Menu,
  Sparkles,
  X,
  FileText,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import { BoutonTheme } from "../BoutonTheme";
import "./Entete.css";

const liensNavigation = [
  { label: "Accueil", href: "#accueil" },
  { label: "Expertise", href: "#expertise" },
  { label: "Projets", href: "#projets" },
  { label: "Contact", href: "#contact" },
];

export function Entete() {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [defilement, setDefilement] = useState(false);
  const [sectionActive, setSectionActive] = useState("accueil");

  const boutonMenuRef = useRef<HTMLButtonElement>(null);
  const premierLienMobileRef = useRef<HTMLAnchorElement>(null);
  const menuEtaitOuvertRef = useRef(false);

  const emplacement = useLocation();
  const estSurCV = emplacement.pathname === "/cv";

  const fermerMenu = () => {
    setMenuOuvert(false);
  };

  const obtenirHref = (href: string) =>
    estSurCV ? `/${href}` : href;

  // Détecte le défilement de la page.
  useEffect(() => {
    const gererDefilement = () => {
      setDefilement(window.scrollY > 20);
    };

    gererDefilement();

    window.addEventListener("scroll", gererDefilement, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", gererDefilement);
    };
  }, []);

  // Gère le focus lors de l'ouverture et de la fermeture du menu.
  useEffect(() => {
    if (menuOuvert) {
      menuEtaitOuvertRef.current = true;
      premierLienMobileRef.current?.focus();
      return;
    }

    if (menuEtaitOuvertRef.current) {
      boutonMenuRef.current?.focus();
      menuEtaitOuvertRef.current = false;
    }
  }, [menuOuvert]);

  // Détecte la section actuellement visible.
  useEffect(() => {
    if (estSurCV) return;

    const sections = liensNavigation
      .map((lien) => document.querySelector(lien.href))
      .filter((section): section is Element => section !== null);

    if (sections.length === 0) return;

    const observateur = new IntersectionObserver(
      (entrees) => {
        const sectionsVisibles = entrees
          .filter((entree) => entree.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio,
          );

        if (sectionsVisibles.length > 0) {
          setSectionActive(sectionsVisibles[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    sections.forEach((section) => {
      observateur.observe(section);
    });

    return () => {
      observateur.disconnect();
    };
  }, [estSurCV, emplacement.pathname]);

  // Bloque le défilement lorsque le menu mobile est ouvert.
  useEffect(() => {
    const overflowPrecedent = document.body.style.overflow;

    if (menuOuvert) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = overflowPrecedent;
    };
  }, [menuOuvert]);

  // Ferme le menu avec la touche Échap.
  useEffect(() => {
    if (!menuOuvert) return;

    const gererClavier = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        fermerMenu();
      }
    };

    window.addEventListener("keydown", gererClavier);

    return () => {
      window.removeEventListener("keydown", gererClavier);
    };
  }, [menuOuvert]);

  return (
    <>
      <header
        className={`entete ${defilement ? "entete-defilement" : ""}`}
      >
        <div className="entete-contenu">
          <Link
            to="/"
            className="entete-identite"
            aria-label="Retour à l'accueil"
            onClick={fermerMenu}
          >
            <span className="entete-logo">PD</span>

            <span className="entete-identite-texte">
              <strong>PAPA MAMADOU DIOUF</strong>
              <small>FULL STACK DEVELOPER</small>
            </span>
          </Link>

          <nav
            className="entete-navigation"
            aria-label="Navigation principale"
          >
            {liensNavigation.map((lien) => {
              const actif =
                !estSurCV &&
                sectionActive === lien.href.slice(1);

              return (
                <a
                  key={lien.href}
                  href={obtenirHref(lien.href)}
                  onClick={fermerMenu}
                  className={
                    actif ? "entete-lien actif" : "entete-lien"
                  }
                  aria-current={actif ? "location" : undefined}
                >
                  {lien.label}
                </a>
              );
            })}

            <Link
              to="/cv"
              onClick={fermerMenu}
              className={`entete-lien ${estSurCV ? "actif" : ""}`}
              aria-current={estSurCV ? "page" : undefined}
            >
              CV
            </Link>
          </nav>

          <div className="entete-actions">
            <BoutonTheme />

            <a
              href="/#contact"
              className="entete-contact"
              onClick={fermerMenu}
            >
              <span>Discutons</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <button
            ref={boutonMenuRef}
            type="button"
            className="entete-menu-bouton"
            onClick={() => setMenuOuvert((ouvert) => !ouvert)}
            aria-label={
              menuOuvert ? "Fermer le menu" : "Ouvrir le menu"
            }
            aria-expanded={menuOuvert}
            aria-controls="entete-menu-mobile"
          >
            {menuOuvert ? (
              <X size={21} aria-hidden="true" />
            ) : (
              <Menu size={21} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <div
        className={`entete-fond-mobile ${
          menuOuvert ? "visible" : ""
        }`}
        onClick={fermerMenu}
        aria-hidden="true"
      />

      <nav
        id="entete-menu-mobile"
        className={`entete-menu-mobile ${
          menuOuvert ? "ouvert" : ""
        }`}
        aria-label="Navigation mobile"
        aria-hidden={!menuOuvert}
        inert={!menuOuvert}
      >
        <div className="entete-mobile-entete">
          <span className="entete-mobile-titre">
            <Sparkles size={16} aria-hidden="true" />
            Navigation
          </span>

          <span className="entete-mobile-indication">
            EXPLORER
          </span>

          <BoutonTheme />
        </div>

        {liensNavigation.map((lien, index) => {
          const actif =
            !estSurCV &&
            sectionActive === lien.href.slice(1);

          return (
            <a
              key={lien.href}
              ref={index === 0 ? premierLienMobileRef : null}
              href={obtenirHref(lien.href)}
              className={`entete-mobile-lien ${
                actif ? "actif" : ""
              }`}
              onClick={fermerMenu}
              aria-current={actif ? "location" : undefined}
            >
              <span className="entete-mobile-numero">
                0{index + 1}
              </span>

              <span>{lien.label}</span>

              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          );
        })}

        <Link
          to="/cv"
          className={`entete-mobile-lien ${
            estSurCV ? "actif" : ""
          }`}
          onClick={fermerMenu}
          aria-current={estSurCV ? "page" : undefined}
        >
          <span className="entete-mobile-numero">
            <FileText size={16} aria-hidden="true" />
          </span>

          <span>Mon CV</span>

          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>

        <a
          href="/#contact"
          className="entete-mobile-contact"
          onClick={fermerMenu}
        >
          Parlons de votre projet

          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </nav>
    </>
  );
}
