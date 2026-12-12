import { useEffect, useState } from "react";
import { NAV_LINKS, SITE_META } from "../data/portfolioData";
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function SiteNav({
  currentPath = "/",
  onNavigate,
  onScrollTo,
  onMenuToggle,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    onMenuToggle?.(menuOpen);
  }, [menuOpen, onMenuToggle]);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function handleNavClick(e, href) {
    e.preventDefault();
    setMenuOpen(false);
    if (href.startsWith("/")) {
      onNavigate?.(href);
      return;
    }
    onScrollTo?.(href);
  }

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Primary">
        <a
          href="/"
          className="nav-logo"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            if (currentPath !== "/") {
              onNavigate?.("/");
            } else {
              onScrollTo?.("#top");
            }
          }}
        >
          <img
            src={SITE_META.logoImage}
            alt={`${SITE_META.brandName} logo`}
            className="nav-logo-mark"
          />
        </a>

        <ul className="nav-links">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href.startsWith("/") && currentPath === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`nav-link${isActive ? " is-active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className={`nav-burger${menuOpen ? " is-open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="burger-bar" />
          <span className="burger-bar" />
          <span className="burger-bar" />
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`mobile-menu${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <ul className="mobile-menu-list">
          {NAV_LINKS.map((item, i) => {
            const isActive =
              item.href.startsWith("/") && currentPath === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`mobile-menu-link${isActive ? " is-active" : ""}`}
                  style={{
                    transitionDelay: menuOpen
                      ? reducedMotion
                        ? "0ms"
                        : `${120 + i * 65}ms`
                      : "0ms",
                  }}
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
