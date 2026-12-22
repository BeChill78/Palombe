const animObs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); animObs.unobserve(e.target); }});
    }, { threshold: 0.1 });
    document.querySelectorAll('[data-animate]').forEach(el => animObs.observe(el));

    const catSections = document.querySelectorAll('.cat-section');
    const catPills    = document.querySelectorAll('.cat-pill');
    const catObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const cat = entry.target.dataset.cat;
                catPills.forEach(p => p.classList.toggle('active', p.dataset.cat === cat));
                const active = document.querySelector(`.cat-pill[data-cat="${cat}"]`);
                if (active) active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }
        });
    }, { rootMargin: '-25% 0px -65% 0px' });
    catSections.forEach(s => catObs.observe(s));

    const nav = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        document.getElementById('progress-bar').style.width = total > 0 ? (window.scrollY / total * 100) + '%' : '0%';
        nav.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    const heroImg = document.getElementById('hero-img');
    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        if (y < window.innerHeight) heroImg.style.transform = `scale(1.05) translateY(${y * 0.1}px)`;
    }, { passive: true });
