/* ── Photo inventory for lightbox navigation ── */
    const allPhotos = [];
    let currentLbIndex = 0;

    function buildPhotoInventory() {
        document.querySelectorAll('.photo-card').forEach((card, i) => {
            const img = card.querySelector('img');
            const caption = card.dataset.caption || '';
            allPhotos.push({ src: img.src, caption });
            card.dataset.lbIndex = i;
        });
        const total = allPhotos.length;
        const el = document.getElementById('photo-total-count');
        if (el) el.textContent = total + ' photos';
    }

    /* ── Lightbox ── */
    function openLightbox(card) {
        currentLbIndex = parseInt(card.dataset.lbIndex);
        renderLightbox();
        document.getElementById('lightbox').classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function renderLightbox() {
        const data = allPhotos[currentLbIndex];
        const img = document.getElementById('lightbox-img');
        img.style.animation = 'none';
        img.src = data.src;
        img.alt = data.caption;
        void img.offsetWidth; // reflow to retrigger animation
        img.style.animation = '';
        document.getElementById('lb-caption').textContent = data.caption;
        document.getElementById('lb-counter').textContent = (currentLbIndex + 1) + ' / ' + allPhotos.length;
    }

    function lbNav(dir) {
        currentLbIndex = (currentLbIndex + dir + allPhotos.length) % allPhotos.length;
        renderLightbox();
    }

    function closeLightbox() {
        document.getElementById('lightbox').classList.remove('open');
        document.body.style.overflow = '';
    }

    document.getElementById('lightbox').addEventListener('click', function(e) {
        if (e.target === this) closeLightbox();
    });

    document.addEventListener('keydown', e => {
        if (!document.getElementById('lightbox').classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') lbNav(1);
        if (e.key === 'ArrowLeft')  lbNav(-1);
    });

    /* ── Entrance animations ── */
    const animObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                animObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('[data-animate]').forEach(el => animObs.observe(el));

    /* ── Active room pill on scroll ── */
    const sections = document.querySelectorAll('.gallery-section');
    const pills    = document.querySelectorAll('.room-pill');

    const sectionObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const room = entry.target.dataset.room;
                pills.forEach(p => {
                    p.classList.toggle('active', p.dataset.target === room);
                });
                // Scroll active pill into view in the pill bar
                const activePill = document.querySelector(`.room-pill[data-target="${room}"]`);
                if (activePill) activePill.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }
        });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach(s => sectionObs.observe(s));

    /* ── Scroll progress bar ── */
    window.addEventListener('scroll', () => {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        const pct   = total > 0 ? (window.scrollY / total) * 100 : 0;
        document.getElementById('progress-bar').style.width = pct + '%';

        // Back to top
        const btn = document.getElementById('backToTop');
        btn.classList.toggle('show', window.scrollY > 400);
    }, { passive: true });

    /* ── Hero parallax ── */
    const heroImg = document.getElementById('hero-img');
    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        if (y < window.innerHeight) heroImg.style.transform = `scale(1.05) translateY(${y * 0.1}px)`;
    }, { passive: true });

    function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

    /* ── Init ── */
    buildPhotoInventory();

for (const el of document.querySelectorAll('[data-ep-action]')) {
 const actions={close:()=>closeLightbox(),prev:()=>lbNav(-1),next:()=>lbNav(1),open:()=>openLightbox(el),top:()=>scrollToTop()};
 const action=actions[el.dataset.epAction]; if(action)el.addEventListener('click',action);
}
