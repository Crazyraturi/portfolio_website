// Portfolio Website JavaScript

class PortfolioApp {
    constructor() {
        this.init();
    }

    init() {
        this.initLoader();
        this.initScrollAnimations();
        this.initProjectProgress();
        this.initHobbiesCarousel();
        this.initSkillsTabs();
        this.initClock();
        this.initSmoothScroll();
        this.initBackToTop();
        this.initShowGrid();
    }

    // Loader
    initLoader() {
        const loader = document.querySelector('.loader');
        
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('hidden');
            }, 1500);
        });
    }

    // Scroll Animations
    initScrollAnimations() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.2
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe elements
        document.querySelectorAll('.about-intro, .about-main').forEach(el => {
            observer.observe(el);
        });
    }

    // Project Progress Indicator
    initProjectProgress() {
        const projectCards = document.querySelectorAll('.project-card');
        const projectsSection = document.querySelector('.projects-section');
        const progressFixed = document.querySelector('.project-progress-fixed');
        const progressCircle = document.querySelector('.project-progress-fixed .circle-progress');
        const currentEl = document.getElementById('projectCurrent');
        const circumference = 2 * Math.PI * 54; // r = 54

        // Show/hide counter based on projects section visibility
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (progressFixed) {
                    if (entry.isIntersecting) {
                        progressFixed.classList.add('visible');
                    } else {
                        progressFixed.classList.remove('visible');
                    }
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '-10% 0px -10% 0px'
        });

        if (projectsSection) {
            sectionObserver.observe(projectsSection);
        }

        // Update counter based on which project card is in view
        const projectObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const card = entry.target;
                    const index = parseInt(card.dataset.index);
                    
                    if (progressCircle) {
                        const progress = (index + 1) / projectCards.length;
                        const offset = circumference - (progress * circumference);
                        progressCircle.style.strokeDashoffset = offset;
                    }
                    
                    if (currentEl) {
                        currentEl.textContent = String(index + 1).padStart(2, '0');
                    }
                }
            });
        }, {
            threshold: 0.5
        });

        projectCards.forEach(card => {
            projectObserver.observe(card);
        });
    }

    // Hobbies Carousel
    initHobbiesCarousel() {
        const cards = document.querySelectorAll('.hobby-card');
        const info = document.querySelector('.hobby-info');
        const infoTitle = info?.querySelector('h3');
        const infoDesc = info?.querySelector('p');
        
        const hobbies = [
            { title: 'Music Obsession', desc: "Music is life. I'm always listening and sometimes cooking up electronic beats of my own." },
            { title: 'Wanderer', desc: 'Exploring new places fuels me. Been around India, Japan, and Indonesia - Tokyo still tops the list.' },
            { title: 'Tech Native', desc: 'A tech enthusiast since day one. Coding since teenage years and loving every moment.' }
        ];

        let currentIndex = 1;
        let isAnimating = false;

        const updateCards = (newIndex) => {
            if (isAnimating) return;
            isAnimating = true;

            cards.forEach((card, i) => {
                card.classList.remove('active');
                
                if (i === newIndex) {
                    card.dataset.index = '1';
                    card.classList.add('active');
                } else if (i === (newIndex - 1 + cards.length) % cards.length) {
                    card.dataset.index = '0';
                } else {
                    card.dataset.index = '2';
                }
            });

            // Update info
            if (info && hobbies[newIndex]) {
                info.style.opacity = '0';
                info.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    if (infoTitle) infoTitle.textContent = hobbies[newIndex].title;
                    if (infoDesc) infoDesc.textContent = hobbies[newIndex].desc;
                    info.style.opacity = '1';
                    info.style.transform = 'translateY(0)';
                }, 300);
            }

            currentIndex = newIndex;
            
            setTimeout(() => {
                isAnimating = false;
            }, 600);
        };

        // Auto rotate
        setInterval(() => {
            const nextIndex = (currentIndex + 1) % cards.length;
            updateCards(nextIndex);
        }, 5000);

        // Click to navigate
        cards.forEach((card, index) => {
            card.addEventListener('click', () => {
                if (index !== currentIndex) {
                    updateCards(index);
                }
            });
        });
    }

    // Skills Tabs
    initSkillsTabs() {
        const tabs = document.querySelectorAll('.tech-tab');
        const panels = document.querySelectorAll('.skills-panel');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const tabName = tab.dataset.tab;

                // Update tabs
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                // Update panels
                panels.forEach(panel => {
                    panel.classList.remove('active');
                    if (panel.dataset.panel === tabName) {
                        panel.classList.add('active');
                    }
                });

                // Animate progress bars if tech tab
                if (tabName === 'tech') {
                    this.animateTechBars();
                }
            });
        });
    }

    // Animate Tech Progress Bars
    animateTechBars() {
        const fills = document.querySelectorAll('.tech-fill');
        fills.forEach(fill => {
            const width = fill.style.width;
            fill.style.width = '0%';
            setTimeout(() => {
                fill.style.width = width;
            }, 100);
        });
    }

    // Clock
    initClock() {
        const clockEl = document.getElementById('clock');
        if (!clockEl) return;

        const updateClock = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false,
                timeZone: 'Asia/Kolkata'
            });
            clockEl.textContent = timeString;
        };

        updateClock();
        setInterval(updateClock, 1000);
    }

    // Smooth Scroll
    initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Back to Top
    initBackToTop() {
        const backToTop = document.querySelector('.back-to-top');
        if (!backToTop) return;

        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Show Grid Debug
    initShowGrid() {
        const showGrid = document.querySelector('.show-grid');
        if (!showGrid) return;

        showGrid.addEventListener('click', () => {
            let grid = document.querySelector('.debug-grid');
            
            if (grid) {
                grid.remove();
                return;
            }

            grid = document.createElement('div');
            grid.className = 'debug-grid';
            grid.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                pointer-events: none;
                z-index: 9998;
                background: 
                    linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px),
                    linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px);
                background-size: calc(100% / 8) 100%, 100% 100px;
            `;
            document.body.appendChild(grid);
        });
    }
}

// Parallax Effect
class ParallaxEffect {
    constructor() {
        this.init();
    }

    init() {
        const heroImage = document.querySelector('.hero-image-container');
        if (!heroImage) return;

        let rafId = null;
        let lastScrollY = window.scrollY;

        const updateParallax = () => {
            const scrollY = window.scrollY;
            
            if (scrollY !== lastScrollY) {
                const rate = scrollY * 0.1;
                heroImage.style.transform = `translateY(${rate}px)`;
                lastScrollY = scrollY;
            }
            
            rafId = requestAnimationFrame(updateParallax);
        };

        // Only run on desktop
        if (window.matchMedia('(pointer: fine)').matches) {
            updateParallax();
        }
    }
}

// Magnetic Cursor
class MagneticCursor {
    constructor() {
        if (window.matchMedia('(pointer: coarse)').matches) return;
        
        this.cursor = document.createElement('div');
        this.cursor.className = 'magnetic-cursor';
        this.init();
    }

    init() {
        document.body.appendChild(this.cursor);
        
        // Add styles
        const styles = document.createElement('style');
        styles.textContent = `
            .magnetic-cursor {
                width: 20px;
                height: 20px;
                border: 1px solid rgba(255,255,255,0.5);
                border-radius: 50%;
                position: fixed;
                pointer-events: none;
                z-index: 9999;
                transition: transform 0.15s ease-out, width 0.3s, height 0.3s, background 0.3s;
                transform: translate(-50%, -50%);
                mix-blend-mode: difference;
            }
            
            .magnetic-cursor.hover {
                width: 50px;
                height: 50px;
                background: rgba(255,255,255,0.1);
            }
            
            @media (max-width: 1024px) {
                .magnetic-cursor { display: none; }
            }
        `;
        document.head.appendChild(styles);

        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const animate = () => {
            cursorX += (mouseX - cursorX) * 0.15;
            cursorY += (mouseY - cursorY) * 0.15;
            
            this.cursor.style.left = cursorX + 'px';
            this.cursor.style.top = cursorY + 'px';
            
            requestAnimationFrame(animate);
        };
        animate();

        // Hover effects
        const hoverElements = document.querySelectorAll('a, button, .hobby-card, .skill-bubble');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => this.cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => this.cursor.classList.remove('hover'));
        });
    }
}

// Text Reveal Animation
class TextReveal {
    constructor() {
        this.init();
    }

    init() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -10% 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateText(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.project-title').forEach(el => {
            observer.observe(el);
        });
    }

    animateText(element) {
        const text = element.textContent;
        element.innerHTML = '';
        
        text.split('').forEach((char, i) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.display = 'inline-block';
            span.style.opacity = '0';
            span.style.transform = 'translateY(20px)';
            span.style.transition = `opacity 0.4s ease ${i * 0.03}s, transform 0.4s ease ${i * 0.03}s`;
            element.appendChild(span);
        });

        setTimeout(() => {
            Array.from(element.children).forEach(span => {
                span.style.opacity = '1';
                span.style.transform = 'translateY(0)';
            });
        }, 100);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioApp();
    new ParallaxEffect();
    new MagneticCursor();
    new TextReveal();
});

// View Toggle for Playground
document.querySelectorAll('.playground-header .view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.playground-header .view-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// Smooth Scrollbar (Lenis-like)
class SmoothScrollbar {
    constructor() {
        this.init();
    }

    init() {
        let scrollTimeout;
        let isScrolling = false;

        window.addEventListener('scroll', () => {
            if (!isScrolling) {
                document.body.style.pointerEvents = 'none';
                isScrolling = true;
            }

            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                document.body.style.pointerEvents = 'auto';
                isScrolling = false;
            }, 100);
        }, { passive: true });
    }
}

new SmoothScrollbar();
