const menuBtn = document.querySelector('#menuBtn');
const nav = document.querySelector('#nav');
menuBtn?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('in'); });
}, {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
