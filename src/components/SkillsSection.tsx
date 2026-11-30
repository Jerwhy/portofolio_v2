"use client";

import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section className="section" id="skills">
      <div className="scroll-bg-text" data-dir="-1">
        <div className="scroll-bg-track">
          <span>
            TECH STACK • <span className="accent-word">EXPERTISE</span> •
            CAPABILITIES • FRONTEND • BACKEND • ARCHITECTURE •{" "}
          </span>
          <span>
            TECH STACK • <span className="accent-word">EXPERTISE</span> •
            CAPABILITIES • FRONTEND • BACKEND • ARCHITECTURE •{" "}
          </span>
        </div>
      </div>

      <div className="container">
        <div className="section-header-row">
          <div className="section-label">
            <span className="section-num">04</span>
            <span>Expertise</span>
          </div>
          <div className="section-title-big">
            <span className="cl-line">
              <span>
                Skills<span className="accent">.</span>
              </span>
            </span>
          </div>
        </div>

        <div className="skills-layout">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className="skill-block">
              <div className="skill-block-head">
                <span className="skill-block-icon">◎</span>
                <h3>{group.title}</h3>
              </div>
              <ul className="skill-list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
