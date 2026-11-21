/**
 * Hero Background Auto Slider for Chitwan Barista Academy
 */
document.addEventListener("DOMContentLoaded", () => {
    const sliderContainer = document.getElementById("hero-background-slider");
    if (!sliderContainer) return;

    const slides = sliderContainer.querySelectorAll(".hero-slide");
    const dotsContainer = document.getElementById("hero-slider-dots");
    if (!slides.length) return;

    let currentIndex = 0;
    const intervalTime = 5000; // 5 seconds per slide
    let slideTimer;

    // Build indicator dots if dots container exists
    let dots = [];
    if (dotsContainer) {
        dotsContainer.innerHTML = "";
        slides.forEach((_, idx) => {
            const dot = document.createElement("button");
            dot.className = `slider-dot ${idx === 0 ? "active" : ""}`;
            dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
            dot.addEventListener("click", () => {
                goToSlide(idx);
                resetTimer();
            });
            dotsContainer.appendChild(dot);
            dots.push(dot);
        });
    }

    function showSlide(index) {
        slides.forEach((slide, idx) => {
            if (idx === index) {
                slide.classList.add("active");
            } else {
                slide.classList.remove("active");
            }
        });

        dots.forEach((dot, idx) => {
            if (idx === index) {
                dot.classList.add("active");
            } else {
                dot.classList.remove("active");
            }
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    }

    function goToSlide(index) {
        currentIndex = index;
        showSlide(currentIndex);
    }

    function startTimer() {
        slideTimer = setInterval(nextSlide, intervalTime);
    }

    function resetTimer() {
        clearInterval(slideTimer);
        startTimer();
    }

    // Initialize first slide and start timer
    showSlide(0);
    startTimer();
});
