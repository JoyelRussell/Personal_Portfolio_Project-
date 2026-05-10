/* ── Mobile menu ── */
const ham = document.getElementById('ham');
const mobMenu = document.getElementById('mob-menu');
const mobClose = document.getElementById('mob-close');

function openMenu() {
    mobMenu.classList.add('open');
    ham.classList.add('active');
    ham.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
}
function closeMenu() {
    mobMenu.classList.remove('open');
    ham.classList.remove('active');
    ham.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
}

ham.addEventListener('click', openMenu);
mobClose.addEventListener('click', closeMenu);
document.querySelectorAll('.mob-link').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

/* ── Scroll fade-up ── */
const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08 });
document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));