"use client";

import { EXPERIENCES } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section className="section section-dark" id="experience">
      <div className="scroll-bg-text" data-dir="1">
        <div className="scroll-bg-track">
          <span>
            CAREER JOURNEY • <span className="accent-word">MILESTONES</span> •
            EXPERIENCE • TIMELINE • EVOLUTION •{" "}
          </span>
          <span>
            CAREER JOURNEY • <span className="accent-word">MILESTONES</span> •
            EXPERIENCE • TIMELINE • EVOLUTION •{" "}
          </span>
        </div>
      </div>

      <div className="container">
        <div className="section-header-row">
          <div className="section-label">
            <span className="section-num">05</span>
            <span>Career</span>
          </div>
          <div className="section-title-big">
            <span className="cl-line">
              <span>
                Experience<span className="accent">.</span>
              </span>
            </span>
          </div>
        </div>

        <div className="exp-list">
          {EXPERIMENTS_MAP()}
        </div>
      </div>
    </section>
  );

  function EXPERIMENTS_MAP() {
    return EXPERIENCES.map((exp, idx) => (
      <div key={exp.role} className="exp-item">
        <div className="exp-year">
          {exp.period[0]}
          <br />
          {exp.period[1]}
        </div>
        <div className="exp-line-wrap">
          <div className={`exp-dot${exp.current ? " current" : ""}`} />
          {idx < EXPERIENCES.length - 1 && <div className="exp-vline" />}
        </div>
        <div className="exp-body">
          <div className="exp-top-row">
            <h3 className="exp-role">{exp.role}</h3>
            {exp.current && <span className="exp-badge">Current</span>}
          </div>
          <p className="exp-company">{exp.company}</p>
          <p className="exp-desc">{exp.desc}</p>
          <div className="exp-tags">
            {exp.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
    ));
  }
}
