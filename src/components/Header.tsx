"use client";

import { NAV_LINKS } from "@/data/portfolio";
import { SocialLinks } from "./SocialLinks";

interface HeaderProps {
  scrolled: boolean;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}

export function Header({
  scrolled,
  menuOpen,
  onToggleMenu,
  onNavClick,
}: HeaderProps) {
  const desktopLinks = NAV_LINKS.filter((l) => !l.overlayOnly);

  return (
    <>
      <header className={`header${scrolled ? " scrolled" : ""}`} id="header">
        <div className="header-left">
          <a href="#" className="logo">
            JERE<span className="logo-dot">.</span>
          </a>
        </div>
        <div className="header-center">
          <nav className="nav-desktop">
            {desktopLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-item"
                onClick={(e) => onNavClick(e, item.href)}
              >
                <span className="nav-roll">
                  <span className="nav-roll-top">{item.label}</span>
                  <span className="nav-roll-bottom">{item.label}</span>
                </span>
              </a>
            ))}
          </nav>
        </div>
        <div className="header-right">
          <span className="availability-dot" />
          <span className="availability-text">Available</span>
          <button
            className={`menu-btn${menuOpen ? " active" : ""}`}
            id="menuBtn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={onToggleMenu}
          >
            <span className="menu-btn-label">Menu</span>
            <div className="menu-icon">
              <span />
              <span />
            </div>
          </button>
        </div>
      </header>

      <div
        className={`nav-overlay${menuOpen ? " open" : ""}`}
        id="navOverlay"
      >
        <div className="nav-overlay-bg" />
        <div className="nav-overlay-content">
          <div className="nav-overlay-links">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="overlay-link"
                data-num={item.num}
                onClick={(e) => onNavClick(e, item.href)}
              >
                <span className="overlay-link-num">{item.num}</span>
                <span className="overlay-roll">
                  <span className="overlay-roll-top">{item.label}</span>
                  <span className="overlay-roll-bottom">{item.label}</span>
                </span>
              </a>
            ))}
          </div>
          <div className="nav-overlay-footer">
            <div className="overlay-socials">
              <SocialLinks variant="overlay" />
            </div>
            <div className="overlay-email">
              <a href="mailto:hello@jeremiya.dev">hello@jeremiya.dev</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
