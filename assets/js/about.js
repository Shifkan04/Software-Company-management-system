// * DATA SETS
const timelineData = [
    {
        year: 2014,
        title: "Intcore Founding",
        desc: "The beginning of our journey in Cairo, establishing the core team and landing our first major clients in the local market.",
        icon: "fa-rocket"
    },
    {
        year: 2015,
        title: "First Expansion",
        desc: "Expanded our operations to include mobile app development, delivering our first iOS and Android solutions.",
        icon: "fa-mobile-screen"
    },
    {
        year: 2016,
        title: "Gulf Market Entry",
        desc: "Successfully entered the Saudi Arabian market, partnering with key retail and automotive sectors.",
        icon: "fa-earth-asia"
    },
    {
        year: 2017,
        title: "Team Growth",
        desc: "Reached a milestone of 50+ employees, establishing specialized departments for UI/UX and Quality Assurance.",
        icon: "fa-users"
    },
    {
        year: 2018,
        title: "New Challenge",
        desc: "Launched our dedicated DevOps and Cloud Infrastructure services to support enterprise-level applications.",
        icon: "fa-lightbulb"
    },
    {
        year: 2019,
        title: "UAE Office Opening",
        desc: "Established our regional headquarters in Dubai Business Bay to better serve our growing client base in the UAE.",
        icon: "fa-building"
    },
    {
        year: 2020,
        title: "Digital Transformation",
        desc: "Helped over 30 businesses transition to full digital operations during the global shift to remote work.",
        icon: "fa-laptop-code"
    },
    {
        year: 2021,
        title: "Product Launch",
        desc: "Released our own proprietary products including an Event Ticketing System and E-commerce solution.",
        icon: "fa-box-open"
    },
    {
        year: 2022,
        title: "Continues Growing Global",
        desc: "Intcore continues to grow by serving several global brands including Ministry of Telecommunications Egypt. Expanding to USA, Qatar, and Kuwait.",
        icon: "fa-chart-line"
    },
    {
        year: 2023,
        title: "AI Integration",
        desc: "Incorporating AI and Machine Learning capabilities into our core development stack for smarter solutions.",
        icon: "fa-brain"
    },
    {
        year: 2024,
        title: "Decade of Excellence",
        desc: "Celebrating 10 years of innovation with over 500+ successful projects delivered worldwide.",
        icon: "fa-award"
    }
];

const valuesData = [
    {
        id: 1,
        title: "Achievement Oriented",
        desc: "Focusing on surpassing goals, driving performance, fostering innovation, and recognizing accomplishments within a high-performance culture.",
        icon: "fa-trophy"
    },
    {
        id: 2,
        title: "Customer Focus",
        desc: "We prioritize our clients' needs above all else, ensuring that every solution we build solves real problems and delivers tangible value.",
        icon: "fa-hand-holding-heart"
    },
    {
        id: 3,
        title: "Teamwork",
        desc: "Collaboration is at our heart. We believe that the best solutions come from diverse minds working together towards a common goal.",
        icon: "fa-people-group"
    },
    {
        id: 4,
        title: "Ownership",
        desc: "Every team member takes full responsibility for their work, ensuring quality and accountability from the first line of code to deployment.",
        icon: "fa-key"
    },
    {
        id: 5,
        title: "Visioning & Strategic Direction",
        desc: "We don't just code; we think ahead. We help our clients visualize the future of their industry and build technology to get them there.",
        icon: "fa-compass"
    }
];

// * INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    initGSAP();
    initTimeline();
    initValues();
});

gsap.registerPlugin(ScrollTrigger);

// * GSAP ANIMATIONS
function initGSAP() {
    // Hero
    gsap.from(".gsap-hero-anim", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    // Vision Section
    gsap.from(".vision-anim", {
        scrollTrigger: { trigger: ".vision-section", start: "top 75%" },
        y: 40,
        opacity: 0,
        stagger: 0,
        duration: 0.8
    });

    // Promises
    gsap.from(".promise-anim", {
        scrollTrigger: { trigger: ".promises-section", start: "top 80%" },
        y: 30,
        opacity: 0,
        stagger: 0,
        duration: 0.6
    });
}

// * TIMELINE LOGIC
let currentYearIndex = 8; // Default to 2022

function initTimeline() {
    const container = document.getElementById('yearsContainer');
    
    // Render Years
    container.innerHTML = timelineData.map((item, index) => 
        `<div class="timeline-year ${index === currentYearIndex ? 'active' : ''}" 
              onclick="updateTimeline(${index})">
            ${item.year}
        </div>`
    ).join('');
    
    // Scroll to active
    scrollToActiveYear();
}

function updateTimeline(index) {
    if(index < 0 || index >= timelineData.length) return;
    currentYearIndex = index;
    const data = timelineData[index];

    // Update Active Class
    document.querySelectorAll('.timeline-year').forEach((el, i) => {
        el.classList.toggle('active', i === index);
    });

    scrollToActiveYear();

    // Animate Content Out
    const timelineCard = document.getElementById('timelineCard');
    const bgYear = document.getElementById('bgYear');
    
    const tl = gsap.timeline();

    tl.to([timelineCard, bgYear], { opacity: 0, y: 10, duration: 0.2 })
      .call(() => {
          // Update DOM
          document.getElementById('bgYear').innerText = data.year;
          document.getElementById('cardYear').innerText = data.year;
          document.getElementById('cardTitle').innerText = data.title;
          document.getElementById('cardDesc').innerText = data.desc;
          document.getElementById('timelineIcon').className = `fa-solid ${data.icon}`;
      })
      .to([timelineCard, bgYear], { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
}

function slideYears(direction) {
    const container = document.getElementById('yearsContainer');
    container.scrollBy({ left: direction * 150, behavior: 'smooth' });
}

function scrollToActiveYear() {
    const activeEl = document.querySelector('.timeline-year.active');
    if(activeEl) {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
}

// * CORE VALUES LOGIC
function initValues() {
    const listContainer = document.getElementById('valuesList');
    
    // Render List
    listContainer.innerHTML = valuesData.map((item, index) => `
        <div class="value-item ${index === 0 ? 'active' : ''}" onclick="updateValue(${index})">
            <div class="d-flex align-items-center">
                <span class="value-num">0${index + 1}</span>
                <span class="fw-bold">${item.title}</span>
            </div>
            <i class="fa-solid fa-arrow-right small"></i>
        </div>
    `).join('');
}

function updateValue(index) {
    const data = valuesData[index];
    
    // Update List Active State
    document.querySelectorAll('.value-item').forEach((el, i) => {
        el.classList.toggle('active', i === index);
    });

    // Animate Content
    const card = document.getElementById('valueContentCard');
    const icon = document.getElementById('vcIcon');
    const title = document.getElementById('vcTitle');
    const desc = document.getElementById('vcDesc');
    const num = document.getElementById('vcNum');

    gsap.to(card.children, {
        opacity: 0,
        y: 10,
        duration: 0.2,
        onComplete: () => {
            icon.innerHTML = `<i class="fa-solid ${data.icon}"></i>`;
            title.innerText = data.title;
            desc.innerText = data.desc;
            num.innerText = `0${index + 1}`;
            
            gsap.to(card.children, { opacity: 1, y: 0, duration: 0.3, stagger: 0.05 });
        }
    });
}