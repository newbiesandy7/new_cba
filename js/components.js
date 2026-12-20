/**
 * Modular Component Loader & Manager for Chitwan Barista Academy
 * Enables reusable Navbar, Footer, and Modals across all pages.
 * Works seamlessly both offline (file:///) and hosted (http:// / https://).
 */

const CBA_TEMPLATES = {
    navbar: `
    <nav class="cba-site-nav bg-crema-white/95 backdrop-blur-md fixed top-0 w-full z-50 border-b border-outline-variant/30 transition-all duration-300">
        <div class="cba-nav-inner flex justify-between items-center h-20 px-margin-desktop max-w-7xl mx-auto max-md:px-margin-mobile">
            <!-- Brand Logo & Name (Clean, Borderless, No Box) -->
            <a href="index.html" class="flex items-center gap-3.5 group text-primary hover:opacity-95 transition-opacity">
                <img alt="Chitwan Barista Academy Logo"
                    class="cba-nav-logo h-12 w-12 object-contain transition-transform group-hover:scale-105 duration-300 drop-shadow-sm"
                    src="assets/cba-logo.png" />
                <div class="flex flex-col">
                    <span class="cba-nav-brand-name font-headline-md text-[20px] md:text-[22px] font-extrabold tracking-tight text-primary leading-tight">
                        Chitwan Barista Academy
                    </span>
                    <span class="font-label-caps text-[9.5px] tracking-[0.2em] text-on-surface-variant font-semibold uppercase">
                        Premier Academy &bull; Bharatpur
                    </span>
                </div>
            </a>

            <!-- Desktop Navigation Links -->
            <div class="nav-desktop gap-1 items-center">
                <a class="nav-link font-label-caps text-[13px] font-semibold text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container-low px-3.5 py-2 rounded"
                    href="index.html">Home</a>
                <a class="nav-link font-label-caps text-[13px] font-semibold text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container-low px-3.5 py-2 rounded"
                    href="courses.html">Programs</a>
                <a class="nav-link font-label-caps text-[13px] font-semibold text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container-low px-3.5 py-2 rounded"
                    href="about.html">About Us</a>
                <a class="nav-link font-label-caps text-[13px] font-semibold text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container-low px-3.5 py-2 rounded"
                    href="equipment.html">Equipment</a>
                <a class="nav-link font-label-caps text-[13px] font-semibold text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container-low px-3.5 py-2 rounded"
                    href="coffee.html">Coffee</a>
                <a class="nav-link font-label-caps text-[13px] font-semibold text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container-low px-3.5 py-2 rounded"
                    href="visit_contact.html">Visit & Contact</a>
                <button data-open-modal="enroll"
                    class="bg-primary text-white font-label-caps text-[13px] font-bold px-5 py-2.5 rounded hover:bg-primary-container transition-all shadow hover:shadow-md ml-3">
                    Enroll Now
                </button>
            </div>

            <!-- Mobile Menu Toggle Button -->
            <div class="nav-menu-toggle">
                <button data-mobile-menu-toggle class="p-2 text-primary focus:outline-none flex items-center justify-center" aria-label="Toggle navigation menu">
                    <span class="material-symbols-outlined text-[32px]">menu</span>
                </button>
            </div>
        </div>

        <!-- Mobile Dropdown Menu -->
        <div id="mobile-menu" class="nav-mobile-menu hidden flex-col bg-crema-white/98 border-b border-outline-variant/30 px-6 py-4 space-y-2 shadow-lg">
            <a href="index.html" class="nav-link-mobile font-label-caps text-[13px] font-bold text-on-surface-variant hover:text-primary py-2.5 border-b border-outline-variant/20 block">Home</a>
            <a href="courses.html" class="nav-link-mobile font-label-caps text-[13px] font-bold text-on-surface-variant hover:text-primary py-2.5 border-b border-outline-variant/20 block">Programs</a>
            <a href="about.html" class="nav-link-mobile font-label-caps text-[13px] font-bold text-on-surface-variant hover:text-primary py-2.5 border-b border-outline-variant/20 block">About Us</a>
            <a href="equipment.html" class="nav-link-mobile font-label-caps text-[13px] font-bold text-on-surface-variant hover:text-primary py-2.5 border-b border-outline-variant/20 block">Equipment</a>
            <a href="coffee.html" class="nav-link-mobile font-label-caps text-[13px] font-bold text-on-surface-variant hover:text-primary py-2.5 border-b border-outline-variant/20 block">Coffee</a>
            <a href="visit_contact.html" class="nav-link-mobile font-label-caps text-[13px] font-bold text-on-surface-variant hover:text-primary py-2.5 block">Visit & Contact</a>
            <button data-open-modal="enroll" class="w-full bg-primary text-white font-label-caps font-bold py-3 rounded hover:bg-primary-container transition-colors text-center mt-2 shadow">
                Enroll Now
            </button>
        </div>
    </nav>
    `,

    footer: `
    <footer class="w-full py-section-gap bg-espresso-black border-t border-roasted-bean text-crema-white">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-content-gap max-md:gap-6 px-margin-desktop max-w-7xl mx-auto max-md:px-margin-mobile">
            <div class="md:col-span-4">
                <div class="font-headline-md text-[20px] font-bold text-crema-white flex items-center gap-3 mb-4">
                    <img alt="Chitwan Barista Academy Logo" class="h-10 w-10 object-contain drop-shadow"
                        src="assets/cba-logo.png" />
                    <span>Chitwan Barista Academy</span>
                </div>
                <p class="font-body-md text-surface-variant/80 mb-6 max-md:mb-3 max-w-sm leading-relaxed text-[15px]">
                    Rooted in our origins, we believe as we grow, our community grows with us. House of Champs.
                </p>
                <div class="font-body-md text-surface-variant/60 text-[14px]">
                    &copy; 2024–2026 Chitwan Barista Academy. All rights reserved.
                </div>
            </div>
            <div class="md:col-span-4 flex flex-col max-md:flex-row max-md:flex-wrap gap-3 max-md:gap-x-5 max-md:gap-y-2">
                <h4 class="font-label-caps text-[12px] font-bold text-latte-gold mb-2 max-md:mb-0 max-md:w-full tracking-widest uppercase">QUICK LINKS</h4>
                <a href="index.html"
                    class="font-body-md text-[15px] text-surface-variant hover:text-crema-white transition-colors w-fit">Home</a>
                <a href="courses.html"
                    class="font-body-md text-[15px] text-surface-variant hover:text-crema-white transition-colors w-fit">Explore Courses</a>
                <a href="about.html"
                    class="font-body-md text-[15px] text-surface-variant hover:text-crema-white transition-colors w-fit">About Academy</a>
                <a href="equipment.html"
                    class="font-body-md text-[15px] text-surface-variant hover:text-crema-white transition-colors w-fit">Equipment & Lab</a>
                <a href="visit_contact.html"
                    class="font-body-md text-[15px] text-surface-variant hover:text-crema-white transition-colors w-fit">Visit & Contact</a>
            </div>
            <div class="md:col-span-4 flex flex-col gap-3">
                <h4 class="font-label-caps text-[12px] font-bold text-latte-gold mb-2 tracking-widest uppercase">CONNECT WITH US</h4>
                <a href="https://maps.app.goo.gl/sW4iKzM5RqnSDjni7" target="_blank" rel="noopener noreferrer"
                    class="font-body-md text-[15px] text-surface-variant hover:text-latte-gold transition-colors inline-flex items-start gap-2 group">
                    <span class="material-symbols-outlined text-[18px] mt-0.5 text-latte-gold/70 group-hover:text-latte-gold">location_on</span>
                    <span>Bharatpur-10, Indreni Chowk, Chitwan, Nepal</span>
                </a>
                <div class="mt-2 pt-4 border-t border-roasted-bean/60 space-y-1.5">
                    <p class="font-label-code text-[13px] text-surface-variant/80 flex items-center gap-2">
                        <span class="material-symbols-outlined text-[16px] text-latte-gold/70">mail</span>
                        <a href="mailto:infochitwanbarista@gmail.com" class="hover:text-latte-gold transition-colors">infochitwanbarista@gmail.com</a>
                    </p>
                    <p class="font-label-code text-[13px] text-surface-variant/80 flex items-center gap-2">
                        <span class="material-symbols-outlined text-[16px] text-latte-gold/70">call</span>
                        <a href="tel:+9779855071348" class="hover:text-latte-gold transition-colors">+977 9855071348</a>
                    </p>
                    <p class="font-label-code text-[13px] text-surface-variant/80 flex items-center gap-2 pl-[24px]">
                        <a href="tel:+9779820244441" class="hover:text-latte-gold transition-colors">+977 9820244441</a>
                    </p>
                </div>
                <div class="flex items-center gap-3 pt-2" aria-label="Social media links">
                    <a href="https://www.instagram.com/chitwan_barista_academy/" target="_blank" rel="noopener noreferrer"
                        class="w-9 h-9 rounded-full border border-roasted-bean/70 flex items-center justify-center text-surface-variant hover:border-latte-gold hover:text-latte-gold transition-colors"
                        aria-label="Instagram">
                        <svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true"><path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-2.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z"/></svg>
                    </a>
                    <a href="https://www.facebook.com/profile.php?id=100087753195515" target="_blank" rel="noopener noreferrer"
                        class="w-9 h-9 rounded-full border border-roasted-bean/70 flex items-center justify-center text-surface-variant hover:border-latte-gold hover:text-latte-gold transition-colors"
                        aria-label="Facebook">
                        <svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true"><path d="M13.5 22v-8h2.8l.4-3H13.5V9.1c0-.9.3-1.6 1.7-1.6h1.8V4.8c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5V11H7.1v3H10v8h3.5Z"/></svg>
                    </a>
                    <a href="https://www.tiktok.com/@the.pitcher.house" target="_blank" rel="noopener noreferrer"
                        class="w-9 h-9 rounded-full border border-roasted-bean/70 flex items-center justify-center text-crema-white hover:border-latte-gold hover:text-latte-gold transition-colors"
                        aria-label="TikTok">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" class="w-5 h-5 fill-current" aria-hidden="true">
                            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-2.31-2.83V9.34a6.36 6.36 0 1 0 5.76 6.33V9.02a8.16 8.16 0 0 0 4.77 1.52V7.11a4.86 4.86 0 0 1-1-.42Z"/>
                        </svg>
                    </a>
                    <a href="https://www.youtube.com/@baristaacademy2022" target="_blank" rel="noopener noreferrer"
                        class="w-9 h-9 rounded-full border border-roasted-bean/70 flex items-center justify-center text-crema-white hover:border-latte-gold hover:text-latte-gold transition-colors"
                        aria-label="YouTube">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" class="w-5 h-5 fill-current" aria-hidden="true">
                            <path d="M23.5 6.18a3 3 0 0 0-2.11-2.12C19.53 3.58 12 3.58 12 3.58s-7.53 0-9.39.48A3 3 0 0 0 .5 6.18 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.82 3 3 0 0 0 2.11 2.12c1.86.48 9.39.48 9.39.48s7.53 0 9.39-.48a3 3 0 0 0 2.11-2.12A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.82ZM9.6 15.6V8.4l6.27 3.6-6.27 3.6Z"/>
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    </footer>
    `,

    'enroll-modal': `
    <div id="enroll-modal" class="fixed inset-0 z-[100] hidden items-center justify-center modal-backdrop p-4">
        <div class="bg-crema-white max-w-lg w-full rounded-lg shadow-2xl border border-outline-variant/40 overflow-hidden relative">
            <div class="bg-espresso-black text-crema-white p-6 flex justify-between items-center border-b border-roasted-bean">
                <div>
                    <span class="font-label-caps text-[11px] font-bold text-latte-gold uppercase tracking-widest">
                        Chitwan Barista Academy
                    </span>
                    <h3 class="font-headline-md font-bold text-[20px] text-crema-white mt-0.5">
                        Enrollment Application
                    </h3>
                </div>
                <button data-close-modal class="text-surface-variant hover:text-crema-white transition-colors p-1 rounded hover:bg-white/10" aria-label="Close modal">
                    <span class="material-symbols-outlined text-[24px]">close</span>
                </button>
            </div>
            <form class="p-6 space-y-4" id="universal-enrollment-form">
                <div>
                    <label class="block font-label-caps text-[11px] font-semibold text-on-surface-variant mb-1 tracking-wider">
                        FULL NAME *
                    </label>
                    <input type="text" name="name" required autocomplete="name" placeholder="e.g. Sujan Sharma"
                        class="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant/50 rounded focus:outline-none focus:border-primary text-espresso-black font-body-md text-[15px]" />
                </div>
                <div>
                    <label class="block font-label-caps text-[11px] font-semibold text-on-surface-variant mb-1 tracking-wider">
                        EMAIL ADDRESS *
                    </label>
                    <input type="email" name="email" required autocomplete="email" placeholder="name@example.com"
                        class="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant/50 rounded focus:outline-none focus:border-primary text-espresso-black font-body-md text-[15px]" />
                </div>
                <div>
                    <label class="block font-label-caps text-[11px] font-semibold text-on-surface-variant mb-1 tracking-wider">
                        PHONE / WHATSAPP NUMBER *
                    </label>
                    <input type="tel" name="phone" required autocomplete="tel" placeholder="+977 9800000000"
                        class="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant/50 rounded focus:outline-none focus:border-primary text-espresso-black font-body-md text-[15px]" />
                </div>
                <div>
                    <label class="block font-label-caps text-[11px] font-semibold text-on-surface-variant mb-1 tracking-wider">
                        SELECT PROGRAM *
                    </label>
                    <select name="course" id="modal-course-select"
                        class="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant/50 rounded focus:outline-none focus:border-primary text-espresso-black font-body-md text-[15px]">
                        <option value="Basic Course">Basic Course (45 Days)</option>
                        <option value="Crash Course">Crash Course (10 Days)</option>
                        <option value="Latte Art Course">Latte Art Course (15 Days)</option>
                    </select>
                </div>
                <div>
                    <label class="block font-label-caps text-[11px] font-semibold text-on-surface-variant mb-1 tracking-wider">
                        MESSAGE / PREFERRED START DATE (OPTIONAL)
                    </label>
                    <textarea name="message" rows="3" placeholder="Tell us your goals or preferred schedule..."
                        class="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant/50 rounded focus:outline-none focus:border-primary text-espresso-black font-body-md text-[15px]"></textarea>
                </div>
                <p class="flex items-center gap-1.5 font-body-md text-[12px] text-on-surface-variant">
                    <span class="material-symbols-outlined text-[16px] text-[#25D366]">chat</span>
                    Opens WhatsApp with your details filled in. Just press Send.
                </p>
                <div class="pt-2 flex justify-end gap-3">
                    <button type="button" data-close-modal
                        class="px-5 py-2.5 border border-outline-variant/50 rounded text-on-surface-variant hover:bg-surface-container-low transition-colors font-body-md text-[15px]">
                        Cancel
                    </button>
                    <button type="submit"
                        class="px-6 py-2.5 bg-primary text-white rounded hover:bg-primary-container transition-colors font-body-md font-bold text-[15px] shadow">
                        Send via WhatsApp
                    </button>
                </div>
            </form>
        </div>
    </div>
    `
};

