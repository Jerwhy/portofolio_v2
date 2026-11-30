"use client";

import { NAV_LINKS } from "@/data/portfolio";

interface FooterProps {
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}

export function Footer({ onNavClick }: FooterProps) {
  const footerLinks = NAV_LINKS.filter((l) => !l.overlayOnly);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <a href="#" className="footer-logo">
            JRY<span className="accent">.</span>
          </a>
          <div className="footer-nav">
            {footerLinks.map((item) => (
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
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Jeremiya. All rights reserved.</span>
          <span className="footer-made">
            Designed &amp; Built with <span className="accent">passion</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
