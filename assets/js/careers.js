document.addEventListener('DOMContentLoaded', () => {

    gsap.registerPlugin(ScrollTrigger);

    /* ---------------- HERO ---------------- */
    // gsap.from(".gsap-hero-anim > *", {
    //     y: 40,
    //     autoAlpha: 0,
    //     duration: 0.8,
    //     stagger: 0.15,
    //     ease: "power3.out",
    //     clearProps: "transform"
    // });

    /* ---------------- CULTURE ---------------- */
    // gsap.from(".culture-anim", {
    //     scrollTrigger: {
    //         trigger: ".culture-section",
    //         start: "top 80%",
    //         once: true
    //     },
    //     y: 50,
    //     autoAlpha: 0,
    //     stagger: 0.1,
    //     duration: 0.8,
    //     ease: "power2.out",
    //     clearProps: "transform"
    // });

    /* ---------------- PROCESS ---------------- */
    // gsap.from(".process-anim", {
    //     scrollTrigger: {
    //         trigger: ".process-section",
    //         start: "top 75%",
    //         once: true
    //     },
    //     scale: 0.9,
    //     autoAlpha: 0,
    //     stagger: 0.2,
    //     duration: 0.6,
    //     ease: "back.out(1.7)",
    //     clearProps: "transform"
    // });

    /* ---------------- JOB CARDS ---------------- */
    // gsap.from(".job-card-anim", {
    //     scrollTrigger: {
    //         trigger: ".jobs-section",
    //         start: "top 80%",
    //         once: true
    //     },
    //     y: 30,
    //     autoAlpha: 0,
    //     stagger: 0.15,
    //     duration: 0.6,
    //     ease: "power2.out",
    //     clearProps: "transform"
    // });

    /* ---------------- FILTER ---------------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const jobItems = document.querySelectorAll('.job-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {

            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            jobItems.forEach(item => {
                const show = filter === 'all' || item.classList.contains(filter);

                if (show) {
                    item.style.display = "block";

                    gsap.fromTo(item,
                        { autoAlpha: 0, scale: 0.95 },
                        { autoAlpha: 1, scale: 1, duration: 0.3, clearProps: "transform" }
                    );

                } else {
                    gsap.to(item, {
                        autoAlpha: 0,
                        scale: 0.95,
                        duration: 0.25,
                        onComplete: () => item.style.display = "none"
                    });
                }
            });
        });
    });

});
