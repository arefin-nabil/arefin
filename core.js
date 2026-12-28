/**
 * Lightweight Core Script for Software Engineer Portfolio Pages
 * Handles Navbar, Theme Toggle, Scroll Progress, Accessible Particles, and GitHub Repos.
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initTheme();
    initScrollProgressBar();
    initBackgroundParticles();
    initCustomCursor();
    initCardSpotlightHover();
    initScrollReveal();
    initGitHubProjects();
});

function initCustomCursor() {
    if (window.innerWidth <= 768 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }
    const cursor = document.getElementById('customCursor');
    const follower = document.getElementById('cursorFollower');
    if (!cursor || !follower) return;

    let mouseX = 0, mouseY = 0;
    let posX = 0, posY = 0;
    let scale = 1;
    let borderColor = 'var(--primary)';
    let bgColor = 'transparent';

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    });

    function renderFollower() {
        posX += (mouseX - posX) * 0.16;
        posY += (mouseY - posY) * 0.16;
        follower.style.transform = `translate3d(${posX}px, ${posY}px, 0) translate(-50%, -50%) scale(${scale})`;
        follower.style.borderColor = borderColor;
        follower.style.backgroundColor = bgColor;
        requestAnimationFrame(renderFollower);
    }
    renderFollower();

    document.addEventListener('mouseover', (e) => {
        if (e.target.closest('a, button, .glass-card, input, select, textarea')) {
            scale = 1.6;
            borderColor = 'var(--secondary)';
            bgColor = 'rgba(6, 182, 212, 0.12)';
        }
    });

    document.addEventListener('mouseout', (e) => {
        const hoverable = e.target.closest('a, button, .glass-card, input, select, textarea');
        const leavingTo = e.relatedTarget ? e.relatedTarget.closest('a, button, .glass-card, input, select, textarea') : null;
        if (hoverable && hoverable !== leavingTo) {
            scale = 1;
            borderColor = 'var(--primary)';
            bgColor = 'transparent';
        }
    });
}

function initCardSpotlightHover() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('.glass-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
            card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
        });
    });
}

function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-grid');
    if (!reveals.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        reveals.forEach(el => el.classList.add('revealed'));
        return;
    }
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });
    reveals.forEach(el => observer.observe(el));
}

function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navBackdrop = document.getElementById('navBackdrop');

    window.addEventListener('scroll', () => {
        if (!navbar) return;
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    function closeMobileMenu() {
        if (!navMenu) return;
        navMenu.classList.remove('active');
        if (navBackdrop) navBackdrop.classList.remove('active');
        document.body.classList.remove('menu-open');
        if (mobileToggle) {
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-xmark');
            }
        }
    }

    function toggleMobileMenu() {
        if (!navMenu) return;
        const isOpen = navMenu.classList.toggle('active');
        if (navBackdrop) navBackdrop.classList.toggle('active', isOpen);
        document.body.classList.toggle('menu-open', isOpen);
        if (mobileToggle) {
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars', !isOpen);
                icon.classList.toggle('fa-xmark', isOpen);
            }
        }
    }

    if (mobileToggle) mobileToggle.addEventListener('click', toggleMobileMenu);
    if (navBackdrop) navBackdrop.addEventListener('click', closeMobileMenu);
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMobileMenu();
    });
}

function initTheme() {
    const themeBtns = document.querySelectorAll('.theme-toggle-action');
    const root = document.documentElement;

    function updateIcons(theme) {
        themeBtns.forEach(btn => {
            const icon = btn.querySelector('i');
            if (!icon) return;
            if (theme === 'light') {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            } else {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            }
        });
    }

    const currentTheme = root.getAttribute('data-theme') || 'dark';
    updateIcons(currentTheme);

    themeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const current = root.getAttribute('data-theme') || 'dark';
            const next = current === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            localStorage.setItem('nabil_portfolio_theme', next);
            updateIcons(next);
        });
    });
}

function initScrollProgressBar() {
    const bar = document.getElementById('scrollProgressBar');
    if (!bar) return;
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        bar.style.width = `${pct}%`;
    });
}

function initBackgroundParticles() {
    const canvas = document.getElementById('bgCanvas');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        canvas.style.display = 'none';
        return;
    }

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const count = Math.min(38, Math.floor(width / 36));
    const particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.8
    }));

    function draw() {
        ctx.clearRect(0, 0, width, height);
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        ctx.fillStyle = isLight ? 'rgba(99, 102, 241, 0.25)' : 'rgba(99, 102, 241, 0.4)';

        for (const p of particles) {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
        }
        requestAnimationFrame(draw);
    }
    draw();
}

function initGitHubProjects() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    const repos = [
        {
            name: "Snakes-of-Bangladesh",
            description: "Native Android (Java) application for snake identification, rescuer contacts, and hospital directory across Bangladesh.",
            language: "Java / Android SDK",
            url: "https://github.com/arefin-nabil/Snakes-of-Bangladesh"
        },
        {
            name: "Data_Structure",
            description: "Data Structure implementations including Linked Lists, Trees, Graphs, Stacks, and Queues in C/C++.",
            language: "C / C++",
            url: "https://github.com/arefin-nabil/Data_Structure"
        },
        {
            name: "Algorithm",
            description: "Competitive programming algorithms, graph traversal, searching, sorting, and dynamic programming solutions.",
            language: "C++",
            url: "https://github.com/arefin-nabil/Algorithm"
        },
        {
            name: "Beetech_Supershop",
            description: "Point of Sale (POS) management system for supershop operations, inventory, billing, and sales tracking.",
            language: "HTML / CSS / JS / SQL",
            url: "https://github.com/arefin-nabil/Beetech_Supershop"
        }
    ];

    grid.innerHTML = repos.map(repo => `
        <div class="glass-card project-card">
            <div class="project-top">
                <div class="project-header-row">
                    <i class="fa-regular fa-folder-open project-folder-icon"></i>
                    <div class="project-links">
                        <a href="${repo.url}" target="_blank" rel="noopener" class="project-link-icon" aria-label="View ${repo.name} on GitHub" title="View Source on GitHub">
                            <i class="fa-brands fa-github"></i>
                        </a>
                    </div>
                </div>
                <h4 class="project-name">${repo.name}</h4>
                <p class="project-description">${repo.description}</p>
            </div>
            <div class="project-footer">
                <div class="project-lang">
                    <span class="lang-dot"></span>
                    <span>${repo.language}</span>
                </div>
                <a href="${repo.url}" target="_blank" rel="noopener" style="font-size: 0.82rem; color: var(--secondary); text-decoration: none; font-weight: 600;">
                    Source <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
            </div>
        </div>
    `).join('');
}
