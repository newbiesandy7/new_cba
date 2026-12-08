/**
 * Dynamic Photo Gallery & Lightbox Component for Chitwan Barista Academy
 * Reads from data/media.json or built-in media registry.
 * Enables easy addition of new pictures via Cloudinary/ImageKit/CDN URLs.
 */

const CBA_DEFAULT_MEDIA = {
    gallery: [
        {
            id: "gallery-1",
            title: "Commercial Training Station",
            category: "studio",
            categoryLabel: "Studio & Setup",
            url: "assets/DSC01120.JPG",
            caption: "Professional dual-group commercial espresso stations equipped for hands-on student practice."
        },
        {
            id: "gallery-2",
            title: "Espresso Dial-In Foundations",
            category: "training",
            categoryLabel: "Barista Training",
            url: "assets/DSC01067.JPG",
            caption: "Students learning grind calibration, dose distribution, and extraction yield science."
        },
        {
            id: "gallery-3",
            title: "Precision Latte Art Pour",
            category: "latte-art",
            categoryLabel: "Latte Art",
            url: "assets/DSC01115.JPG",
            caption: "Silky microfoam pouring technique for high-contrast competition rosettas and swans."
        },
        {
            id: "gallery-4",
            title: "Manual Pour-Over & Cupping",
            category: "brewing",
            categoryLabel: "Brewing & Sensory",
            url: "assets/pouring.jpg",
            caption: "Single-origin manual brewing methods and flavor development profiling."
        },
        {
            id: "gallery-5",
            title: "Live Interactive Classroom",
            category: "training",
            categoryLabel: "Barista Training",
            url: "assets/DSC01142.JPG",
            caption: "One-on-one guided instruction ensuring every graduate reaches commercial barista speed."
        },
        {
            id: "gallery-6",
            title: "Sensory Cupping & QA Mentorship",
            category: "brewing",
            categoryLabel: "Brewing & Sensory",
            url: "assets/DSC01164.JPG",
            caption: "Mastering Nepali single-origin bean evaluation, acidity perception, and tasting protocols."
        },
        {
            id: "gallery-7",
            title: "Modern Academy Studio Exterior",
            category: "studio",
            categoryLabel: "Studio & Setup",
            url: "assets/cba_Front.jpeg",
            caption: "Conveniently located in Bharatpur-10, Indreni Chowk, Chitwan with dedicated training labs."
        },
        {
            id: "gallery-8",
            title: "Artisan Latte Art Showcase",
            category: "latte-art",
            categoryLabel: "Latte Art",
            url: "assets/latte art.webp",
            caption: "Detailed free-pour contrast and texture achieved through intensive daily practice."
        }
    ]
};

document.addEventListener("DOMContentLoaded", async () => {
    const galleryContainer = document.getElementById("cba-gallery-container");
    if (!galleryContainer) return;

    let mediaData = CBA_DEFAULT_MEDIA;

    // If running over HTTP/HTTPS, fetch latest updates from data/media.json
    if (window.location.protocol.startsWith("http")) {
        try {
            const res = await fetch("data/media.json");
            if (res.ok) {
                const json = await res.json();
                if (json.gallery && json.gallery.length) {
                    mediaData = json;
                }
            }
        } catch (e) {
            // Fallback to default
        }
    }

    renderGallery(galleryContainer, mediaData.gallery);
});

/**
 * Renders the filterable gallery and binds the lightbox
 */
