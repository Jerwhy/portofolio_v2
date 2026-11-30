"use client";

import Image from "next/image";
import { ABOUT_SPECS } from "@/data/portfolio";

interface AboutSectionProps {
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}

export function AboutSection({ onNavClick }: AboutSectionProps) {
  return (
    <section className="section" id="about">
      <div className="scroll-bg-text" data-dir="-1">
        <div className="scroll-bg-track">
          <span>
            ABOUT ME • <span className="accent-word">FRONTEND</span> DEV • CLOUD
            ENTHUSIAST • JAVASCRIPT • INDONESIA •{" "}
          </span>
          <span>
            ABOUT ME • <span className="accent-word">FRONTEND</span> DEV • CLOUD
            ENTHUSIAST • JAVASCRIPT • INDONESIA •{" "}
          </span>
        </div>
      </div>

      <div className="container">
        <div className="section-label">
          <span className="section-num">02</span>
          <span>About</span>
        </div>

        <div className="about-editorial-grid">
          <div
            className="about-showcase-card"
            id="aboutPortrait"
            tabIndex={0}
            role="button"
            aria-label="Sentuh atau arahkan kursor untuk melihat foto kedua"
          >
            <svg
              width="0"
              height="0"
              style={{ position: "absolute", pointerEvents: "none" }}
              aria-hidden="true"
            >
              <defs>
                <clipPath id="aboutNotchClip" clipPathUnits="objectBoundingBox">
                  <path d="M 0.04,0.005 L 0.96,0.005 Q 0.995,0.005 0.995,0.04 L 0.995,0.83 Q 0.995,0.87 0.955,0.87 L 0.655,0.87 Q 0.61,0.87 0.585,0.91 L 0.55,0.96 Q 0.525,0.995 0.48,0.995 L 0.04,0.995 Q 0.005,0.995 0.005,0.96 L 0.005,0.04 Q 0.005,0.005 0.04,0.005 Z" />
                </clipPath>
                <clipPath id="aboutWaveClip" clipPathUnits="objectBoundingBox">
                  <path d="M 0,0 Q 0.5,0.12 1,0 L 1,1 L 0,1 Z" />
                </clipPath>
              </defs>
            </svg>

            <div className="about-notch-media">
              <Image
                src="/img/about-photo-2.png"
                alt="Frontend & Cloud Workspace"
                fill
                sizes="(max-width: 480px) 88vw, (max-width: 960px) 340px, 410px"
                className="about-photo-secondary"
              />
              <div className="about-wave-curtain">
                <Image
                  src="/img/about-photo-1.png"
                  alt="Frontend & Cloud 3D Core"
                  fill
                  sizes="(max-width: 480px) 88vw, (max-width: 960px) 340px, 410px"
                  className="about-photo-primary"
                />
              </div>
            </div>

            <svg
              className="about-notch-border"
              viewBox="0 0 400 400"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                className="about-notch-path"
                d="M 16,2 L 384,2 Q 398,2 398,16 L 398,332 Q 398,348 382,348 L 262,348 Q 244,348 234,364 L 220,384 Q 210,398 192,398 L 16,398 Q 2,398 2,384 L 2,16 Q 2,2 16,2 Z"
                strokeWidth="2.2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <div className="about-notch-label">
              <span className="notch-label-title">Frontend</span>
              <span className="notch-label-year">2026</span>
            </div>
          </div>

          <div className="about-editorial-main">
            <h2 className="about-headline">
              <span className="cl-line">
                <span>Building digital</span>
              </span>
              <span className="cl-line">
                <span>things that</span>
              </span>
              <span className="cl-line">
                <span className="italic-accent">matter.</span>
              </span>
            </h2>
            <div className="about-body">
              <p className="about-lead">
                Saya adalah seorang <strong>Frontend Developer</strong> dan{" "}
                <strong>Cloud Enthusiast</strong> berbasis di Indonesia yang berdedikasi
                menciptakan produk digital yang cepat, aksesibel, dan berdampak nyata.
              </p>
              <p>
                Dengan keahlian mendalam pada ekosistem <strong>React & Next.js</strong> serta
                infrastruktur cloud modern, saya fokus menghadirkan antarmuka responsif dengan
                performa tinggi dan arsitektur yang terukur.
              </p>
            </div>

            <div className="about-editorial-specs">
              <div className="specs-grid">
                {ABOUT_SPECS.map((spec) => (
                  <div key={spec.label} className="spec-box cl-line-draw">
                    <span className="spec-label">{spec.label}</span>
                    <span
                      className={`spec-val${
                        spec.variant === "accent"
                          ? " accent"
                          : spec.variant === "live"
                            ? " status-live"
                            : ""
                      }`}
                    >
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-actions">
              <a
                href="#contact"
                className="cta-link"
                onClick={(e) => onNavClick(e, "#contact")}
              >
                <span>Start a Project</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="#work"
                className="about-ghost-link"
                onClick={(e) => onNavClick(e, "#work")}
              >
                <span>View Selected Work</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
