// ===== Aurora Theme — Portfolio Script =====

// Initialize Lucide Icons
lucide.createIcons();

// ---------- Data ----------
const skills = [
    { name: 'HTML5', icon: 'file-code', color: '#f97316' },
    { name: 'CSS3', icon: 'palette', color: '#3b82f6' },
    { name: 'JavaScript', icon: 'file-json', color: '#eab308' },
    { name: 'React', icon: 'atom', color: '#22d3ee' },
    { name: 'Tailwind', icon: 'wind', color: '#06b6d4' },
    { name: 'Node.js', icon: 'server', color: '#22c55e' },
    { name: 'Git', icon: 'git-branch', color: '#ea580c' },
    { name: 'Figma', icon: 'figma', color: '#a855f7' },
    { name: 'TypeScript', icon: 'file-type', color: '#3b82f6' },
    { name: 'Python', icon: 'terminal', color: '#facc15' },
    { name: 'MongoDB', icon: 'database', color: '#22c55e' },
    { name: 'VS Code', icon: 'code', color: '#60a5fa' },
];

const assignments = [
    {
        title: 'MIT App Inventor',
        description: 'Expense Tracker app built with MIT App Inventor — detailed elaborated report included.',
        tags: ['MIT App Inventor', 'Mobile App', 'Expense Tracker'],
        icon: 'smartphone',
        link: 'Expense_Tracker_Elaborated_Report.docx',
    },
    {
        title: 'Scratch',
        description: 'Interactive story project built with Scratch — visual programming and storytelling.',
        tags: ['Scratch', 'Animation', 'Storytelling'],
        icon: 'gamepad-2',
        link: 'Scratch_Story_Project_Report.docx',
    },
    {
        title: 'Fusion 360',
        description: '3D bottle design and modeling project created using Autodesk Fusion 360.',
        tags: ['Fusion 360', '3D Modeling', 'CAD'],
        icon: 'box',
        link: 'Fusion360_Bottle_Report.docx',
    },
    {
        title: 'TINKER CAD',
        description: 'To Connect with the electrical connections',
        tags: ['Tinker Cad', 'connection', 'Software'],
        icon: 'cpu',
        link: 'Sensor_Actuator_Report_PARTHIBAN_23BTT311.docx',
    },
    {
        title: 'LASER CUTTING',
        description: 'Laser cutting project — deer design cut on MDF sheet with detailed project report.',
        tags: ['Laser Cutting', 'deer', 'MDF sheet'],
        icon: 'scissors',
        link: 'Final_Laser_Cutting_Project_Report.docx',
    },
    {
        title: '3D PRINTING',
        description: '3D printing project — Benchy boat model printed and documented with a full report.',
        tags: ['3D Printing', 'benchy boat', 'Software'],
        icon: 'printer',
        link: '3D_Printing_Boat_Project_Report.pdf',
    },
    {
        title: 'IOT',
        description: 'Internet of Things (IoT) project report — designing and setting up smart automated systems.',
        tags: ['IoT', 'Arduino', 'Sensors', 'ESP32'],
        icon: 'wifi',
        link: 'TEAM2_IOT_assign.pdf',
    },
    {
        title: 'ANDROID WEB DEVELOPMENT',
        description: 'Android App Development project — building an interactive and responsive calculator application.',
        tags: ['Android', 'App Dev', 'Java', 'Calculator'],
        icon: 'smartphone',
        link: 'Calculatorapp.pdf',
    },
];
// ---------- Particle Canvas ----------
(function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null };
    const PARTICLE_COUNT = 80;
    const CONNECTION_DIST = 130;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    window.addEventListener('mousemove', e => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 1.5 + 0.5;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

            // Mouse repulsion
            if (mouse.x !== null) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 100) {
                    this.x += dx * 0.02;
                    this.y += dy * 0.02;
                }
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(16, 185, 129, 0.4)';
            ctx.fill();
        }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle());
    }

    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < CONNECTION_DIST) {
                    const opacity = (1 - dist / CONNECTION_DIST) * 0.12;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(16, 185, 129, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        drawConnections();
        requestAnimationFrame(animate);
    }

    animate();
})();

