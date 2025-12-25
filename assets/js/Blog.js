// Mock Blog Data
const blogPosts = [
    {
        title: "Rebuild vs. Redesign Your Mobile App?",
        excerpt: "Deciding whether to rebuild or redesign your mobile app depends on scalability, tech debt, and user experience needs. Here is a guide to help you choose.",
        category: "Mobile Apps",
        date: "Nov 12, 2025",
        author: "Sarah Smith",
        avatar: "https://ui-avatars.com/api/?name=Sarah+Smith&background=ff4d6d&color=fff",
        image: "https://placehold.co/600x400/fff/333?text=App+Rebuild"
    },
    {
        title: "Mobile Apps as a Core of Digital Transformation in 2026",
        excerpt: "Discover how mobile applications are reshaping modern businesses across all industries in today's digital-first economy.",
        category: "Technology",
        date: "Nov 09, 2025",
        author: "Mariam Mohamed",
        avatar: "https://ui-avatars.com/api/?name=Mariam+M&background=3b82f6&color=fff",
        image: "https://placehold.co/600x400/fff/333?text=Digital+Transformation"
    },
    {
        title: "Reducing Mobile App Uninstalls: Proven Strategies",
        excerpt: "With the right strategy, you can significantly reduce churn, boost retention, and turn your app into a long-term success story.",
        category: "Mobile Apps",
        date: "Oct 25, 2025",
        author: "John Doe",
        avatar: "https://ui-avatars.com/api/?name=John+Doe&background=10b981&color=fff",
        image: "https://placehold.co/600x400/fff/333?text=App+Retention"
    },
    {
        title: "Boost Your Workflow with Filament Resource Generator",
        excerpt: "Filament is one of the most powerful tools for building admin dashboards. Learn how to optimize your workflow with smart resource generation.",
        category: "Development",
        date: "Oct 22, 2025",
        author: "Admin",
        avatar: "https://ui-avatars.com/api/?name=Admin&background=8b5cf6&color=fff",
        image: "https://placehold.co/600x400/fff/333?text=Filament+PHP"
    },
    {
        title: "Subscription-Based Mobile Apps in 2026",
        excerpt: "The mobile app economy is moving quickly, and one of the biggest shifts we're seeing is the rise of subscription-based models.",
        category: "Business",
        date: "Oct 15, 2025",
        author: "Mariam Mohamed",
        avatar: "https://ui-avatars.com/api/?name=Mariam+M&background=3b82f6&color=fff",
        image: "https://placehold.co/600x400/fff/333?text=Subscription+Model"
    },
    {
        title: "How Mobile Apps Drive Operational Efficiency",
        excerpt: "In a fast-paced business environment, efficiency is the new currency. Companies that streamline operations save time and money.",
        category: "Technology",
        date: "Oct 12, 2025",
        author: "Mike Ross",
        avatar: "https://ui-avatars.com/api/?name=Mike+Ross&background=f59e0b&color=fff",
        image: "https://placehold.co/600x400/fff/333?text=Efficiency"
    },
    {
        title: "Reduce Risks in Mobile Application Development",
        excerpt: "Developing a mobile app is no longer a luxury but a necessity. However, mitigation of risks during the SDLC is crucial for success.",
        category: "DevOps",
        date: "Oct 05, 2025",
        author: "Sarah Smith",
        avatar: "https://ui-avatars.com/api/?name=Sarah+Smith&background=ff4d6d&color=fff",
        image: "https://placehold.co/600x400/fff/333?text=Risk+Management"
    },
    {
        title: "AI Integration in Mobile Applications",
        excerpt: "AI-powered apps are more than just tools; they are experiences. Businesses worldwide are discovering the power of ML.",
        category: "AI & ML",
        date: "Sep 28, 2025",
        author: "Tech Team",
        avatar: "https://ui-avatars.com/api/?name=Tech+Team&background=6366f1&color=fff",
        image: "https://placehold.co/600x400/fff/333?text=AI+Integration"
    },
    {
        title: "App Store Optimization (ASO) Guide",
        excerpt: "You've built your mobile app, but no one is downloading it? Learn the secrets of ASO to boost your visibility instantly.",
        category: "Marketing",
        date: "Sep 14, 2025",
        author: "Mariam Mohamed",
        avatar: "https://ui-avatars.com/api/?name=Mariam+M&background=3b82f6&color=fff",
        image: "https://placehold.co/600x400/fff/333?text=ASO+Guide"
    }
];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initGSAP();
    renderBlogPosts(blogPosts);
    updateCounts();
});

gsap.registerPlugin(ScrollTrigger);

// 1. Initial GSAP Animations
function initGSAP() {
    // Hero
    gsap.from(".gsap-hero-anim", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    // Newsletter Reveal
    gsap.from(".newsletter-anim", {
        scrollTrigger: {
            trigger: ".newsletter-section",
            start: "top 80%"
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(1.7)"
    });
}

// 2. Render Posts Function
function renderBlogPosts(posts) {
    const grid = document.getElementById('blogGrid');
    
    // Clear existing (if any)
    // grid.innerHTML = ''; 

    const html = posts.map((post, index) => `
        <div class="col-md-6 col-lg-4">
            <article class="blog-card blog-card-anim">
                <div class="blog-thumb-wrapper">
                    <img src="${post.image}" alt="${post.title}" class="blog-thumb">
                </div>
                <div class="blog-content">
                    <div class="meta-row">
                        <span class="category-badge">${post.category}</span>
                        <span class="date-text">${post.date}</span>
                    </div>
                    <h3 class="blog-title">${post.title}</h3>
                    <p class="blog-excerpt">${post.excerpt}</p>
                    <div class="author-row">
                        <div class="author-info">
                            <img src="${post.avatar}" alt="${post.author}" class="author-avatar">
                            <span class="author-name">${post.author}</span>
                        </div>
                        <a href="#" class="read-link">Read <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
            </article>
        </div>
    `).join('');

    grid.innerHTML = html;

    // Trigger Animation for Cards
    animateCards();
}

// 3. Staggered Card Animation
function animateCards() {
    gsap.utils.toArray('.blog-card-anim').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 90%"
            },
            y: 50,
            opacity: 0,
            duration: 0.6,
            delay: (i % 3) * 0.1, // Stagger based on column index roughly
            ease: "power2.out"
        });
    });
}

// 4. Counts & Load More Logic (Simulated)
function updateCounts() {
    document.getElementById('visibleCount').innerText = blogPosts.length;
    document.getElementById('totalCount').innerText = "122";
}

document.getElementById('loadMoreBtn').addEventListener('click', function() {
    const btn = this;
    const originalText = btn.innerHTML;
    
    // Loading State
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Loading...';
    btn.disabled = true;

    // Simulate API delay
    setTimeout(() => {
        // Here you would fetch more data. For now, we duplicate existing posts to show effect.
        const newPosts = blogPosts.slice(0, 3); 
        renderBlogPosts([...blogPosts, ...newPosts]); // Append logic in real app would be different
        
        btn.innerHTML = originalText;
        btn.disabled = false;
        
        // Refresh ScrollTriggers for new elements
        ScrollTrigger.refresh();
    }, 1500);
});