/**
 * Injects modular components into placeholders: <div data-component="navbar"></div>
 */
async function loadComponents() {
    const placeholders = document.querySelectorAll('[data-component]');

    for (const el of placeholders) {
        const componentName = el.getAttribute('data-component');
        let html = CBA_TEMPLATES[componentName] || '';

        // If running over HTTP/HTTPS, attempt to fetch the separate component file if preferred
        if (window.location.protocol.startsWith('http')) {
            try {
                const res = await fetch(`components/${componentName}.html`);
                if (res.ok) {
                    html = await res.text();
                }
            } catch (err) {
                // Silently fallback to CBA_TEMPLATES
            }
        }

        el.outerHTML = html;
    }

    // Initialize interactive behaviors after DOM injection
    highlightActiveNav();
    bindMobileMenu();
    bindModals();
    bindTourForm();
}

/**
 * Highlights active page link in top navigation
 */
function highlightActiveNav() {
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';

    document.querySelectorAll('nav a.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (!href) return;
        const linkFile = href.split('/').pop();

        if (
            linkFile === currentFile ||
            (currentFile === '' && linkFile === 'index.html') ||
            (currentFile === 'explore-courses.html' && linkFile === 'courses.html')
        ) {
            link.classList.add('text-primary', 'font-bold', 'border-b-2', 'border-primary');
            link.classList.remove('text-on-surface-variant');
        }
    });

    document.querySelectorAll('#mobile-menu a.nav-link-mobile').forEach(link => {
        const href = link.getAttribute('href');
        if (!href) return;
        const linkFile = href.split('/').pop();

        if (linkFile === currentFile || (currentFile === '' && linkFile === 'index.html')) {
            link.classList.add('text-primary', 'font-black');
            link.classList.remove('text-on-surface-variant');
        }
    });
}

