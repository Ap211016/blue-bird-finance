'use strict';

// Initialize AOS
AOS.init({ duration: 800, once: true, offset: 100 });

// GSAP
gsap.registerPlugin(ScrollTrigger);
gsap.to('.gradient-orb', {
    scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 1 },
    y: 100, scale: 1.2, opacity: 0.3
});

// Custom Cursor
const cursor = document.querySelector('.custom-cursor');
const cursorFollower = document.querySelector('.cursor-follower');
if (cursor && cursorFollower && window.innerWidth > 1024) {
    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
        gsap.to(cursorFollower, { x: e.clientX, y: e.clientY, duration: 0.5, ease: 'power2.out' });
    });
    document.querySelectorAll('a, button, .service-card').forEach(el => {
        el.addEventListener('mouseenter', () => gsap.to(cursorFollower, { width: 60, height: 60, opacity: 0.2, duration: 0.3 }));
        el.addEventListener('mouseleave', () => gsap.to(cursorFollower, { width: 40, height: 40, opacity: 0.4, duration: 0.3 }));
    });
}

// Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveNavLink();
});

// Mobile menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger?.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    hamburger.classList.toggle('active');
});
document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        hamburger.classList.remove('active');
    });
});

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle?.querySelector('i');
const htmlElement = document.documentElement;
const savedTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', savedTheme);
if (themeIcon) themeIcon.className = savedTheme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
themeToggle?.addEventListener('click', () => {
    const newTheme = htmlElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    if (themeIcon) themeIcon.className = newTheme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#home') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        }
    });
});

// Active nav link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
        if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${section.id}`);
            });
        }
    });
}

// Counter animation
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const target = parseInt(entry.target.getAttribute('data-target'));
            let count = 0;
            const timer = setInterval(() => {
                count += target / 125;
                if (count >= target) {
                    entry.target.textContent = target + (target === 100 ? '%' : '+');
                    clearInterval(timer);
                } else {
                    entry.target.textContent = Math.floor(count) + (target === 100 ? '%' : '+');
                }
            }, 16);
        }
    });
}, { threshold: 0.5 });
counters.forEach(counter => counterObserver.observe(counter));

// Market data
function fetchMarketData() {
    const mock = {
        sensex: { price: '75,234.12', change: '+0.45%', positive: true },
        nifty: { price: '22,845.67', change: '+0.38%', positive: true },
        usdinr: { price: '83.45', change: '-0.12%', positive: false }
    };
    document.getElementById('sensex').textContent = mock.sensex.price;
    document.getElementById('sensexChange').textContent = mock.sensex.change;
    document.getElementById('nifty').textContent = mock.nifty.price;
    document.getElementById('niftyChange').textContent = mock.nifty.change;
    document.getElementById('usdinr').textContent = mock.usdinr.price;
    document.getElementById('usdinrChange').textContent = mock.usdinr.change;
    document.getElementById('marketUpdateTime').textContent = 'just now';
}
fetchMarketData();
setInterval(fetchMarketData, 60000);

// Form success
const form = document.querySelector('form[name="contact"]');
const successDiv = document.getElementById('formSuccess');
form?.addEventListener('submit', (e) => {
    setTimeout(() => {
        successDiv?.classList.remove('hidden');
        form.reset();
        setTimeout(() => successDiv?.classList.add('hidden'), 5000);
    }, 1000);
});

// Parallax orbs
document.addEventListener('mousemove', (e) => {
    document.querySelectorAll('.gradient-orb').forEach((orb, i) => {
        const speed = 20 + i * 10;
        gsap.to(orb, {
            x: (e.clientX / window.innerWidth - 0.5) * speed,
            y: (e.clientY / window.innerHeight - 0.5) * speed,
            duration: 1
        });
    });
});

// Floating cards hover
document.querySelectorAll('.floating-card-side').forEach(card => {
    card.addEventListener('mouseenter', () => gsap.to(card, { scale: 1.05, boxShadow: '0 8px 40px rgba(59,130,246,0.3)', duration: 0.3 }));
    card.addEventListener('mouseleave', () => gsap.to(card, { scale: 1, boxShadow: '0 4px 20px rgba(0,0,0,0.4)', duration: 0.3 }));
});

window.addEventListener('load', updateActiveNavLink);