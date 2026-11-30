/* =============================================
   PORTFOLIO — JavaScript
   Terinspirasi gaya interaksi landonorris.com
   ============================================= */

(function () {
    'use strict';

    /* ---- PRELOADER ---- */
    const preloader  = document.getElementById('preloader');
    const fillBar    = document.getElementById('preloader-fill');
    const countEl    = document.getElementById('preloader-count');

    let progress = 0;
    const timer = setInterval(() => {
        progress += Math.random() * 28 + 14;
        if (progress >= 100) {
            progress = 100;
            clearInterval(timer);
            if (fillBar) fillBar.style.width = '100%';
            if (countEl) countEl.textContent = '100';
            setTimeout(() => {
                if (preloader) preloader.classList.add('out');
                initPage();
                setTimeout(() => {
                    if (preloader) preloader.style.display = 'none';
                }, 950);
            }, 150);
        } else {
            if (fillBar) fillBar.style.width = progress + '%';
            if (countEl) countEl.textContent = String(Math.floor(progress)).padStart(2, '0');
        }
    }, 60);

    /* ---- LENIS SMOOTH SCROLL ENGINE (Charles Leclerc & Lando Norris style) ---- */
    let lenis = null;
    const easeExp = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

    function initLenis() {
        if (typeof window.Lenis !== 'undefined') {
            lenis = new window.Lenis({
                duration: 1.25,
                easing: easeExp,
                orientation: 'vertical',
                gestureOrientation: 'vertical',
                smoothWheel: true,
                wheelMultiplier: 1.0,
                touchMultiplier: 1.8,
                infinite: false,
            });

            function raf(time) {
                lenis.raf(time);
                requestAnimationFrame(raf);
            }
            requestAnimationFrame(raf);
        }
    }

    // Precision inertial scroll fallback if offline / CDN unavailable
    function inertialScrollTo(targetY, duration = 1300) {
        const startY = window.scrollY;
        const diff = targetY - startY;
        const startTime = performance.now();

        function step(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeExp(progress);
            window.scrollTo(0, startY + diff * easedProgress);

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        }
        requestAnimationFrame(step);
    }

    /* ---- HEADER SCROLL ---- */
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 50);
        }
    }, { passive: true });

    /* ---- FULLSCREEN MENU ---- */
    const menuBtn    = document.getElementById('menuBtn');
    const navOverlay = document.getElementById('navOverlay');
    let menuOpen = false;

    function toggleMenu() {
        menuOpen = !menuOpen;
        if (menuBtn) menuBtn.classList.toggle('active', menuOpen);
        if (navOverlay) navOverlay.classList.toggle('open', menuOpen);
        document.body.style.overflow = menuOpen ? 'hidden' : '';

        // Prevent body scroll behind full screen menu
        if (lenis) {
            if (menuOpen) lenis.stop();
            else lenis.start();
        }
    }

    if (menuBtn) menuBtn.addEventListener('click', toggleMenu);

    /* ---- LIVE TIME ---- */
    const timeEl = document.getElementById('liveTime');
    function updateTime() {
        if (!timeEl) return;
        const now = new Date();
        const h = String(now.getHours()).padStart(2, '0');
        const m = String(now.getMinutes()).padStart(2, '0');
        timeEl.textContent = `${h}:${m} WIB`;
    }
    updateTime();
    setInterval(updateTime, 60000);

    /* ---- SMOOTH SCROLL ON LINK CLICKS (LENIS / INERTIAL) ---- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const target = document.querySelector(targetId);
            if (!target) return;

            e.preventDefault();

            // Nav roll feedback when clicked
            if (this.classList.contains('nav-item')) {
                document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('is-clicked'));
                this.classList.add('is-clicked');
            }
            if (this.classList.contains('overlay-link')) {
                document.querySelectorAll('.overlay-link').forEach(el => el.classList.remove('is-clicked'));
                this.classList.add('is-clicked');
            }

            // Auto-close menu if clicking inside overlay (with slight delay so roll animation plays)
            if (menuOpen) {
                setTimeout(() => {
                    toggleMenu();
                }, 320);
            }

            const offset = -70;

            if (lenis) {
                lenis.scrollTo(target, {
                    offset: offset,
                    duration: 1.35,
                    easing: easeExp,
                });
            } else {
                const targetY = target.getBoundingClientRect().top + window.scrollY + offset;
                inertialScrollTo(targetY, 1300);
            }
        });
    });

    /* ---- SOCIAL LINK TAP ANIMATION (LinkedIn, GitHub, etc.) ---- */
    document.querySelectorAll('.social-pill, .social-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            this.style.transform = 'scale(0.94)';
            setTimeout(() => {
                this.style.transform = '';
            }, 250);
        });
    });

    /* ---- COUNTER ANIMATION (Charles Leclerc Telemetry Style) ---- */
    function animateCounter(el) {
        if (el.dataset.done) return;
        el.dataset.done = '1';
        const target = parseInt(el.dataset.count, 10);
        const duration = 1600;
        const start = performance.now();

        function step(now) {
            const elapsed = now - start;
            const p = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - p, 4); // sharp exponential deceleration

            // Telemetry random flicker effect during initial 30% of animation
            if (p < 0.25 && target > 5) {
                const jitter = Math.floor(Math.random() * target);
                el.textContent = jitter;
            } else {
                el.textContent = Math.round(eased * target);
            }

            if (p < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = target;
            }
        }
        requestAnimationFrame(step);
    }

    /* ---- CHARLES LECLERC SCROLL REVEAL & MASKS ---- */
    function initReveal() {
        const revealItems = document.querySelectorAll(
            '.section-label, .section-header-row, .about-editorial-grid, .about-editorial-specs, ' +
            '.project-row, .skill-block, .exp-item, ' +
            '.contact-left, .contact-form, .footer-top, ' +
            '.cl-mask, .cl-line, .cl-line-draw'
        );
        revealItems.forEach(el => el.classList.add('reveal-item'));

        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                el.classList.add('in');
                el.classList.add('revealed');

                // Trigger nested Charles Leclerc masks and lines
                el.querySelectorAll('.cl-mask, .cl-line, .cl-line-draw').forEach(child => {
                    child.classList.add('revealed');
                });

                // Stagger children list items
                el.querySelectorAll('.skill-list li').forEach((li, i) => {
                    li.style.transitionDelay = (i * 0.04) + 's';
                });

                // Counter trigger
                el.querySelectorAll('.hero-stat-num').forEach(c => animateCounter(c));

                io.unobserve(el);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        revealItems.forEach(el => io.observe(el));

        // Stagger project rows as they appear
        const projectRows = document.querySelectorAll('.project-row');
        const projectObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    const mask = entry.target.querySelector('.cl-mask');
                    if (mask) mask.classList.add('revealed');
                    projectObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.18 });
        projectRows.forEach(row => projectObserver.observe(row));

        // Also observe stats
        document.querySelectorAll('.hero-stat-num').forEach(c => {
            const obs = new IntersectionObserver(entries => {
                entries.forEach(e => {
                    if (e.isIntersecting) {
                        animateCounter(c);
                        obs.unobserve(c);
                    }
                });
            }, { threshold: 0.5 });
            obs.observe(c);
        });
    }

    /* ---- MAGNETIC HOVER EFFECT (Charles Leclerc Style) ---- */
    function initMagneticHover() {
        if (window.matchMedia('(hover: none)').matches) return;

        const magnetics = document.querySelectorAll('.hero-cta-btn, .menu-btn, .social-pill, .social-btn');
        magnetics.forEach(btn => {
            btn.classList.add('has-magnetic');

            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - (rect.left + rect.width / 2);
                const y = e.clientY - (rect.top + rect.height / 2);
                btn.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }

    /* ---- PROJECT ROW HOVER PARALLAX ---- */
    function initProjectHover() {
        if (window.matchMedia('(hover: none)').matches) return;

        document.querySelectorAll('.project-row').forEach(row => {
            const visual = row.querySelector('.project-visual-inner');
            if (!visual) return;

            row.addEventListener('mousemove', (e) => {
                const rect = row.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;
                visual.style.transform = `scale(1.04) translate(${(x - 0.5) * -8}px, ${(y - 0.5) * -8}px)`;
            });
            row.addEventListener('mouseleave', () => {
                visual.style.transform = '';
            });
        });
    }

    /* ---- MOBILE TOUCH FEEDBACK FOR HOVER ANIMATIONS ---- */
    function initTouchFeedback() {
        const touchTargets = document.querySelectorAll('.project-btn, .project-btn-ghost, .cta-link, .skill-list li');
        touchTargets.forEach(el => {
            el.addEventListener('touchstart', () => {
                el.classList.add('is-touch-active');
            }, { passive: true });
            el.addEventListener('touchend', () => {
                setTimeout(() => el.classList.remove('is-touch-active'), 350);
            }, { passive: true });
            el.addEventListener('touchcancel', () => {
                el.classList.remove('is-touch-active');
            }, { passive: true });
        });
    }

    /* ---- HERO PARALLAX on SCROLL (rAF throttled) ---- */
    function initHeroParallax() {
        const heroName = document.querySelector('.hero-name');
        const heroDeco = document.querySelector('.hero-deco');
        if (!heroName) return;

        let ticking = false;
        function updateHero() {
            const s = window.scrollY;
            const vh = window.innerHeight;
            if (s < vh) {
                const p = s / vh;
                heroName.style.transform = `translate3d(0, ${s * 0.12}px, 0)`;
                heroName.style.opacity   = 1 - p * 1.5;
                if (heroDeco) heroDeco.style.transform = `translate3d(0, calc(-50% + ${s * 0.06}px), 0)`;
            }
            ticking = false;
        }

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateHero);
                ticking = true;
            }
        }, { passive: true });
    }

    /* ---- CONTACT FORM ---- */
    function initForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn  = form.querySelector('.form-submit');
            const span = btn.querySelector('span');
            const orig = span.textContent;

            span.textContent = 'Message Sent! ✓';
            btn.style.background = '#22c55e';
            btn.disabled = true;

            setTimeout(() => {
                span.textContent = orig;
                btn.style.background = '';
                btn.disabled = false;
                form.reset();
            }, 3000);
        });
    }

    /* ---- TICKER CLONE (seamless) ---- */
    function initTicker() {
        const inner = document.getElementById('tickerInner');
        if (!inner) return;
        // Already duplicated in HTML. If needed, clone again:
        // const clone = inner.cloneNode(true);
        // inner.parentNode.appendChild(clone);
    }

    /* ---- ACTIVE NAV HIGHLIGHT (IntersectionObserver - zero scroll reflow) ---- */
    function initActiveNav() {
        const sections = document.querySelectorAll('section[id], .section[id]');
        const navLinks = document.querySelectorAll('.nav-item, .overlay-link');
        if (!sections.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const cur = entry.target.id;
                navLinks.forEach(link => {
                    const isActive = link.getAttribute('href') === '#' + cur;
                    link.classList.toggle('active', isActive);
                    link.style.color = '';
                });
            });
        }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

        sections.forEach(sec => observer.observe(sec));
    }

    /* ---- SCROLL KINETIC BACKGROUND TEXT ---- */
    function initScrollBackgroundText() {
        const bgElements = document.querySelectorAll('.scroll-bg-text');
        if (!bgElements.length) return;

        let ticking = false;

        function updateBgText() {
            const vh = window.innerHeight;
            bgElements.forEach(el => {
                const sec = el.closest('.section') || el.parentElement;
                const rect = sec.getBoundingClientRect();

                if (rect.bottom >= -150 && rect.top <= vh + 150) {
                    el.classList.add('is-visible');
                    const total = vh + rect.height;
                    const current = vh - rect.top;
                    const progress = Math.min(Math.max(current / total, 0), 1);
                    const dir = parseFloat(el.dataset.dir || '1');
                    const shift = (progress - 0.5) * dir * 380;
                    const track = el.querySelector('.scroll-bg-track') || el;
                    track.style.transform = `translate3d(${shift}px, 0, 0)`;
                } else {
                    el.classList.remove('is-visible');
                }
            });
            ticking = false;
        }

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateBgText);
                ticking = true;
            }
        }, { passive: true });

        window.addEventListener('resize', updateBgText);
        updateBgText();
    }

    /* ---- CHARLES LECLERC DIAGONAL DECK MOTION (Bottom-Right -> Center -> Top-Left) ---- */
    function initDiagonalDeck() {
        const section = document.querySelector('.cl-deck-section');
        const cards = document.querySelectorAll('.cl-card');
        const progressBar = document.getElementById('deckProgress');
        if (!section || !cards.length) return;

        let ticking = false;

        function updateDeck() {
            const rect = section.getBoundingClientRect();
            const totalDistance = section.offsetHeight - window.innerHeight;
            if (totalDistance <= 0) return;

            // Progress from 0 to 1 across the sticky section
            const scrolled = -rect.top;
            const progress = Math.min(Math.max(scrolled / totalDistance, 0), 1);

            if (progressBar) {
                progressBar.style.width = (progress * 100) + '%';
            }

            const total = cards.length;
            const isMobile = window.innerWidth < 768;
            const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;

            // Geometry for continuous diagonal ribbon (Charles Leclerc style)
            const cardWidth = isMobile ? Math.min(window.innerWidth * 0.88, 360) : (isTablet ? 380 : 430);
            const strideX = isMobile ? cardWidth + 24 : cardWidth + 55;
            const strideY = strideX * 0.22; // Stair-step diagonal stagger

            // Ribbon travel trajectory:
            // Starts in bottom-right quadrant and glides diagonally to top-left quadrant
            const startX = isMobile ? window.innerWidth * 0.32 : window.innerWidth * 0.28;
            const startY = startX * 0.38;

            const totalTravelX = startX + (total - 1) * strideX + (isMobile ? window.innerWidth * 0.42 : window.innerWidth * 0.36);
            const totalTravelY = totalTravelX * 0.32;

            const shiftX = -progress * totalTravelX;
            const shiftY = -progress * totalTravelY;

            cards.forEach((card, i) => {
                const x = startX + i * strideX + shiftX;
                const y = startY + i * strideY + shiftY;

                // Subtle depth scale based on distance to screen center
                const distFromCenter = Math.hypot(x, y);
                const normDist = distFromCenter / (window.innerWidth * 0.65);
                const scale = Math.max(1 - normDist * 0.10, 0.92);

                // Check if card is currently centered in viewport focus
                const isFocused = Math.abs(x) < strideX * 0.55 && Math.abs(y) < 200;

                // Position cards upright on the diagonal glide vector
                card.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), 0) scale(${scale})`;

                // Smooth fade only when sliding off the outer edges
                let opacity = 1;
                if (x < -window.innerWidth * 0.72) {
                    opacity = Math.max(1 - (Math.abs(x) - window.innerWidth * 0.72) / 220, 0);
                } else if (x > window.innerWidth * 0.88) {
                    opacity = Math.max(1 - (x - window.innerWidth * 0.88) / 220, 0);
                }
                card.style.opacity = opacity;

                if (isFocused) {
                    card.classList.add('is-focused');
                } else {
                    card.classList.remove('is-focused');
                }
            });

            ticking = false;
        }

        function requestUpdate() {
            if (!ticking) {
                requestAnimationFrame(updateDeck);
                ticking = true;
            }
        }

        window.addEventListener('scroll', requestUpdate, { passive: true });
        window.addEventListener('resize', requestUpdate);
        if (lenis) {
            lenis.on('scroll', requestUpdate);
        }
        updateDeck();
    }

    /* ---- ABOUT PORTRAIT PARALLAX & DUAL-PHOTO INTERACTION ---- */
    function initAboutParallax() {
        const portrait = document.getElementById('aboutPortrait');
        const section = document.getElementById('about');
        if (!portrait || !section) return;

        // Touch / Click / Keyboard toggle for mobile & accessibility
        portrait.addEventListener('click', (e) => {
            e.stopPropagation();
            portrait.classList.toggle('is-active');
        });
        portrait.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                portrait.classList.toggle('is-active');
            }
        });
        document.addEventListener('click', (e) => {
            if (!portrait.contains(e.target)) {
                portrait.classList.remove('is-active');
            }
        });

        let ticking = false;
        function updatePortrait() {
            const rect = section.getBoundingClientRect();
            const vh = window.innerHeight;
            if (rect.top <= vh && rect.bottom >= 0) {
                const progress = (vh - rect.top) / (vh + rect.height);
                const shiftY = (progress - 0.5) * -24;
                portrait.style.transform = `translate3d(0, ${shiftY}px, 0)`;
            }
            ticking = false;
        }

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updatePortrait);
                ticking = true;
            }
        }, { passive: true });
    }

    /* ---- INIT ALL ---- */
    function initPage() {
        initLenis();
        initReveal();
        initMagneticHover();
        initDiagonalDeck();
        initProjectHover();
        initTouchFeedback();
        initHeroParallax();
        initAboutParallax();
        initForm();
        initTicker();
        initActiveNav();
        initScrollBackgroundText();

        // Initial counter animation for hero stats visible on load
        setTimeout(() => {
            document.querySelectorAll('.hero-stat-num').forEach(c => animateCounter(c));
        }, 200);
    }

})();
