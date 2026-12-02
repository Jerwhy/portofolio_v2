"use client";

interface DiagonalDeckProps {
  onExploreClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}

export function DiagonalDeck({ onExploreClick }: DiagonalDeckProps) {
  return (
    <section className="cl-deck-section" id="showcase">
      <div className="cl-deck-sticky">
        <div className="cl-deck-header">
          <div className="cl-deck-tag">
            <span>OVERVIEW // 01</span>
          </div>
          <p className="cl-deck-quote">
            Building fast, maintainable web interfaces with Next.js, TypeScript,
            and cloud infrastructure.
          </p>
          <div className="cl-deck-direction-hint">
            <span>SCROLL TO GLIDE CARDS</span>
          </div>
        </div>

        <div className="cl-deck-stage" id="deckStage">
          {/* Card 1: GENERAL INFOS */}
          <div className="cl-card" data-card="0">
            <div className="cl-card-tab">
              <span>GENERAL INFOS</span>
            </div>
            <div className="cl-card-driver-box">
              <div className="driver-badge-top">
                <span className="driver-num">01</span>
                <span className="driver-code">PROFILE</span>
              </div>
              <div className="driver-monogram">JRY</div>
              <div className="driver-tagline">FRONTEND &amp; CLOUD ENGINEER</div>
            </div>
            <div className="cl-card-rows">
              <div className="cl-card-row">
                <span className="cl-card-row-label">EXPERIENCE</span>
                <span className="cl-card-row-val">3+ YEARS CODING</span>
              </div>
              <div className="cl-card-row">
                <span className="cl-card-row-label">LOCATION</span>
                <span className="cl-card-row-val">INDONESIA</span>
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
              <span>FOCUS AREAS</span>
            </div>
            <div className="cl-card-rows cl-stats-block">
              <div className="cl-card-row">
                <span className="cl-card-row-label">
                  SHIPPED PROJECTS
                </span>
                <span className="cl-card-row-val cl-stat-num">
                  25<span className="accent-red">+</span>
                </span>
              </div>
              <div className="cl-card-row">
                <span className="cl-card-row-label">
                  CLIENT COLLABORATIONS
                </span>
                <span className="cl-card-row-val cl-stat-num">
                  15<span className="accent-red">+</span>
                </span>
              </div>
              <div className="cl-card-row">
                <span className="cl-card-row-label">
                  YEARS ACTIVE
                </span>
                <span className="cl-card-row-val cl-stat-num">
                  03<span className="accent-red">+</span>
                </span>
              </div>
              <div className="cl-card-row">
                <span className="cl-card-row-label">
                  PRIMARY STACK
                </span>
                <span className="cl-card-row-val">
                  NEXT.JS / TS
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: TECH STACK */}
          <div className="cl-card" data-card="2">
            <div className="cl-card-tab">
              <span>TECH STACK</span>
            </div>
            <div className="cl-card-rows">
              <div className="cl-card-row">
                <span className="cl-card-row-label">
                  CORE STACK
                </span>
                <div className="racing-team-logos">
                  <span className="logo-text-ferrari">NEXT.JS</span>
                  <span className="sep-slash">/</span>
                  <span className="logo-text-hp">TYPESCRIPT</span>
                </div>
              </div>
              <div className="cl-card-row">
                <span className="cl-card-row-label">ENVIRONMENT</span>
                <div className="gear-box">
                  <div className="gear-thumb">
                    <span className="gear-spec-label">CLOUD &amp; DEVOPS</span>
                  </div>
                  <div className="gear-controls">
                    <span className="gear-name">Vercel / Docker / Linux</span>
                  </div>
                </div>
              </div>
              <div className="cl-card-row">
                <span className="cl-card-row-label">TIMEZONE</span>
                <span className="cl-card-row-val car-number">UTC+7</span>
              </div>
              <div className="cl-card-row">
                <span className="cl-card-row-label">AVAILABILITY</span>
                <span className="cl-card-row-val val-status">
                  OPEN TO COLLABORATE
                </span>
              </div>
            </div>
          </div>

          {/* Card 4: SELECTED WORK */}
          <div className="cl-card" data-card="3">
            <div className="cl-card-tab">
              <span>SELECTED WORK</span>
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
