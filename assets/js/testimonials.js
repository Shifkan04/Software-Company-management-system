document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize GSAP
    gsap.registerPlugin(ScrollTrigger);
    
    // 1. Hero Animations (Staggered Load)
    const heroTl = gsap.timeline();
    heroTl.from(".gsap-hero-anim > *", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out"
    });

    // 2. Parallax Background Effect
    gsap.to("#heroGlow", {
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 1
        },
        y: 300,
        opacity: 0.5
    });

    // 3. Spotlight Reveal
    gsap.from(".spotlight-anim", {
        scrollTrigger: {
            trigger: ".spotlight-section",
            start: "top 80%"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });

    // 4. Masonry Items Stagger (Batch Reveal)
    // We animate masonry items as they enter viewport
    const masonryItems = gsap.utils.toArray('.masonry-item');
    
    masonryItems.forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 90%",
                toggleActions: "play none none reverse"
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        });
    });

    // 5. Video Cards Stagger
    gsap.from(".video-anim", {
        scrollTrigger: {
            trigger: ".video-reviews-section",
            start: "top 80%"
        },
        scale: 0.9,
        opacity: 0,
        stagger: 0.2,
        duration: 0.6,
        ease: "back.out(1.7)"
    });

    // 6. CTA Icon Float
    gsap.to(".cta-icon-float", {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });
});