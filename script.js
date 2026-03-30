// Initialize Lucide Icons
lucide.createIcons();

// --- LOADER ---
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1000);
});

// --- HERO CANVAS PARTICLES ---
const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

class Particle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.1;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }
    draw() {
        ctx.fillStyle = `rgba(255, 30, 30, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < 100; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', () => {
    resizeCanvas();
    initParticles();
});

// Initialize Hero Background
resizeCanvas();
initParticles();
animateParticles();

// --- CUSTOM CURSOR LOGIC ---
const cursor = document.getElementById('custom-cursor');
const outline = document.getElementById('cursor-outline');

if (window.innerWidth > 768) {
    window.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        setTimeout(() => {
            outline.style.left = (e.clientX - 10) + 'px';
            outline.style.top = (e.clientY - 10) + 'px';
        }, 50);
    });

    document.querySelectorAll('a, button, input, textarea').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2.5)';
            outline.style.transform = 'scale(1.5)';
            outline.style.borderColor = '#ffffff';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            outline.style.transform = 'scale(1)';
            outline.style.borderColor = '#ff1e1e';
        });
    });
}

// --- SCROLL ANIMATIONS (Intersection Observer) ---
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Special case for skills section
            if(entry.target.id === 'about') {
                document.querySelectorAll('.progress-fill').forEach(bar => {
                    bar.style.width = bar.getAttribute('data-width');
                });
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal, #about').forEach(el => observer.observe(el));

// --- CONTACT FORM HANDLING ---
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerText;
        
        btn.innerText = 'SENDING...';
        btn.disabled = true;

        // Simulate API/Form Submission delay
        setTimeout(() => {
            btn.innerText = 'SENT!';
            contactForm.reset();
            formStatus.classList.remove('hidden');
            
            setTimeout(() => {
                formStatus.classList.add('hidden');
                btn.innerText = originalText;
                btn.disabled = false;
            }, 4000);
        }, 1500);
    });
}

// --- NAV INTERACTION ON SCROLL ---
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.padding = '1rem 3rem';
        nav.classList.add('shadow-xl');
    } else {
        nav.style.padding = '1.5rem 3rem';
        nav.classList.remove('shadow-xl');
    }
});