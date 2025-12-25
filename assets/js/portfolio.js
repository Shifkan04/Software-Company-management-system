// Data for Web Projects
const webProjects = [
    {
        title: "HiHome",
        category: "Tourism",
        year: "2023",
        url: "https://hihome.sa/",
        image: "https://placehold.co/800x450/202020/FFF?text=HiHome+Web+Interface",
        desc: "Hi Home is a Saudi Arabian mobile application where locals from all over the world can book their stay and experience the Saudi family culture and traditions.",
        deliverables: ["Website", "Web App", "Admin Dashboard"],
        tech: ["react", "node-js", "js", "css3"] // Using font awesome class suffixes
    },
    {
        title: "Al-Ahly Momken",
        category: "Fintech",
        year: "2024",
        url: "https://momken.ahly.com/",
        image: "https://placehold.co/800x450/10b981/FFF?text=Momken+Fintech+Dashboard",
        desc: "A comprehensive fintech solution enabling digital payments, wallet management, and seamless financial transactions for Al-Ahly club members.",
        deliverables: ["Web Portal", "Payment Gateway"],
        tech: ["vuejs", "php", "database"] 
    },
    {
        title: "Al-Ahly Sabbour",
        category: "Real Estate",
        year: "2022",
        url: "https://sabbour.com/",
        image: "https://placehold.co/800x450/3b82f6/FFF?text=Sabbour+Real+Estate",
        desc: "A premium real estate platform showcasing properties, virtual tours, and booking management for one of Egypt's leading developers.",
        deliverables: ["Website", "CRM Integration"],
        tech: ["wordpress", "elementor", "js"]
    },
    {
        title: "ATTA Holding",
        category: "Logistics",
        year: "2023",
        url: "https://attaholding.com/",
        image: "https://placehold.co/800x450/6366f1/FFF?text=ATTA+Logistics+System",
        desc: "An enterprise logistics management system tracking fleets, shipments, and inventory across multiple regions in real-time.",
        deliverables: ["ERP System", "Tracking Dashboard"],
        tech: ["angular", "java", "docker"]
    },
    {
        title: "Kydzoo",
        category: "EdTech",
        year: "2024",
        url: "https://kydzoo.com/",
        image: "https://placehold.co/800x450/ec4899/FFF?text=Kydzoo+Learning+Platform",
        desc: "An interactive educational platform for children focusing on gamified learning experiences and progress tracking for parents.",
        deliverables: ["LMS", "Mobile Web"],
        tech: ["react", "python", "aws"]
    }
];

// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Hero Animations
    const heroTl = gsap.timeline();
    heroTl.from(".hero-title", { y: 50, opacity: 0, duration: 1, ease: "power3.out" })
          .from(".hero-subtitle", { y: 30, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.6")
          .from(".toggle-wrapper", { scale: 0.8, opacity: 0, duration: 0.8, ease: "back.out(1.7)" }, "-=0.6")
          .from(".scroll-indicator", { opacity: 0, duration: 1 }, "-=0.4");

    // 2. Stats Counter Animation
    gsap.utils.toArray(".counter").forEach(counter => {
        let target = counter.getAttribute("data-target");
        gsap.to(counter, {
            innerHTML: target,
            duration: 2,
            snap: { innerHTML: 1 },
            scrollTrigger: {
                trigger: ".stats-section",
                start: "top 80%"
            }
        });
    });

    // 3. Stats Cards Reveal
    // gsap.from(".stat-anim", {
    //     scrollTrigger: {
    //         trigger: ".stats-section",
    //         start: "top 85%"
    //     },
    //     y: 50,
    //     opacity: 0,
    //     stagger: 0.15,
    //     duration: 0.8,
    //     ease: "power2.out"
    // });

    // 4. Mobile App Section Reveal
    gsap.from(".featured-app-row", {
        scrollTrigger: {
            trigger: ".apps-section",
            start: "top 70%"
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    // 5. Web Section Reveal
    gsap.from(".fade-in-up", {
        scrollTrigger: {
            trigger: ".web-section",
            start: "top 75%"
        },
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8
    });
});

// Web Project Switcher Logic
function updateWebProject(index) {
    const project = webProjects[index];
    const cards = document.querySelectorAll('.thumbnail-card');
    const mainImg = document.getElementById('projectImage');
    const title = document.getElementById('projectTitle');
    const cat = document.getElementById('projectCategory');
    const year = document.getElementById('projectYear');
    const url = document.getElementById('projectUrl');
    const desc = document.getElementById('projectDesc');
    const delivContainer = document.getElementById('projectDeliverables');
    const techContainer = document.getElementById('projectTech');

    // Update Active Class
    cards.forEach(c => c.classList.remove('active'));
    cards[index].classList.add('active');

    // Animate Out
    gsap.to([mainImg, title, desc], { opacity: 0.5, duration: 0.2, onComplete: () => {
        // Update Content
        mainImg.src = project.image;
        title.innerText = project.title;
        cat.innerText = project.category;
        year.innerText = project.year;
        url.innerText = project.url;
        desc.innerText = project.desc;

        // Update Deliverables
        delivContainer.innerHTML = project.deliverables.map(d => `<span class="tech-pill">${d}</span>`).join('');
        
        // Update Tech Stack (Mapping some font awesome icons)
        techContainer.innerHTML = project.tech.map(t => {
            let iconClass = `fa-brands fa-${t}`;
            if(t === 'database') iconClass = 'fa-solid fa-database';
            return `<div class="tech-icon"><i class="${iconClass}"></i></div>`;
        }).join('');

        // Animate In
        gsap.to([mainImg, title, desc], { opacity: 1, duration: 0.3 });
    }});
}

// Toggle Button Logic (Simple Smooth Scroll)
document.querySelectorAll('.btn-toggle').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.btn-toggle').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        const targetId = this.getAttribute('data-target') + '-apps';
        const targetSection = document.getElementById(targetId);
        if(targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});