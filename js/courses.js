/**
 * Interactive Course Filtering & Search Script for Chitwan Barista Academy
 */
document.addEventListener("DOMContentLoaded", () => {
    const categoryTabs = document.querySelectorAll('[data-course-category]');
    const courseCards = document.querySelectorAll('[data-category]');
    const searchInput = document.getElementById('course-search-input');

    if (!categoryTabs.length || !courseCards.length) return;

    let currentCategory = 'all';
    let currentSearch = '';

    function filterCourses() {
        courseCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category') || '';
            const cardTitle = card.querySelector('h3')?.textContent.toLowerCase() || '';
            const cardDesc = card.querySelector('p')?.textContent.toLowerCase() || '';

            const matchesCategory = currentCategory === 'all' || cardCategory === currentCategory;
            const matchesSearch = currentSearch === '' || cardTitle.includes(currentSearch) || cardDesc.includes(currentSearch);

            if (matchesCategory && matchesSearch) {
                card.style.display = 'flex';
                card.classList.add('fade-in-up', 'visible');
            } else {
                card.style.display = 'none';
            }
        });
    }

    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            categoryTabs.forEach(t => {
                t.classList.remove('bg-primary', 'text-crema-white', 'font-bold');
                t.classList.add('bg-surface-container-low', 'text-on-surface-variant');
            });

            tab.classList.remove('bg-surface-container-low', 'text-on-surface-variant');
            tab.classList.add('bg-primary', 'text-crema-white', 'font-bold');

            currentCategory = tab.getAttribute('data-course-category') || 'all';
            filterCourses();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value.toLowerCase().trim();
            filterCourses();
        });
    }
});
