'use strict';

// Initialize AOS
AOS.init({ duration: 800, once: true, offset: 100 });

// GSAP
gsap.registerPlugin(ScrollTrigger);
gsap.to('.gradient-orb', {
    scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 1 },
    y: 100, scale: 1.2, opacity: 0.3
});

// Custom Cursor (only on non-touch)
const cursor = document.querySelector('.custom-cursor');
const cursorFollower = document.querySelector('.cursor-follower');
if (cursor && cursorFollower && !('ontouchstart' in window)) {
    const onMouseMove = (e) => {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
        gsap.to(cursorFollower, { x: e.clientX, y: e.clientY, duration: 0.5, ease: 'power2.out' });
    };
    document.addEventListener('mousemove', onMouseMove);
    
    const hoverElements = document.querySelectorAll('a, button, .service-card');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => gsap.to(cursorFollower, { width: 60, height: 60, opacity: 0.2, duration: 0.3 }));
        el.addEventListener('mouseleave', () => gsap.to(cursorFollower, { width: 40, height: 40, opacity: 0.4, duration: 0.3 }));
    });
}

// Navbar scroll effect
const navbar = document.getElementById('navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        updateActiveNavLink();
    });
}

// Mobile menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
        const expanded = hamburger.getAttribute('aria-expanded') === 'true' ? 'false' : 'true';
        hamburger.setAttribute('aria-expanded', expanded);
        mobileMenu.classList.toggle('hidden');
        hamburger.classList.toggle('active');
    });
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
}

// Theme toggle (dark class on html)
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle?.querySelector('i');
const htmlEl = document.documentElement;

// Set initial theme from localStorage or default dark
const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
    htmlEl.classList.remove('dark');
    if (themeIcon) themeIcon.className = 'fas fa-moon';
} else {
    htmlEl.classList.add('dark');
    if (themeIcon) themeIcon.className = 'fas fa-sun';
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        if (htmlEl.classList.contains('dark')) {
            htmlEl.classList.remove('dark');
            localStorage.setItem('theme', 'light');
            if (themeIcon) themeIcon.className = 'fas fa-moon';
        } else {
            htmlEl.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            if (themeIcon) themeIcon.className = 'fas fa-sun';
        }
    });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '#home') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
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
if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const target = parseInt(entry.target.getAttribute('data-target'));
                let count = 0;
                const timer = setInterval(() => {
                    count += target / 125;
                    if (count >= target) {
                        if (target === 90) {
                            entry.target.textContent = target + '%';
                        } else {
                            entry.target.textContent = target + '+';
                        }
                        clearInterval(timer);
                    } else {
                        entry.target.textContent = Math.floor(count) + (target === 90 ? '%' : '+');
                    }
                }, 16);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(counter => counterObserver.observe(counter));
}

// Market data (with null checks)
function fetchMarketData() {
    const sensex = document.getElementById('sensex');
    const sensexChange = document.getElementById('sensexChange');
    const nifty = document.getElementById('nifty');
    const niftyChange = document.getElementById('niftyChange');
    const usdinr = document.getElementById('usdinr');
    const usdinrChange = document.getElementById('usdinrChange');
    const updateTime = document.getElementById('marketUpdateTime');
    
    if (!sensex || !nifty || !usdinr) return;
    
    const mock = {
        sensex: { price: '75,234.12', change: '+0.45%', positive: true },
        nifty: { price: '22,845.67', change: '+0.38%', positive: true },
        usdinr: { price: '83.45', change: '-0.12%', positive: false }
    };
    
    sensex.textContent = mock.sensex.price;
    sensexChange.textContent = mock.sensex.change;
    sensexChange.className = mock.sensex.positive ? 'text-green-500 text-xs' : 'text-red-500 text-xs';
    
    nifty.textContent = mock.nifty.price;
    niftyChange.textContent = mock.nifty.change;
    niftyChange.className = mock.nifty.positive ? 'text-green-500 text-xs' : 'text-red-500 text-xs';
    
    usdinr.textContent = mock.usdinr.price;
    usdinrChange.textContent = mock.usdinr.change;
    usdinrChange.className = mock.usdinr.positive ? 'text-green-500 text-xs' : 'text-red-500 text-xs';
    
    if (updateTime) updateTime.textContent = 'just now';
}
fetchMarketData();
setInterval(fetchMarketData, 60000);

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
    card.addEventListener('mouseleave', () => gsap.to(card, { scale: 1, boxShadow: '', duration: 0.3 }));
});

window.addEventListener('load', updateActiveNavLink);