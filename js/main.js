/* Homepage Le Monde — script principale */

(function () {
    'use strict';

    // 1. Menu mobile

    const menuToggle = document.querySelector('.nav-menu-btn');
    const mainNav = document.querySelector('#main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', String(!isOpen));
            mainNav.classList.toggle('is-open', !isOpen);
            menuToggle.setAttribute(
                'aria-label',
                !isOpen ? 'Fermer le menu principal' : 'Ouvrir le menu principal'
            );
        });

        // chiudi il drawer se si passa a desktop
        const mql = window.matchMedia('(min-width: 900px)');
        mql.addEventListener('change', (e) => {
            if (e.matches) {
                menuToggle.setAttribute('aria-expanded', 'false');
                mainNav.classList.remove('is-open');
            }
        });
    }

    // 2. Pannello live (mobile)

    const liveBtn = document.querySelector('.nav-live-btn');
    const livePanel = document.querySelector('#header-live-panel');
    const liveCloseBtn = document.querySelector('.header-live__close');
    let savedScrollY = 0;

    const setLiveOpen = (open) => {
        if (!livePanel || !liveBtn) return;
        const wasOpen = livePanel.classList.contains('is-open');
        if (open === wasOpen) return;

        livePanel.classList.toggle('is-open', open);
        liveBtn.setAttribute('aria-expanded', String(open));

        if (open) {
            savedScrollY = window.scrollY || window.pageYOffset || 0;
            window.scrollTo(0, 0);
            document.documentElement.classList.add('has-live-open');
            document.body.classList.add('has-live-open');
        } else {
            document.documentElement.classList.remove('has-live-open');
            document.body.classList.remove('has-live-open');
            window.scrollTo(0, savedScrollY);
        }
    };

    if (liveBtn && livePanel) {
        liveBtn.addEventListener('click', () => setLiveOpen(!livePanel.classList.contains('is-open')));
    }
    if (liveCloseBtn) {
        liveCloseBtn.addEventListener('click', () => setLiveOpen(false));
    }

    // chiudi il pannello live se si passa a desktop
    const desktopMql = window.matchMedia('(min-width: 900px)');
    desktopMql.addEventListener('change', (e) => { if (e.matches) setLiveOpen(false); });

    // 3. Header: ombra allo scroll

    let ticking = false;
    const onScroll = () => {
        document.body.classList.toggle('is-scrolled', window.scrollY > 8);
        ticking = false;
    };
    window.addEventListener('scroll', () => {
        if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
    }, {passive: true});

    // 4. Live: tooltip orario relativo

    document.querySelectorAll('.header-live__list time, .lead-live__updates time').forEach((t) => {
        const dt = t.getAttribute('datetime');
        if (!dt) return;
        const parsed = new Date(dt);
        if (Number.isNaN(parsed.getTime())) return;
        if (/^\d{1,2}:\d{2}$/.test(t.textContent.trim())) {
            t.title = parsed.toLocaleString('fr-FR');
        }
    });

    // 5. Smooth scroll per skip-link e ancore

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
        a.addEventListener('click', (e) => {
            const href = a.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({behavior: 'smooth', block: 'start'});
                target.setAttribute('tabindex', '-1');
                target.focus({preventScroll: true});
            }
        });
    });

})();