// ---------- Render Content ----------
document.addEventListener('DOMContentLoaded', () => {

    // --- Render Skills Marquee ---
    const marqueeTrack = document.getElementById('marquee-track');
    const skillsHTML = skills.map(s => `
        <div class="skill-pill">
            <div class="icon" style="background:${s.color}20; color:${s.color};">
                <i data-lucide="${s.icon}" style="width:18px;height:18px;"></i>
            </div>
            <span class="name">${s.name}</span>
        </div>
    `).join('');

    // Duplicate for seamless loop
    marqueeTrack.innerHTML = skillsHTML + skillsHTML;

    // --- Render Bento Grid Assignments ---
    const bentoGrid = document.getElementById('bento-grid');
    assignments.forEach((proj, index) => {
        const card = document.createElement('div');
        card.className = `glass-card bento-item`;
        card.style.opacity = '0';

        const tagsHTML = proj.tags.map(t =>
            `<span class="bento-tag">${t}</span>`
        ).join('');

        card.innerHTML = `
            <a href="${proj.link}" class="bento-link" title="View Project">
                <i data-lucide="arrow-up-right" style="width:18px;height:18px;"></i>
            </a>
            <div class="bento-icon">
                <i data-lucide="${proj.icon}" style="width:24px;height:24px;"></i>
            </div>
            <h3>${proj.title}</h3>
            <p>${proj.description}</p>
            <div class="bento-tags">${tagsHTML}</div>
        `;

        bentoGrid.appendChild(card);
    });

    // Re-init icons
    lucide.createIcons();

    // ---------- GSAP Animations ----------
    gsap.registerPlugin(ScrollTrigger);

    // Reveal animations
    gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                toggleActions: 'play none none none',
            }
        });
    });

    // Stagger bento cards
    gsap.fromTo('#bento-grid .glass-card',
        { opacity: 0, y: 40 },
        {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '#bento-grid',
                start: 'top 85%',
                toggleActions: 'play none none none',
            }
        }
    );

    // Marquee entrance
    gsap.from('.marquee-wrapper', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        scrollTrigger: {
            trigger: '.marquee-wrapper',
            start: 'top 85%',
        }
    });

    // Contact info stagger
    gsap.from('.contact-info-item', {
        opacity: 0,
        x: -20,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.contact-grid',
            start: 'top 80%',
        }
    });

    // Skill category list items stagger
    document.querySelectorAll('.skill-list').forEach(list => {
        gsap.from(list.querySelectorAll('li'), {
            opacity: 0,
            x: -15,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: list,
                start: 'top 85%',
            }
        });
    });

    // ---------- Navbar Indicator ----------
    const pillNav = document.getElementById('pill-nav');
    const indicator = document.getElementById('nav-indicator');
    const navLinks = pillNav.querySelectorAll('a');

    function moveIndicator(el) {
        if (!el) return;
        const navRect = pillNav.getBoundingClientRect();
        const elRect = el.getBoundingClientRect();
        indicator.style.left = (elRect.left - navRect.left) + 'px';
        indicator.style.width = elRect.width + 'px';
    }

    // Initial position
    const activeLink = pillNav.querySelector('a.active');
    if (activeLink) {
        // Delay to allow layout
        requestAnimationFrame(() => moveIndicator(activeLink));
    }

    // Active section detection on scroll
    const sectionIds = ['home', 'skills', 'assignments', 'contact'];
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY + 200;

        let currentSection = sectionIds[0];
        sectionIds.forEach(id => {
            const section = document.getElementById(id);
            if (section && section.offsetTop <= scrollY) {
                currentSection = id;
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === currentSection) {
                link.classList.add('active');
                moveIndicator(link);
            }
        });

        // Pill nav scroll effect
        if (window.scrollY > 50) {
            pillNav.classList.add('scrolled');
        } else {
            pillNav.classList.remove('scrolled');
        }
    });

    // Click handler for smooth nav
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-section');
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// ---------- Mobile Menu ----------
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenuOverlay.classList.add('open');
});

document.getElementById('mobile-close-btn').addEventListener('click', closeMobileMenu);

function closeMobileMenu() {
    mobileMenuOverlay.classList.remove('open');
}

// ---------- Contact Form ----------
function handleFormSubmit() {
    const form = document.getElementById('contact-form');
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;

    btn.innerHTML = `
        <span style="opacity:0.8;">Sent!</span>
        <i data-lucide="check" style="width:18px;height:18px;"></i>
    `;
    btn.style.background = 'linear-gradient(135deg, #10b981, #22c55e)';
    lucide.createIcons();

    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        lucide.createIcons();
        form.reset();
    }, 2500);
}
