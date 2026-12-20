/**
 * Main Application Script for Chitwan Barista Academy
 */
document.addEventListener("DOMContentLoaded", () => {
    // 1. Scroll-triggered Reveal Animations (.fade-in-up)
    initScrollObserver();

    // 2. Highlight Active Page Link in Navigation
    initActiveNavLinks();

    // 4. Google review carousel
    initReviewCarousel();
});

/**
 * Initializes IntersectionObserver for fade-in scroll animations
 */
function initScrollObserver() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up').forEach((el) => {
        observer.observe(el);
    });
}

/**
 * Automatically sets active state on current navigation link
 */
function initActiveNavLinks() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a[href]');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;

        const linkPath = href.split('/').pop();
        if (
            linkPath === currentPath ||
            (currentPath === '' && linkPath === 'index.html') ||
            (currentPath === 'explore-courses.html' && linkPath === 'courses.html')
        ) {
            link.classList.add('text-primary', 'font-bold', 'border-b-2', 'border-primary');
            link.classList.remove('text-on-surface-variant');
        }
    });
}

function initReviewCarousel() {
    const slides = [...document.querySelectorAll('[data-review-slide]')];
    const thumbs = [...document.querySelectorAll('[data-review-thumb]')];
    const previous = document.querySelector('[data-review-prev]');
    const next = document.querySelector('[data-review-next]');

    if (!slides.length || !previous || !next) return;

    let currentIndex = 0;

    function showReview(index) {
        currentIndex = (index + slides.length) % slides.length;
        slides.forEach((slide, slideIndex) => {
            slide.classList.toggle('hidden', slideIndex !== currentIndex);
            slide.classList.toggle('grid', slideIndex === currentIndex);
        });
        thumbs.forEach((thumb, thumbIndex) => {
            thumb.classList.toggle('border-primary', thumbIndex === currentIndex);
            thumb.classList.toggle('border-transparent', thumbIndex !== currentIndex);
        });
    }

    previous.addEventListener('click', () => showReview(currentIndex - 1));
    next.addEventListener('click', () => showReview(currentIndex + 1));
    thumbs.forEach((thumb, thumbIndex) => {
        thumb.addEventListener('click', () => showReview(thumbIndex));
    });
}
