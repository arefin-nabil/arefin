/**
 * Software Engineer Portfolio Interactive Logic
 * Handles Skill Tabs, Project Filters, Case-Study Modals, Clipboard Copy & CV Link Notice
 */

// Official Google Drive CV URL
const CV_GOOGLE_DOC_URL = "https://drive.google.com/file/d/1vNKy-H6Sn3ZdoEoi2VPbS88ybfql5JG2/view";

document.addEventListener('DOMContentLoaded', () => {
    initSkillTabs();
    initProjectFilters();
    initProjectModal();
    initCopyButtons();
    initCvButtons();
    initFlagshipScreenSwitcher();
    initScreenshotLightbox();
});

function showToast(message) {
    let toast = document.getElementById('portfolioToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'portfolioToast';
        toast.className = 'portfolio-toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 2800);
}

function initSkillTabs() {
    const tabBtns = document.querySelectorAll('.skill-tab-btn');
    const panels = document.querySelectorAll('.skills-panel');
    if (!tabBtns.length) return;

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-tab');
            tabBtns.forEach(b => b.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const targetPanel = document.getElementById(target);
            if (targetPanel) targetPanel.classList.add('active');
        });
    });
}

function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-pill-btn');
    const cards = document.querySelectorAll('.swe-project-card[data-category]');
    if (!filterBtns.length || !cards.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            cards.forEach(card => {
                const cats = (card.getAttribute('data-category') || '').split(' ');
                if (filter === 'all' || cats.includes(filter)) {
                    card.classList.remove('hidden-card');
                } else {
                    card.classList.add('hidden-card');
                }
            });
        });
    });
}

function initProjectModal() {
    const overlay = document.getElementById('projectModalOverlay');
    const closeBtn = document.getElementById('projectModalClose');
    const triggers = document.querySelectorAll('[data-project-modal]');
    if (!overlay || !triggers.length) return;

    const projectDetails = {
        snake_flutter: {
            title: "Snake & Wildlife Rescue BD",
            badge: "ICT Division Innovation Fund Grantee (BDT 5 Lakh)",
            stack: "Flutter, Dart, Firebase (Auth, Firestore), Cloudflare, REST APIs",
            summary: "A nationwide snakebite-prevention, species identification, and wildlife-rescue coordination mobile application live on Google Play.",
            highlights: [
                "Solo-designed and engineered the entire mobile app, backend architecture, database schema, and security rules.",
                "Includes interactive community feed, awareness quiz, user authentication, and emergency rescuer/hospital directory.",
                "Awarded BDT 5,00,000 under the Government ICT Division Innovation Fund (FY 2026–27).",
                "Showcased on Bongo Academy's official Student Apps page and appreciated by Uttara University."
            ],
            links: [
                { label: "Google Play Store", url: "https://play.google.com/store/apps/details?id=bd.snake.app", primary: true },
                { label: "Live Website (snakerescuebd.com)", url: "http://snakerescuebd.com/", primary: false },
                { label: "Bongo Academy Showcase", url: "https://bongoacademy.com/apps/90/sap-oo-bnzpranee-reskiu-bidi", primary: false },
                { label: "Grant Case Study", url: "grant.html", primary: false }
            ]
        },
        snake_java: {
            title: "Snakes of Bangladesh (Native Android)",
            badge: "Native Android (Java) — Foundation Release",
            stack: "Java, Android SDK, XML Layouts, SQLite / Local Storage",
            summary: "Native Android application built with Java and originally published on Google Play, providing snake identification, rescuer contacts, and hospital directory across Bangladesh.",
            highlights: [
                "Built using Native Android (Java) & OOP principles.",
                "Provided offline-friendly snake identification guides and emergency hospital/rescuer contacts.",
                "Currently unlisted on Play Store as it has been superseded by the full-featured Flutter rebuild (Snake & Wildlife Rescue BD).",
                "Full source code available on GitHub."
            ],
            links: [
                { label: "View on GitHub", url: "https://github.com/arefin-nabil/Snakes-of-Bangladesh", primary: true }
            ]
        },
        buyntake: {
            title: "BUYNTAKE E-Commerce Ecosystem (2 Apps)",
            badge: "Live on Google Play (2 Production Apps)",
            stack: "Flutter, Dart, REST APIs, State Management, Cloud Backend",
            summary: "Dual-app e-commerce ecosystem published on Google Play: one dedicated app for shops/distributors and one for end customers.",
            highlights: [
                "Customer App (com.buyntake.app): Product catalogue browsing, cart & order placement, account management.",
                "Business App (com.buyntake.business): Shop & distributor order fulfillment, inventory and catalog operations.",
                "Both apps are published on Google Play (initial release live; second phase in development)."
            ],
            links: [
                { label: "Customer App (Play Store)", url: "https://play.google.com/store/apps/details?id=com.buyntake.app", primary: true },
                { label: "Business App (Play Store)", url: "https://play.google.com/store/apps/details?id=com.buyntake.business", primary: false }
            ]
        },
        jhijhilab: {
            title: "Jhijhi Lab — Client Apps & Web Systems",
            badge: "Trade-Licensed IT Firm (Founder & Software Executive)",
            stack: "Android (Java), Flutter, Web (HTML/CSS/JS), Firebase, Supabase, Cloudflare",
            summary: "End-to-end client software delivery at Jhijhi Lab, covering requirement analysis, architecture, development, Play Store publishing, and post-launch support.",
            highlights: [
                "Delivering custom mobile and web applications for local and remote businesses.",
                "Managing full Google Play Store release pipelines, compliance, and production support."
            ],
            links: [
                { label: "Visit Jhijhi Lab", url: "https://www.jhijhilab.com/", primary: true }
            ]
        }
    };

    const modalTitle = document.getElementById('pmTitle');
    const modalBadge = document.getElementById('pmBadge');
    const modalStack = document.getElementById('pmStack');
    const modalSummary = document.getElementById('pmSummary');
    const modalHighlights = document.getElementById('pmHighlights');
    const modalLinks = document.getElementById('pmLinks');

    triggers.forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-project-modal');
            const data = projectDetails[key];
            if (!data) return;

            modalTitle.textContent = data.title;
            modalBadge.textContent = data.badge;
            modalStack.textContent = data.stack;
            modalSummary.textContent = data.summary;
            modalHighlights.innerHTML = data.highlights.map(h => `<li><i class="fa-solid fa-circle-check"></i> <span>${h}</span></li>`).join('');
            modalLinks.innerHTML = data.links.map(l => {
                const isExternal = l.url.startsWith('http');
                return `<a href="${l.url}" ${isExternal ? 'target="_blank" rel="noopener"' : ''} class="btn-sm ${l.primary ? 'primary' : ''}">${l.label} ${isExternal ? '<i class="fa-solid fa-arrow-up-right-from-square"></i>' : ''}</a>`;
            }).join('');

            overlay.classList.add('active');
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => overlay.classList.remove('active'));
    }
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.classList.remove('active');
    });
}

function initCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach(btn => {
        btn.addEventListener('click', () => {
            const text = btn.getAttribute('data-copy');
            if (!text) return;
            navigator.clipboard.writeText(text).then(() => {
                showToast(`Copied: ${text}`);
            }).catch(() => {
                showToast(`Copy: ${text}`);
            });
        });
    });
}

function initCvButtons() {
    document.querySelectorAll('[data-cv-link]').forEach(btn => {
        if (CV_GOOGLE_DOC_URL) {
            btn.setAttribute('href', CV_GOOGLE_DOC_URL);
            btn.setAttribute('target', '_blank');
            btn.setAttribute('rel', 'noopener');
        } else {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                showToast("Google Doc CV link will be linked here shortly!");
            });
        }
    });
}

function initFlagshipScreenSwitcher() {
    const mainImg = document.getElementById('flagshipPhoneImg');
    const btns = document.querySelectorAll('.screen-pill-btn[data-shot]');
    if (!mainImg || !btns.length) return;

    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            mainImg.src = btn.getAttribute('data-shot');
            mainImg.alt = btn.getAttribute('data-caption') || 'App Screenshot';
            mainImg.setAttribute('data-lightbox', btn.getAttribute('data-shot'));
            mainImg.setAttribute('data-caption', btn.getAttribute('data-caption') || '');
        });
    });
}

function initScreenshotLightbox() {
    const triggers = document.querySelectorAll('[data-lightbox]');
    if (!triggers.length) return;

    let lb = document.getElementById('shotLightbox');
    if (!lb) {
        lb = document.createElement('div');
        lb.id = 'shotLightbox';
        lb.className = 'shot-lightbox';
        lb.innerHTML = `
            <button type="button" class="modal-close-x" id="shotLbClose" aria-label="Close image preview" style="top: 1.5rem; right: 1.5rem;">
                <i class="fa-solid fa-xmark"></i>
            </button>
            <img id="shotLbImg" src="" alt="Screenshot Preview">
            <div id="shotLbCaption" class="shot-lightbox-caption"></div>
        `;
        document.body.appendChild(lb);
    }

    const lbImg = document.getElementById('shotLbImg');
    const lbCap = document.getElementById('shotLbCaption');
    const lbClose = document.getElementById('shotLbClose');

    triggers.forEach(el => {
        el.addEventListener('click', () => {
            const src = el.getAttribute('data-lightbox') || el.getAttribute('src');
            const cap = el.getAttribute('data-caption') || el.getAttribute('alt') || '';
            lbImg.src = src;
            lbCap.textContent = cap;
            lb.classList.add('active');
        });
    });

    if (lbClose) lbClose.addEventListener('click', () => lb.classList.remove('active'));
    lb.addEventListener('click', (e) => {
        if (e.target === lb) lb.classList.remove('active');
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') lb.classList.remove('active');
    });
}