/**
 * Handles Mobile Menu Toggle
 */
function bindMobileMenu() {
    const toggleBtns = document.querySelectorAll('[data-mobile-menu-toggle]');
    const mobileMenu = document.getElementById('mobile-menu');

    if (!toggleBtns.length || !mobileMenu) return;

    toggleBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileMenu.classList.toggle('hidden');
            mobileMenu.classList.toggle('flex');
        });
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (mobileMenu && !mobileMenu.contains(e.target) && !e.target.closest('[data-mobile-menu-toggle]')) {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('flex');
        }
    });
}

/**
 * Universal Modal Logic with Course Auto-Selection and Toast Feedback
 */
function bindModals() {
    const modal = document.getElementById('enroll-modal');
    if (!modal) return;

    const openBtns = document.querySelectorAll('[data-open-modal="enroll"]');
    const closeBtns = modal.querySelectorAll('[data-close-modal]');
    const courseSelect = modal.querySelector('#modal-course-select');
    const form = modal.querySelector('#universal-enrollment-form') || modal.querySelector('form');

    openBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const courseName = btn.getAttribute('data-course-name');
            if (courseName && courseSelect) {
                // Auto-select course if matching option exists
                for (let option of courseSelect.options) {
                    if (option.value.toLowerCase().includes(courseName.toLowerCase()) ||
                        courseName.toLowerCase().includes(option.value.toLowerCase())) {
                        courseSelect.value = option.value;
                        break;
                    }
                }
            }
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        });
    });

    const closeModal = () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
    };

    closeBtns.forEach(btn => btn.addEventListener('click', closeModal));

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = new FormData(form);
            const url = sendToWhatsApp("Hello Chitwan Barista Academy! I would like to enroll.", [
                ['Name', data.get('name')],
                ['Phone / WhatsApp', data.get('phone')],
                ['Email', data.get('email')],
                ['Course', data.get('course')],
                ['Message', data.get('message')]
            ]);
            closeModal();
            showEnrollmentToast(url);
            form.reset();
        });
    }
}

