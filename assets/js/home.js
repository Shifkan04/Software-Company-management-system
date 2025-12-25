gsap.registerPlugin(ScrollTrigger);

// ============================================
// 1. HERO SLIDER LOGIC
// ============================================
const slides = document.querySelectorAll('.hero-slide');
const indicators = document.querySelectorAll('.indicator-dot');
let currentSlide = 0;
let isAnimating = false;
const totalSlides = slides.length;
const slideDuration = 5000; // 5 Seconds
let slideInterval;

// Initialize First Slide Elements
function initHero() {
    // Set initial state for all slides
    gsap.set('.hero-slide', { opacity: 0, visibility: 'hidden' });
    gsap.set('.hero-slide.active', { opacity: 1, visibility: 'visible' });

    // Animate first slide elements in (Static start for first load)
    const elements = slides[0].querySelectorAll('.hero-anim-el');
    gsap.fromTo(elements,
        { x: 50, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power3.out" }
    );

    // Start Auto Play
    startSlideTimer();
}

function animateSlideIn(slide) {
    const elements = slide.querySelectorAll('.hero-anim-el');
    // Enter from Right
    gsap.fromTo(elements,
        { x: 80, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power3.out" }
    );
}

function animateSlideOut(slide) {
    const elements = slide.querySelectorAll('.hero-anim-el');
    // Exit to Left
    return gsap.to(elements, {
        x: -80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: "power3.in"
    });
}

function goToSlide(index) {
    if (isAnimating || index === currentSlide) return;
    isAnimating = true;

    const outgoingSlide = slides[currentSlide];
    const incomingSlide = slides[index];

    // Update Indicators
    indicators[currentSlide].classList.remove('active');
    indicators[index].classList.add('active');

    // Timeline for smooth transition
    const tl = gsap.timeline({
        onComplete: () => {
            outgoingSlide.classList.remove('active');
            currentSlide = index;
            isAnimating = false;
        }
    });

    // 1. Animate Out Text (Left)
    tl.add(animateSlideOut(outgoingSlide));

    // 2. Crossfade Slide Container & Enter New Slide (Right)
    tl.to(outgoingSlide, { opacity: 0, duration: 0.5 }, "-=0.4");
    tl.set(incomingSlide, { opacity: 0, visibility: 'visible', zIndex: 3 });
    tl.to(incomingSlide, { opacity: 1, duration: 0.5, onStart: () => incomingSlide.classList.add('active') }, "-=0.4");

    // 3. Animate In Text (from Right)
    tl.add(() => animateSlideIn(incomingSlide), "-=0.4");
}

function nextSlide() {
    let nextIndex = (currentSlide + 1) % totalSlides;
    goToSlide(nextIndex);
}

function startSlideTimer() {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, slideDuration);
}

// Event Listeners for Indicators
indicators.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        clearInterval(slideInterval); // Stop auto-play on interaction
        goToSlide(index);
        startSlideTimer(); // Restart auto-play
    });
});

// Initialize Slider
initHero();


// ============================================
// 2. EXISTING ANIMATIONS (Services, Marquee, Stats)
// ============================================

// Services Reveal
gsap.from(".reveal-text", {
    scrollTrigger: { trigger: ".reveal-text", start: "top 80%" },
    y: 30, opacity: 0, duration: 0.8
});

gsap.utils.toArray(".service-anim").forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: { trigger: card, start: "top 90%" },
        y: 50,
        opacity: 0,
        duration: 0.6,
        delay: i * 0.1
    });
});

// Marquee Animation
gsap.to(".marquee-content", {
    xPercent: -100,
    repeat: -1,
    duration: 20,
    ease: "linear"
});

// Counter Animation
gsap.utils.toArray(".counter").forEach(counter => {
    let target = counter.getAttribute("data-target");
    gsap.to(counter, {
        innerHTML: target,
        duration: 2,
        snap: { innerHTML: 1 },
        scrollTrigger: { trigger: counter, start: "top 85%" }
    });
});

// Testimonial Scale Up
gsap.from(".testimonial-card", {
    scrollTrigger: { trigger: ".testimonial-section", start: "top 75%" },
    scale: 0.9,
    opacity: 0,
    duration: 0.8,
    ease: "back.out(1.7)"
});