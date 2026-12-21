// Common keyboard and touch controls for the clinic gallery and broadcast pages.
(() => {
    const byId = id => document.getElementById(id);
    const reduced = matchMedia('(prefers-reduced-motion:reduce)');
    for (const name of ['gallery', 'broadcast']) {
        const rail = byId(name + 'Slider');
        if (!rail) continue;
        function move(step) {
            const distance = rail.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).gap);
            const max = rail.scrollWidth - rail.clientWidth;
            let left = rail.scrollLeft + step * distance;
            if (step > 0 && rail.scrollLeft >= max - 6) left = 0;
            if (step < 0 && rail.scrollLeft <= 6) left = max;
            rail.scrollTo({left, behavior: reduced.matches ? 'auto' : 'smooth'});
        }
        byId(name + 'Prev').addEventListener('click', () => move(-1));
        byId(name + 'Next').addEventListener('click', () => move(1));
    }
    const box = byId('lightbox');
    const video = byId('videoModal');
    const frame = byId('videoFrame');
    const source = byId('videoSource');
    // Large gallery originals are needed only near their actual on-screen position.
    const pending = document.querySelectorAll('[data-slide-src]');
    if (pending.length) {
        function loadSlide(img) {
            img.src = img.dataset.slideSrc;
            img.removeAttribute('data-slide-src');
        }
        const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                loadSlide(entry.target);
                observer.unobserve(entry.target);
            }
        }, {rootMargin: '260px 0px'}) : null;
        pending.forEach(img => {
            img.hidden = false;
            if (observer) observer.observe(img);
            else loadSlide(img);
        });
    }
    const photos = Array.from(document.querySelectorAll('[data-image]'));
    let active, previous, photoIndex;
    const background = document.querySelectorAll('body > header, body > main, body > footer, body > nav, .ss-skip');
    function show(panel, trigger) {
        active = panel;
        previous = trigger;
        background.forEach(el => el.inert = true);
        document.body.classList.add('video-open');
        panel.classList.add('open');
        panel.querySelector('button').focus({preventScroll:true});
    }
    function close() {
        if (!active) return;
        active.classList.remove('open');
        if (active === video) {
            frame.removeAttribute('src');
            source.removeAttribute('href');
            byId('videoModalTitle').textContent = '';
        }
        background.forEach(el => el.inert = false);
        document.body.classList.remove('video-open');
        active = null;
        previous.focus({preventScroll:true});
    }
    function photo(index) {
        photoIndex = (index + photos.length) % photos.length;
        const {image, title, description} = photos[photoIndex].dataset;
        byId('lightboxImage').alt = title;
        byId('lightboxImage').src = image;
        byId('lightboxTitle').textContent = title;
        byId('lightboxDescription').textContent = description || '';
    }
    for (const button of document.querySelectorAll('[data-video-id]')) {
        button.addEventListener('click', () => {
            const {videoId, videoTitle} = button.dataset;
            source.href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(videoId);
            frame.src = 'https://www.youtube.com/embed/' + encodeURIComponent(videoId) + '?autoplay=1&rel=0';
            byId('videoModalTitle').textContent = frame.title = videoTitle || '방송 건강상식 영상';
            show(video, button);
        });
    }
    photos.forEach((item, index) => {
        item.addEventListener('click', () => { photo(index); show(box, item); });
        item.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                item.click();
            }
        });
    });
    byId('videoClose').addEventListener('click', close);
    byId('lightboxClose')?.addEventListener('click', close);
    byId('lightboxPrev')?.addEventListener('click', () => photo(photoIndex - 1));
    byId('lightboxNext')?.addEventListener('click', () => photo(photoIndex + 1));
    if (box) {
        let start;
        box.addEventListener('touchstart', e => {start = e.touches[0];}, {passive:true});
        box.addEventListener('touchend', e => {
            if (!start) return;
            const dx = e.changedTouches[0].clientX - start.clientX;
            const dy = e.changedTouches[0].clientY - start.clientY;
            if (Math.abs(dx) > Math.max(42, Math.abs(dy))) photo(photoIndex + (dx < 0 ? 1 : -1));
            start = null;
        }, {passive:true});
    }
    document.addEventListener('click', e => { if (e.target === active) close(); });
    document.addEventListener('keydown', e => {
        if (!active) return;
        if (e.key === 'Escape') close();
        if (active === box && e.key === 'ArrowLeft') photo(photoIndex - 1);
        if (active === box && e.key === 'ArrowRight') photo(photoIndex + 1);
        if (e.key === 'Tab' && active) {
            const controls = active.querySelectorAll('button, iframe, a[href]');
            const start = controls[0], end = controls[controls.length - 1];
            if (e.shiftKey && document.activeElement === start) { e.preventDefault(); end.focus(); }
            if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); start.focus(); }
        }
    });
})();