/**
 * WhatsApp hand-off: forms open a chat with the academy, details pre-filled.
 */
const CBA_WHATSAPP_NUMBER = '9779855071348';

function buildWhatsAppUrl(intro, fields) {
    const lines = fields
        .filter(([, value]) => value && String(value).trim())
        .map(([label, value]) => `*${label}:* ${String(value).trim()}`);
    const text = `${intro}\n\n${lines.join('\n')}`;
    return `https://wa.me/${CBA_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** Opens WhatsApp (app on phones, WhatsApp Web on computers) and returns the link. */
function sendToWhatsApp(intro, fields) {
    const url = buildWhatsAppUrl(intro, fields);
    const win = window.open(url, '_blank');
    if (!win) window.location.href = url; // pop-up blocked: open in this tab
    return url;
}

/**
 * "Book a Campus Tour" form on the Visit & Contact page
 */
function bindTourForm() {
    const form = document.getElementById('tour-request-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const url = sendToWhatsApp("Hello Chitwan Barista Academy! I would like to book a campus tour.", [
            ['Name', data.get('name')],
            ['Phone', data.get('phone')],
            ['Email', data.get('email')],
            ['Preferred visit date', data.get('date')],
            ['Message', data.get('message')]
        ]);
        showEnrollmentToast(url, 'Almost done!');
        form.reset();
    });
}

/**
 * Toast shown after a form hands off to WhatsApp, with a link in case WhatsApp did not open
 */
function showEnrollmentToast(whatsappUrl, title = 'Almost done!') {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-6 right-6 left-6 sm:left-auto sm:max-w-sm z-[200] bg-primary text-crema-white px-6 py-4 rounded-lg shadow-2xl border border-latte-gold/30 flex items-start gap-3 transition-all duration-500 translate-y-8 opacity-0';
    toast.setAttribute('role', 'status');
    toast.innerHTML = `
        <span class="material-symbols-outlined text-latte-gold text-[28px]">chat</span>
        <div>
            <h4 class="font-headline-md font-bold text-[16px]">${title}</h4>
            <p class="font-body-md text-[13px] text-crema-white/90">Press <strong>Send</strong> in WhatsApp so we receive your details. We reply within 24 hours.</p>
            <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="inline-block mt-2 font-body-md font-bold text-[13px] text-latte-gold underline underline-offset-2">WhatsApp didn't open? Tap here</a>
        </div>
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.remove('translate-y-8', 'opacity-0');
    }, 50);

    setTimeout(() => {
        toast.classList.add('translate-y-8', 'opacity-0');
        setTimeout(() => toast.remove(), 500);
    }, 9000);
}

// Auto-run on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadComponents);
} else {
    loadComponents();
}
