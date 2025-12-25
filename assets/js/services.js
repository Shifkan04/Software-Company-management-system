// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

// 1. Hero Animations (Load)
const heroTl = gsap.timeline();
heroTl.from(".gsap-hero-anim", {
    y: 30,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
});

// 2. Setup Cards (Scroll Reveal)
gsap.utils.toArray('.setup-card-anim').forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.1,
        ease: "power3.out"
    });
});

// 3. Why Choose Cards (Batch Reveal)
ScrollTrigger.batch(".why-card-anim", {
    onEnter: batch => gsap.to(batch, { autoAlpha: 1, y: 0, stagger: 0.15, overwrite: true }),
    onLeaveBack: batch => gsap.to(batch, { autoAlpha: 0, y: 30, overwrite: true }),
    start: "top 90%"
});

// Initial set state for Why Cards
gsap.set(".why-card-anim", { y: 30, autoAlpha: 0 });

// 4. Section Headers
gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header, {
        scrollTrigger: {
            trigger: header,
            start: "top 80%"
        },
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });
});

// 5. Timeline Animation
// Animate the line drawing down
gsap.to("#timelineProgress", {
    height: "100%",
    ease: "none",
    scrollTrigger: {
        trigger: ".timeline-section",
        start: "top center",
        end: "bottom center",
        scrub: 1
    }
});

// Reveal timeline steps
gsap.utils.toArray('.timeline-row').forEach(row => {
    gsap.to(row, {
        scrollTrigger: {
            trigger: row,
            start: "top 75%",
            toggleClass: "active"
        },
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: "power2.out"
    });
});
