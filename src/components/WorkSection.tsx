"use client";

import { PROJECTS } from "@/data/portfolio";

export function WorkSection() {
  return (
    <section className="section section-dark" id="work">
      <div className="scroll-bg-text" data-dir="1">
        <div className="scroll-bg-track">
          <span>
            SELECTED WORKS • <span className="accent-word">PROJECTS</span> •
            PERFORMANCE • HIGH OCTANE • SPEED •{" "}
          </span>
          <span>
            SELECTED WORKS • <span className="accent-word">PROJECTS</span> •
            PERFORMANCE • HIGH OCTANE • SPEED •{" "}
          </span>
        </div>
      </div>

      <div className="container">
        <div className="section-header-row">
          <div className="section-label">
            <span className="section-num">03</span>
            <span>Selected Work</span>
          </div>
          <div className="section-title-big">
            <span className="cl-line">
              <span>
                Projects<span className="accent">.</span>
              </span>
            </span>
          </div>
        </div>

        {PROJECTS.map((project, idx) => (
          <div key={project.num}>
            <article className="project-row">
              <div className="project-num">{project.num}</div>
              <div className="project-info">
                <div className="project-tags-row">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <h3 className="project-name">{project.name}</h3>
                <p className="project-desc">{project.desc}</p>
              </div>
              <div className="project-visual cl-mask">
                <div className={`project-visual-inner ${project.visualClass}`}>
                  <div className="pv-pattern" />
                  <span>{project.visualLabel}</span>
                </div>
              </div>
              <div className="project-links-col">
                {project.liveUrl && project.liveUrl !== "#" ? (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-btn">
                    <span>View Project</span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                ) : (
                  <span className="project-btn" style={{ opacity: 0.35, cursor: "not-allowed", pointerEvents: "none" }}>
                    <span>Coming Soon</span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                )}
                {project.githubUrl && project.githubUrl !== "#" ? (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-btn-ghost">
                    <span>GitHub</span>
                  </a>
                ) : (
                  <span className="project-btn-ghost" style={{ opacity: 0.35, cursor: "not-allowed", pointerEvents: "none" }}>
                    <span>Private</span>
                  </span>
                )}
              </div>
            </article>
            {idx < PROJECTS.length - 1 && (
              <div className="project-divider cl-line-draw" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