function renderGallery(container, items) {
    let activeCategory = "all";
    let currentLightboxIndex = 0;
    let filteredItems = [...items];

    // Build categories
    const categories = [
        { id: "all", label: "All Photos" },
        { id: "latte-art", label: "Latte Art" },
        { id: "training", label: "Barista Training" },
        { id: "studio", label: "Studio & Setup" },
        { id: "brewing", label: "Brewing & Roasting" }
    ];

    container.innerHTML = `
        <!-- Filter Tabs -->
        <div class="flex flex-wrap justify-center gap-2.5 mb-10" id="gallery-filter-tabs">
            ${categories.map(cat => `
                <button data-cat="${cat.id}" class="gallery-tab-btn font-label-caps text-[12px] font-bold px-5 py-2.5 rounded-full transition-all duration-200 border ${cat.id === 'all' ? 'bg-primary text-white border-primary shadow-sm' : 'bg-surface-bright text-on-surface-variant border-outline-variant/40 hover:border-primary/50'}">
                    ${cat.label}
                </button>
            `).join('')}
        </div>

        <!-- Grid Container -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="gallery-grid"></div>

        <!-- Lightbox Modal -->
        <div id="cba-lightbox" class="fixed inset-0 z-[120] hidden items-center justify-center bg-espresso-black/90 backdrop-blur-md p-4 transition-all">
            <button id="lightbox-close" class="absolute top-5 right-5 text-crema-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-10" aria-label="Close Lightbox">
                <span class="material-symbols-outlined text-[32px]">close</span>
            </button>
            <button id="lightbox-prev" class="absolute left-4 top-1/2 -translate-y-1/2 text-crema-white/80 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors z-10" aria-label="Previous Photo">
                <span class="material-symbols-outlined text-[36px]">chevron_left</span>
            </button>
            <button id="lightbox-next" class="absolute right-4 top-1/2 -translate-y-1/2 text-crema-white/80 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors z-10" aria-label="Next Photo">
                <span class="material-symbols-outlined text-[36px]">chevron_right</span>
            </button>
            <div class="max-w-4xl w-full flex flex-col items-center">
                <div class="relative max-h-[75vh] overflow-hidden rounded-lg shadow-2xl border border-white/10 mb-4 bg-espresso-black flex items-center justify-center">
                    <img id="lightbox-img" src="" alt="" class="max-h-[75vh] w-auto object-contain transition-opacity duration-300" />
                </div>
                <div class="text-center max-w-2xl px-4">
                    <div class="flex items-center justify-center gap-3 mb-1">
                        <span id="lightbox-badge" class="font-label-caps text-[10px] font-bold text-latte-gold tracking-widest uppercase bg-roasted-bean/60 px-3 py-0.5 rounded-full border border-latte-gold/30"></span>
                        <span id="lightbox-counter" class="font-label-code text-[12px] text-surface-variant/70"></span>
                    </div>
                    <h3 id="lightbox-title" class="font-headline-md font-bold text-white text-[20px] mb-1.5"></h3>
                    <p id="lightbox-caption" class="font-body-md text-surface-variant text-[14px] leading-relaxed"></p>
                </div>
            </div>
        </div>
    `;

    const grid = container.querySelector("#gallery-grid");
    const filterTabs = container.querySelectorAll(".gallery-tab-btn");
    const lightbox = container.querySelector("#cba-lightbox");
    const lightboxImg = container.querySelector("#lightbox-img");
    const lightboxTitle = container.querySelector("#lightbox-title");
    const lightboxCaption = container.querySelector("#lightbox-caption");
    const lightboxBadge = container.querySelector("#lightbox-badge");
    const lightboxCounter = container.querySelector("#lightbox-counter");
    const closeBtn = container.querySelector("#lightbox-close");
    const prevBtn = container.querySelector("#lightbox-prev");
    const nextBtn = container.querySelector("#lightbox-next");

    function updateGrid() {
        filteredItems = activeCategory === "all" ? items : items.filter(it => it.category === activeCategory);

        grid.innerHTML = filteredItems.map((item, index) => `
            <div data-gallery-index="${index}" class="gallery-item group relative h-72 rounded-lg overflow-hidden border border-outline-variant/40 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer bg-surface-container-low fade-in-up visible">
                <img src="${item.url}" alt="${item.title}" loading="lazy" class="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out" />
                <div class="absolute inset-0 bg-gradient-to-t from-espresso-black/85 via-espresso-black/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"></div>
                <div class="absolute top-3 left-3 bg-crema-white/90 backdrop-blur-sm text-primary font-label-caps text-[10.5px] font-bold px-2.5 py-1 rounded shadow-sm border border-primary/20">
                    ${item.categoryLabel || item.category}
                </div>
                <div class="absolute bottom-0 inset-x-0 p-4 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                    <h4 class="font-headline-md font-bold text-[16px] text-white mb-1 drop-shadow-sm">${item.title}</h4>
                    <p class="font-body-md text-[13px] text-white/80 line-clamp-2 leading-snug drop-shadow-sm">${item.caption}</p>
                </div>
                <div class="absolute top-3 right-3 w-8 h-8 rounded-full bg-espresso-black/60 text-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                    <span class="material-symbols-outlined text-[18px]">zoom_in</span>
                </div>
            </div>
        `).join("");

        // Bind clicks
        grid.querySelectorAll(".gallery-item").forEach(card => {
            card.addEventListener("click", () => {
                const idx = parseInt(card.getAttribute("data-gallery-index"), 10);
                openLightbox(idx);
            });
        });
    }

    function openLightbox(index) {
        currentLightboxIndex = index;
        const item = filteredItems[currentLightboxIndex];
        if (!item) return;

        lightboxImg.src = item.url;
        lightboxImg.alt = item.title;
        lightboxTitle.textContent = item.title;
        lightboxCaption.textContent = item.caption;
        lightboxBadge.textContent = item.categoryLabel || item.category;
        lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${filteredItems.length}`;

        lightbox.classList.remove("hidden");
        lightbox.classList.add("flex");
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        lightbox.classList.add("hidden");
        lightbox.classList.remove("flex");
        document.body.style.overflow = "";
    }

    function prevPhoto() {
        currentLightboxIndex = (currentLightboxIndex - 1 + filteredItems.length) % filteredItems.length;
        openLightbox(currentLightboxIndex);
    }

    function nextPhoto() {
        currentLightboxIndex = (currentLightboxIndex + 1) % filteredItems.length;
        openLightbox(currentLightboxIndex);
    }

    // Filter clicks
    filterTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            filterTabs.forEach(t => {
                t.classList.remove("bg-primary", "text-white", "border-primary", "shadow-sm");
                t.classList.add("bg-surface-bright", "text-on-surface-variant", "border-outline-variant/40");
            });

            tab.classList.remove("bg-surface-bright", "text-on-surface-variant", "border-outline-variant/40");
            tab.classList.add("bg-primary", "text-white", "border-primary", "shadow-sm");

            activeCategory = tab.getAttribute("data-cat");
            updateGrid();
        });
    });

    closeBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", prevPhoto);
    nextBtn.addEventListener("click", nextPhoto);

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
        if (lightbox.classList.contains("hidden")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") prevPhoto();
        if (e.key === "ArrowRight") nextPhoto();
    });

    updateGrid();
}
