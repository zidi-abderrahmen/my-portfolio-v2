/* Custom cursor logic */
const cur     = document.getElementById('cur');
const curRing = document.getElementById('cur-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cur.style.cssText = `left:${mx-4}px;top:${my-4}px`;
});

(function tick() {
    rx += (mx - rx) * .11;
    ry += (my - ry) * .11;
    curRing.style.left = rx - 16 + 'px';
    curRing.style.top  = ry - 16 + 'px';
    requestAnimationFrame(tick);
})();

/* Navigation scroll effect */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () =>
    nav.classList.toggle('scrolled', scrollY > 50), { passive: true }
);

/* Scroll reveal effect */
const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
    if (entry.isIntersecting) {
        entry.target.classList.add('on');
        io.unobserve(entry.target);
    }
    });
}, { threshold: .12 });

document.querySelectorAll('.r').forEach(el => io.observe(el));

/* Active navigation link highlighting */
const sections = document.querySelectorAll('section[id], header');
const links    = document.querySelectorAll('.nav-links a');

const sio = new IntersectionObserver(entries => {
    entries.forEach(entry => {
    if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(l => {
        l.style.color = l.getAttribute('href') === `#${id}`
            ? 'var(--accent)' : '';
        });
    }
    });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sio.observe(s));

/* Smooth section entry */
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(a.getAttribute('href'))
        ?.scrollIntoView({ behavior: 'smooth' });
    });
});