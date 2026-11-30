"use client";

import { useEffect, useState } from "react";
import { TICKER_ITEMS } from "@/data/portfolio";

interface HeroProps {
  onExploreClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}

export function Hero({ onExploreClick }: HeroProps) {
  const [liveTime, setLiveTime] = useState("20:00 WIB");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, "0");
      const m = String(now.getMinutes()).padStart(2, "0");
      setLiveTime(`${h}:${m} WIB`);
    };
    updateTime();
    const id = setInterval(updateTime, 60000);
    return () => clearInterval(id);
  }, []);

  const tickerRepeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <>
      <section className="hero" id="hero">
        <div className="hero-noise" />

        <div className="hero-meta">
          <div className="hero-meta-left">
            <span className="hero-meta-label">Frontend Developer</span>
            <span className="hero-meta-sep">—</span>
            <span className="hero-meta-label">Cloud Enthusiast</span>
          </div>
          <div className="hero-meta-right">
            <span className="hero-meta-label">Based in Indonesia</span>
            <span className="hero-meta-sep">◆</span>
            <span className="hero-meta-label live-time" id="liveTime">
              {liveTime}
            </span>
          </div>
        </div>

        <div className="hero-name-wrap">
          <div className="hero-name-top">
            <span className="hero-eyebrow">Portfolio 2026</span>
          </div>
          <h1 className="hero-name">
            <span className="hero-name-line">JEREMIA</span>
          </h1>
          <div className="hero-name-sub">
            <div className="hero-tagline">
              <span data-reveal-delay="0.3">Crafting</span>
              <span className="accent" data-reveal-delay="0.4">
                immersive
              </span>
              <span data-reveal-delay="0.5">digital experiences</span>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-num" data-count="3">
                0
              </span>
              <span className="hero-stat-suf">+</span>
              <span className="hero-stat-label">Yrs Exp</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-num" data-count="25">
                0
              </span>
              <span className="hero-stat-suf">+</span>
              <span className="hero-stat-label">Projects</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-num" data-count="15">
                0
              </span>
              <span className="hero-stat-suf">+</span>
              <span className="hero-stat-label">Clients</span>
            </div>
          </div>
          <a
            href="#work"
            className="hero-cta-btn"
            onClick={(e) => onExploreClick(e, "#work")}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
            <span>Explore</span>
          </a>
          <div className="hero-scroll-hint">
            <div className="hero-scroll-line" />
            <span>Scroll</span>
          </div>
        </div>

        <div className="hero-deco">
          <div className="hero-deco-ring" />
          <div className="hero-deco-dot" />
        </div>
      </section>

      <div className="ticker">
        <div className="ticker-track">
          <div className="ticker-inner" id="tickerInner">
            {tickerRepeated.map((item, idx) => (
              <span key={idx} style={{ display: "inline-flex", alignItems: "center", gap: "32px" }}>
                <span>{item}</span>
                <span className="ticker-star">★</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
