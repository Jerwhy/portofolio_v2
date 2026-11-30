"use client";

interface DiagonalDeckProps {
  onExploreClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}

export function DiagonalDeck({ onExploreClick }: DiagonalDeckProps) {
  return (
    <section className="cl-deck-section" id="showcase">
      <div className="cl-deck-sticky">
        <div className="cl-deck-bg-grid" />

        <div className="cl-deck-header">
          <div className="cl-deck-tag">
            <span className="cl-deck-tag-dot" />
            <span>OVERVIEW // CHAPTER 01</span>
          </div>
          <p className="cl-deck-quote">
            Legendary digital architectures, scalable engineering, and fluid
            motion design. Crafting experiences that turn complex code into
            seamless, high-speed interfaces.
          </p>
          <div className="cl-deck-direction-hint">
            <span className="hint-arrow">↘</span>
            <span>SCROLL TO GLIDE CARDS</span>
          </div>
        </div>

        <div className="cl-deck-stage" id="deckStage">
          {/* Card 1: GENERAL INFOS */}
          <div className="cl-card" data-card="0">
            <div className="cl-card-tab">
              <span className="tab-dot" />
              <span>GENERAL INFOS</span>
            </div>
            <div className="cl-card-driver-box">
              <div className="driver-badge-top">
                <span className="driver-num">01</span>
                <span className="driver-code">SPEC // TELEMETRY</span>
              </div>
              <div className="driver-monogram">JRY</div>
              <div className="driver-tagline">FRONTEND &amp; CLOUD ENTHUSIAST</div>
            </div>
            <div className="cl-card-rows">
              <div className="cl-card-row">
                <span className="cl-card-row-label">DATE OF BIRTH / EXP</span>
                <span className="cl-card-row-val">3+ YEARS CODING</span>
              </div>
              <div className="cl-card-row">
                <span className="cl-card-row-label">HOMETOWN</span>
                <span className="cl-card-row-val">INDONESIA 🇮🇩</span>
              </div>
              <div className="cl-card-row">
                <span className="cl-card-row-label">DISCIPLINE</span>
                <span className="cl-card-row-val">WEB DEV &amp; ARCHITECTURE</span>
              </div>
            </div>
          </div>

          {/* Card 2: STATS */}
          <div className="cl-card" data-card="1">
            <div className="cl-card-tab">
              <span className="tab-dot" />
              <span>STATS</span>
            </div>
            <div className="cl-card-rows cl-stats-block">
              <div className="cl-card-row">
                <span className="cl-card-row-label">
                  GRAND PRIX RACED / PROJECTS
                </span>
                <span className="cl-card-row-val cl-stat-num">
                  25<span className="accent-red">+</span>
                </span>
              </div>
              <div className="cl-card-row">
                <span className="cl-card-row-label">
                  PODIUMS / HAPPY CLIENTS
                </span>
                <span className="cl-card-row-val cl-stat-num">
                  15<span className="accent-red">+</span>
                </span>
              </div>
              <div className="cl-card-row">
                <span className="cl-card-row-label">
                  VICTORIES / YEARS ACTIVE
                </span>
                <span className="cl-card-row-val cl-stat-num">
                  03<span className="accent-red">+</span>
                </span>
              </div>
              <div className="cl-card-row">
                <span className="cl-card-row-label">
                  POLE POSITIONS / COMMITS
                </span>
                <span className="cl-card-row-val cl-stat-num">
                  1,420<span className="accent-red">+</span>
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: RACING INFOS */}
          <div className="cl-card" data-card="2">
            <div className="cl-card-tab">
              <span className="tab-dot" />
              <span>RACING INFOS</span>
            </div>
            <div className="cl-card-rows">
              <div className="cl-card-row">
                <span className="cl-card-row-label">
                  RACING TEAM &amp; SPONSORS
                </span>
                <div className="racing-team-logos">
                  <span className="logo-text-ferrari">FERRARI RED</span>
                  <span className="sep-slash">/</span>
                  <span className="logo-text-hp">HP</span>
                </div>
              </div>
              <div className="cl-card-row">
                <span className="cl-card-row-label">HELMETS &amp; TECH GEAR</span>
                <div className="gear-box">
                  <div className="gear-thumb">
                    <div className="gear-thumb-glow" />
                    <span className="gear-spec-label">ABU DHABI 2024 SPEC</span>
                  </div>
                  <div className="gear-controls">
                    <span className="gear-name">Abu Dhabi 2024</span>
                    <div className="gear-arrows">
                      <button
                        type="button"
                        className="gear-arrow-btn"
                        aria-label="Previous gear"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        className="gear-arrow-btn"
                        aria-label="Next gear"
                      >
                        →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="cl-card-row">
                <span className="cl-card-row-label">NUMBER</span>
                <span className="cl-card-row-val car-number">16</span>
              </div>
              <div className="cl-card-row">
                <span className="cl-card-row-label">AVAILABILITY</span>
                <span className="cl-card-row-val val-status">
                  ⚡ OPEN TO COLLABORATE
                </span>
              </div>
            </div>
          </div>

          {/* Card 4: CHAPTERS */}
          <div className="cl-card" data-card="3">
            <div className="cl-card-tab">
              <span className="tab-dot" />
              <span>CHAPTERS</span>
            </div>
            <div className="cl-card-chapters">
              <div className="chapter-item">
                <span className="chapter-num">01</span>
                <div className="chapter-info">
                  <span className="chapter-name">E-COMMERCE ENGINE</span>
                  <span className="chapter-desc">
                    High-concurrency React &amp; Stripe
                  </span>
                </div>
              </div>
              <div className="chapter-item">
                <span className="chapter-num">02</span>
                <div className="chapter-info">
                  <span className="chapter-name">ANALYTICS TELEMETRY</span>
                  <span className="chapter-desc">
                    Next.js &amp; Real-time Streaming
                  </span>
                </div>
              </div>
              <div className="chapter-item">
                <span className="chapter-num">03</span>
                <div className="chapter-info">
                  <span className="chapter-name">AI CREATIVE GENERATOR</span>
                  <span className="chapter-desc">Python ML &amp; API Pipeline</span>
                </div>
              </div>
              <a
                href="#work"
                className="chapter-view-all"
                onClick={(e) => onExploreClick(e, "#work")}
              >
                Explore All Projects →
              </a>
            </div>
          </div>
        </div>

        <div className="cl-deck-progress-track">
          <div className="cl-deck-progress-bar" id="deckProgress" />
        </div>
      </div>
    </section>
  );
}
