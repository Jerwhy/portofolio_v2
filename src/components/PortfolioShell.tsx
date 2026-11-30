"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { Preloader } from "./Preloader";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { DiagonalDeck } from "./DiagonalDeck";
import { AboutSection } from "./AboutSection";
import { WorkSection } from "./WorkSection";
import { SkillsSection } from "./SkillsSection";
import { ExperienceSection } from "./ExperienceSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";

const easeExp = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

function animateCounter(el: HTMLElement) {
  if (el.dataset.done) return;
  el.dataset.done = "1";
  const target = parseInt(el.dataset.count || "0", 10);
  const duration = 1600;
  const start = performance.now();

  function step(now: number) {
    const elapsed = now - start;
    const p = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - p, 4);

    if (p < 0.25 && target > 5) {
      el.textContent = String(Math.floor(Math.random() * target));
    } else {
      el.textContent = String(Math.round(eased * target));
    }

    if (p < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = String(target);
    }
  }
  requestAnimationFrame(step);
}

export function PortfolioShell() {
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const menuOpenRef = useRef(false);

  const handlePreloaderComplete = useCallback(() => {
    setReady(true);
  }, []);

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => {
      const next = !prev;
      menuOpenRef.current = next;
      document.body.style.overflow = next ? "hidden" : "";
      if (lenisRef.current) {
        if (next) lenisRef.current.stop();
        else lenisRef.current.start();
      }
      return next;
    });
  }, []);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const el = e.currentTarget;

      if (el.classList.contains("nav-item")) {
        document
          .querySelectorAll(".nav-item")
          .forEach((item) => item.classList.remove("is-clicked"));
        el.classList.add("is-clicked");
      }
      if (el.classList.contains("overlay-link")) {
        document
          .querySelectorAll(".overlay-link")
          .forEach((item) => item.classList.remove("is-clicked"));
        el.classList.add("is-clicked");
      }

      if (menuOpenRef.current) {
        setTimeout(() => {
          toggleMenu();
        }, 320);
      }

      const offset = -70;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target as HTMLElement, {
          offset,
          duration: 1.35,
          easing: easeExp,
        });
      } else {
        const targetY =
          target.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    },
    [toggleMenu]
  );

  // Header scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Initialize Lenis, observers, parallax, deck, and touch interactions once preloader completes
  useEffect(() => {
    if (!ready) return;

    const cleanups: Array<() => void> = [];

    // 1. Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.25,
      easing: easeExp,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.8,
      infinite: false,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    cleanups.push(() => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    });

    // 2. Scroll Reveal & Masks
    const revealItems = document.querySelectorAll(
      ".section-label, .section-header-row, .about-editorial-grid, .about-editorial-specs, " +
        ".project-row, .skill-block, .exp-item, " +
        ".contact-left, .contact-form, .footer-top, " +
        ".cl-mask, .cl-line, .cl-line-draw"
    );
    revealItems.forEach((el) => el.classList.add("reveal-item"));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add("in", "revealed");
          el.querySelectorAll(".cl-mask, .cl-line, .cl-line-draw").forEach(
            (child) => child.classList.add("revealed")
          );
          el.querySelectorAll<HTMLElement>(".skill-list li").forEach((li, i) => {
            li.style.transitionDelay = i * 0.04 + "s";
          });
          el.querySelectorAll<HTMLElement>(".hero-stat-num").forEach((c) =>
            animateCounter(c)
          );
          io.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    // Initial hero counter trigger
    const counterTimeout = setTimeout(() => {
      document
        .querySelectorAll<HTMLElement>(".hero-stat-num")
        .forEach((c) => animateCounter(c));
    }, 200);
    cleanups.push(() => clearTimeout(counterTimeout));

    // 3. Magnetic Hover (desktop only)
    if (!window.matchMedia("(hover: none)").matches) {
      const magnetics = document.querySelectorAll<HTMLElement>(
        ".hero-cta-btn, .menu-btn, .social-pill, .social-btn"
      );
      magnetics.forEach((btn) => {
        btn.classList.add("has-magnetic");
        const onMove = (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          const x = e.clientX - (rect.left + rect.width / 2);
          const y = e.clientY - (rect.top + rect.height / 2);
          btn.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
        };
        const onLeave = () => {
          btn.style.transform = "";
        };
        btn.addEventListener("mousemove", onMove);
        btn.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          btn.removeEventListener("mousemove", onMove);
          btn.removeEventListener("mouseleave", onLeave);
        });
      });

      // Project row hover parallax
      document.querySelectorAll<HTMLElement>(".project-row").forEach((row) => {
        const visual = row.querySelector<HTMLElement>(".project-visual-inner");
        if (!visual) return;
        const onMove = (e: MouseEvent) => {
          const rect = row.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width;
          const y = (e.clientY - rect.top) / rect.height;
          visual.style.transform = `scale(1.04) translate(${(x - 0.5) * -8}px, ${(y - 0.5) * -8}px)`;
        };
        const onLeave = () => {
          visual.style.transform = "";
        };
        row.addEventListener("mousemove", onMove);
        row.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          row.removeEventListener("mousemove", onMove);
          row.removeEventListener("mouseleave", onLeave);
        });
      });
    }

    // 4. Mobile Touch Feedback
    const touchTargets = document.querySelectorAll<HTMLElement>(
      ".project-btn, .project-btn-ghost, .cta-link, .skill-list li"
    );
    touchTargets.forEach((el) => {
      const onStart = () => el.classList.add("is-touch-active");
      const onEnd = () =>
        setTimeout(() => el.classList.remove("is-touch-active"), 350);
      const onCancel = () => el.classList.remove("is-touch-active");
      el.addEventListener("touchstart", onStart, { passive: true });
      el.addEventListener("touchend", onEnd, { passive: true });
      el.addEventListener("touchcancel", onCancel, { passive: true });
      cleanups.push(() => {
        el.removeEventListener("touchstart", onStart);
        el.removeEventListener("touchend", onEnd);
        el.removeEventListener("touchcancel", onCancel);
      });
    });

    // 5. Hero Parallax (rAF throttled)
    const heroName = document.querySelector<HTMLElement>(".hero-name");
    const heroDeco = document.querySelector<HTMLElement>(".hero-deco");
    if (heroName) {
      let heroTicking = false;
      const updateHero = () => {
        const s = window.scrollY;
        const vh = window.innerHeight;
        if (s < vh) {
          const p = s / vh;
          heroName.style.transform = `translate3d(0, ${s * 0.12}px, 0)`;
          heroName.style.opacity = String(1 - p * 1.5);
          if (heroDeco) {
            heroDeco.style.transform = `translate3d(0, calc(-50% + ${s * 0.06}px), 0)`;
          }
        }
        heroTicking = false;
      };
      const onHeroScroll = () => {
        if (!heroTicking) {
          requestAnimationFrame(updateHero);
          heroTicking = true;
        }
      };
      window.addEventListener("scroll", onHeroScroll, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onHeroScroll));
    }

    // 6. Active Nav Highlight (IntersectionObserver)
    const sections = document.querySelectorAll("section[id], .section[id]");
    const navLinks = document.querySelectorAll(".nav-item, .overlay-link");
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const cur = entry.target.id;
          navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === "#" + cur;
            link.classList.toggle("active", isActive);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
    cleanups.push(() => navObserver.disconnect());

    // 7. Scroll Kinetic Background Text
    const bgElements = document.querySelectorAll<HTMLElement>(".scroll-bg-text");
    if (bgElements.length) {
      let bgTicking = false;
      const updateBgText = () => {
        const vh = window.innerHeight;
        bgElements.forEach((el) => {
          const sec = el.closest(".section") || el.parentElement;
          if (!sec) return;
          const rect = sec.getBoundingClientRect();
          if (rect.bottom >= -150 && rect.top <= vh + 150) {
            el.classList.add("is-visible");
            const total = vh + rect.height;
            const current = vh - rect.top;
            const progress = Math.min(Math.max(current / total, 0), 1);
            const dir = parseFloat(el.dataset.dir || "1");
            const shift = (progress - 0.5) * dir * 380;
            const track =
              el.querySelector<HTMLElement>(".scroll-bg-track") || el;
            track.style.transform = `translate3d(${shift}px, 0, 0)`;
          } else {
            el.classList.remove("is-visible");
          }
        });
        bgTicking = false;
      };
      const onBgScroll = () => {
        if (!bgTicking) {
          requestAnimationFrame(updateBgText);
          bgTicking = true;
        }
      };
      window.addEventListener("scroll", onBgScroll, { passive: true });
      window.addEventListener("resize", updateBgText);
      updateBgText();
      cleanups.push(() => {
        window.removeEventListener("scroll", onBgScroll);
        window.removeEventListener("resize", updateBgText);
      });
    }

    // 8. Charles Leclerc Diagonal Deck Motion
    const deckSection = document.querySelector<HTMLElement>(".cl-deck-section");
    const deckCards = document.querySelectorAll<HTMLElement>(".cl-card");
    const deckProgress = document.getElementById("deckProgress");
    if (deckSection && deckCards.length) {
      let deckTicking = false;
      const updateDeck = () => {
        const rect = deckSection.getBoundingClientRect();
        const totalDistance = deckSection.offsetHeight - window.innerHeight;
        if (totalDistance <= 0) {
          deckTicking = false;
          return;
        }
        const scrolledY = -rect.top;
        const progress = Math.min(Math.max(scrolledY / totalDistance, 0), 1);
        if (deckProgress) {
          deckProgress.style.width = progress * 100 + "%";
        }

        const total = deckCards.length;
        const isMobile = window.innerWidth < 768;
        const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
        const cardWidth = isMobile
          ? Math.min(window.innerWidth * 0.88, 360)
          : isTablet
            ? 380
            : 430;
        const strideX = isMobile ? cardWidth + 24 : cardWidth + 55;
        const strideY = strideX * 0.22;
        const startX = isMobile
          ? window.innerWidth * 0.32
          : window.innerWidth * 0.28;
        const startY = startX * 0.38;
        const totalTravelX =
          startX +
          (total - 1) * strideX +
          (isMobile ? window.innerWidth * 0.42 : window.innerWidth * 0.36);
        const totalTravelY = totalTravelX * 0.32;

        const shiftX = -progress * totalTravelX;
        const shiftY = -progress * totalTravelY;

        deckCards.forEach((card, i) => {
          const x = startX + i * strideX + shiftX;
          const y = startY + i * strideY + shiftY;
          const distFromCenter = Math.hypot(x, y);
          const normDist = distFromCenter / (window.innerWidth * 0.65);
          const scale = Math.max(1 - normDist * 0.1, 0.92);
          const isFocused = Math.abs(x) < strideX * 0.55 && Math.abs(y) < 200;

          card.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), 0) scale(${scale})`;

          let opacity = 1;
          if (x < -window.innerWidth * 0.72) {
            opacity = Math.max(
              1 - (Math.abs(x) - window.innerWidth * 0.72) / 220,
              0
            );
          } else if (x > window.innerWidth * 0.88) {
            opacity = Math.max(1 - (x - window.innerWidth * 0.88) / 220, 0);
          }
          card.style.opacity = String(opacity);
          card.classList.toggle("is-focused", isFocused);
        });
        deckTicking = false;
      };
      const requestDeckUpdate = () => {
        if (!deckTicking) {
          requestAnimationFrame(updateDeck);
          deckTicking = true;
        }
      };
      window.addEventListener("scroll", requestDeckUpdate, { passive: true });
      window.addEventListener("resize", requestDeckUpdate);
      lenis.on("scroll", requestDeckUpdate);
      updateDeck();
      cleanups.push(() => {
        window.removeEventListener("scroll", requestDeckUpdate);
        window.removeEventListener("resize", requestDeckUpdate);
      });
    }

    // 9. About Portrait Parallax & Dual-Photo Interaction
    const portrait = document.getElementById("aboutPortrait");
    const aboutSection = document.getElementById("about");
    if (portrait && aboutSection) {
      const onPortraitClick = (e: MouseEvent) => {
        e.stopPropagation();
        portrait.classList.toggle("is-active");
      };
      const onPortraitKey = (e: KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          portrait.classList.toggle("is-active");
        }
      };
      const onDocClick = (e: MouseEvent) => {
        if (!portrait.contains(e.target as Node)) {
          portrait.classList.remove("is-active");
        }
      };
      portrait.addEventListener("click", onPortraitClick);
      portrait.addEventListener("keydown", onPortraitKey);
      document.addEventListener("click", onDocClick);

      let portraitTicking = false;
      const updatePortrait = () => {
        const rect = aboutSection.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.top <= vh && rect.bottom >= 0) {
          const progress = (vh - rect.top) / (vh + rect.height);
          const shiftY = (progress - 0.5) * -24;
          portrait.style.transform = `translate3d(0, ${shiftY}px, 0)`;
        }
        portraitTicking = false;
      };
      const onPortraitScroll = () => {
        if (!portraitTicking) {
          requestAnimationFrame(updatePortrait);
          portraitTicking = true;
        }
      };
      window.addEventListener("scroll", onPortraitScroll, { passive: true });

      cleanups.push(() => {
        portrait.removeEventListener("click", onPortraitClick);
        portrait.removeEventListener("keydown", onPortraitKey);
        document.removeEventListener("click", onDocClick);
        window.removeEventListener("scroll", onPortraitScroll);
      });
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [ready]);

  return (
    <>
      <Preloader onComplete={handlePreloaderComplete} />
      <Header
        scrolled={scrolled}
        menuOpen={menuOpen}
        onToggleMenu={toggleMenu}
        onNavClick={handleNavClick}
      />
      <main>
        <Hero onExploreClick={handleNavClick} />
        <DiagonalDeck onExploreClick={handleNavClick} />
        <AboutSection onNavClick={handleNavClick} />
        <WorkSection />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer onNavClick={handleNavClick} />
    </>
  );
}
