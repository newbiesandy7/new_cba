/**
 * Main Application Script for Chitwan Barista Academy
 */
document.addEventListener("DOMContentLoaded", () => {
    // 1. Scroll-triggered Reveal Animations (.fade-in-up)
    initScrollObserver();

    // 2. Highlight Active Page Link in Navigation
    initActiveNavLinks();

    // 3. Mobile Navigation Menu Drawer Toggle
    initMobileMenu();

    // 4. Universal Enrollment & Contact Modal Handler
    initEnrollmentModal();

    // 5. Student review carousel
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

/**
 * Mobile Navigation Drawer Toggle Handler
 */
function initMobileMenu() {
    const toggleBtns = document.querySelectorAll('[data-mobile-menu-toggle]');
    const mobileMenu = document.getElementById('mobile-menu');

    if (!toggleBtns.length || !mobileMenu) return;

    toggleBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isHidden = mobileMenu.classList.contains('hidden');
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
                mobileMenu.classList.add('flex');
            } else {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('flex');
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (mobileMenu && !mobileMenu.contains(e.target) && !e.target.closest('[data-mobile-menu-toggle]')) {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('flex');
        }
    });
}

/**
 * Global Enrollment Modal and Toast Notification System
 */
function initEnrollmentModal() {
    const openBtns = document.querySelectorAll('[data-open-modal], .btn-enroll');
    const modal = document.getElementById('enroll-modal');
    if (!modal) return;

    const closeBtns = modal.querySelectorAll('[data-close-modal]');
    const form = modal.querySelector('form');

    openBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const courseName = btn.getAttribute('data-course-name') || '';
            const courseSelect = modal.querySelector('select[name="course"]');
            if (courseSelect && courseName) {
                courseSelect.value = courseName;
            }
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        });
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = '';
        });
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = '';
        }
    });

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = '';
            showToast('Enrollment Application Received! We will contact you within 24 hours.');
            form.reset();
        });
    }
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

/**
 * Toast Notification Utility
 */
function showToast(message) {
    let toast = document.getElementById('global-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'global-toast';
        toast.className = 'fixed bottom-6 right-6 z-50 bg-espresso-black text-crema-white px-6 py-4 rounded shadow-xl border border-latte-gold flex items-center gap-3 transition-all duration-300 transform translate-y-10 opacity-0';
        document.body.appendChild(toast);
    }

    toast.innerHTML = `<span class="material-symbols-outlined text-latte-gold">check_circle</span><span>${message}</span>`;
    
    // Animate in
    setTimeout(() => {
        toast.classList.remove('translate-y-10', 'opacity-0');
    }, 10);

    // Animate out after 4 seconds
    setTimeout(() => {
        toast.classList.add('translate-y-10', 'opacity-0');
    }, 4000);
}
