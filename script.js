// ==========================================
// ULTRA ENHANCED PORTFOLIO - ALL ANIMATIONS
// ==========================================

// ==========================================
// 1. CURSOR TRAIL EFFECT
// ==========================================
class CursorTrail {
    constructor() {
        this.particles = [];
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            this.createParticle(e.clientX, e.clientY);
        });
        this.animate();
    }

    createParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'cursor-particle';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        document.body.appendChild(particle);

        this.particles.push({
            element: particle,
            life: 1
        });

        setTimeout(() => {
            particle.remove();
        }, 1000);
    }

    animate() {
        this.particles = this.particles.filter(p => {
            p.life -= 0.02;
            if (p.life <= 0) {
                p.element.remove();
                return false;
            }
            p.element.style.opacity = p.life;
            return true;
        });
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize cursor trail
const cursorTrail = new CursorTrail();

// ==========================================
// 2. TYPING ANIMATION FOR HERO TITLE
// ==========================================
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Apply typing effect when page loads
window.addEventListener('load', () => {
    const titleLines = document.querySelectorAll('.title-line');
    if (titleLines.length >= 2) {
        setTimeout(() => {
            typeWriter(titleLines[0], 'KOMAL', 150);
        }, 500);
        setTimeout(() => {
            typeWriter(titleLines[1], 'YERKAL', 150);
        }, 1500);
    }
});

// ==========================================
// 3. SCROLL PROGRESS BAR
// ==========================================
function updateScrollProgress() {
    const scrollProgress = document.querySelector('.scroll-progress');
    if (!scrollProgress) return;

    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
}

window.addEventListener('scroll', updateScrollProgress);

// Create scroll progress bar
document.addEventListener('DOMContentLoaded', () => {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress-container';
    progressBar.innerHTML = '<div class="scroll-progress"></div>';
    document.body.appendChild(progressBar);
});

// ==========================================
// 4. COUNTER ANIMATIONS FOR STATS
// ==========================================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    updateCounter();
}

const observeCounters = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target;
            const text = statNumber.textContent;

            // Extract number if it contains one
            const match = text.match(/\d+/);
            if (match) {
                const targetNumber = parseInt(match[0]);
                const suffix = text.replace(/\d+/, '');

                let current = 0;
                const duration = 2000;
                const increment = targetNumber / (duration / 16);

                function update() {
                    current += increment;
                    if (current < targetNumber) {
                        statNumber.textContent = Math.floor(current) + suffix;
                        requestAnimationFrame(update);
                    } else {
                        statNumber.textContent = targetNumber + suffix;
                    }
                }
                update();
            }
            observeCounters.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(stat => {
    observeCounters.observe(stat);
});

// ==========================================
// 5. MAGNETIC BUTTON EFFECT
// ==========================================
document.querySelectorAll('.cta-button, .project-btn, .cert-view-btn').forEach(button => {
    button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        button.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });

    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translate(0, 0)';
    });
});

// ==========================================
// 6. GLITCH EFFECT ON PROFILE IMAGE
// ==========================================
const profileImage = document.querySelector('.profile-image');
if (profileImage) {
    let glitchInterval;

    profileImage.addEventListener('mouseenter', () => {
        let count = 0;
        glitchInterval = setInterval(() => {
            if (count < 5) {
                profileImage.classList.add('glitch');
                setTimeout(() => {
                    profileImage.classList.remove('glitch');
                }, 100);
                count++;
            } else {
                clearInterval(glitchInterval);
            }
        }, 200);
    });

    // 3D tilt effect
    profileImage.addEventListener('mousemove', (e) => {
        const rect = profileImage.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        profileImage.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    profileImage.addEventListener('mouseleave', () => {
        profileImage.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        clearInterval(glitchInterval);
    });
}

// ==========================================
// 7. FLOATING TECH ICONS
// ==========================================
function createFloatingIcons() {
    const icons = ['{ }', '</>', '< >', '[ ]', '( )', '01', '10', 'fn', 'var', 'let'];
    const container = document.querySelector('.home-section');

    if (!container) return;

    for (let i = 0; i < 15; i++) {
        const icon = document.createElement('div');
        icon.className = 'floating-icon';
        icon.textContent = icons[Math.floor(Math.random() * icons.length)];
        icon.style.left = Math.random() * 100 + '%';
        icon.style.top = Math.random() * 100 + '%';
        icon.style.animationDelay = Math.random() * 5 + 's';
        icon.style.animationDuration = (10 + Math.random() * 10) + 's';
        container.appendChild(icon);
    }
}

document.addEventListener('DOMContentLoaded', createFloatingIcons);

// ==========================================
// 8. GRADIENT BORDER ANIMATION
// ==========================================
document.querySelectorAll('.glass-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.classList.add('gradient-border');
    });

    card.addEventListener('mouseleave', function () {
        this.classList.remove('gradient-border');
    });
});

// ==========================================
// SKILL PROGRESS BARS ANIMATION
// ==========================================
const observeSkills = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                const progress = bar.getAttribute('data-progress');
                setTimeout(() => {
                    bar.style.width = progress + '%';
                }, 200);
            });
            observeSkills.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

const skillsSection = document.querySelector('.skills-section');
if (skillsSection) {
    observeSkills.observe(skillsSection);
}

// ==========================================
// PARALLAX EFFECT FOR PROJECTS
// ==========================================
window.addEventListener('scroll', () => {
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const scrolled = window.pageYOffset;

        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const image = card.querySelector('.project-image');
            if (image) {
                const speed = 0.3;
                const yPos = -(rect.top * speed);
                image.style.transform = `translateY(${yPos}px)`;
            }
        }
    });

    // Parallax for particles
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
        const speed = 0.1 + (index * 0.05);
        const yPos = window.pageYOffset * speed;
        particle.style.transform = `translateY(${yPos}px)`;
    });
});

// ==========================================
// SCROLL ANIMATIONS FOR ELEMENTS
// ==========================================
const observeElements = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.bento-card, .cert-card, .project-card, .skill-category, .social-card').forEach(card => {
    observeElements.observe(card);
});

// ==========================================
// NAVBAR ACTIVE LINK & BACKGROUND
// ==========================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });

    // Navbar background
    const navbar = document.querySelector('.nav-bar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 15, 0.98)';
        navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.background = 'rgba(10, 10, 15, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// ==========================================
// SMOOTH SCROLLING
// ==========================================
document.querySelectorAll('.nav-link, a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const targetId = href;
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ==========================================
// VIDEO MODAL CONTROLS
// ==========================================
const videoModal = document.getElementById('droneVideo');
if (videoModal) {
    videoModal.addEventListener('click', function (e) {
        if (e.target === this) {
            this.style.display = 'none';
            const video = this.querySelector('video');
            if (video) {
                video.pause();
                video.currentTime = 0;
            }
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && videoModal.style.display === 'block') {
            videoModal.style.display = 'none';
            const video = videoModal.querySelector('video');
            if (video) {
                video.pause();
                video.currentTime = 0;
            }
        }
    });
}

// ==========================================
// PARTICLE ENHANCEMENT
// ==========================================
function createParticles() {
    const particlesContainer = document.querySelector('.particles-bg');
    if (!particlesContainer) return;

    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.animationDuration = (12 + Math.random() * 8) + 's';
        particlesContainer.appendChild(particle);
    }
}

document.addEventListener('DOMContentLoaded', createParticles);

// ==========================================
// KEYBOARD NAVIGATION
// ==========================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Home') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (e.key === 'End') {
        e.preventDefault();
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }
});

// ==========================================
// HANDLE EXTERNAL LINKS
// ==========================================
document.querySelectorAll('a[href^="http"]').forEach(link => {
    if (!link.hasAttribute('target')) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
    }
});

// ==========================================
// CONSOLE WELCOME MESSAGE
// ==========================================
console.log('%c👋 Welcome to Komal\'s Portfolio!', 'color: #c0ff00; font-size: 24px; font-weight: bold;');
console.log('%c🚀 Ultra Enhanced Design with ALL Animations!', 'color: #c5c6c7; font-size: 16px;');
console.log('%c✨ Cursor Trail | ⌨️ Typing Effect | 📊 Progress Bar', 'color: #c5c6c7; font-size: 14px;');
console.log('%c🎯 Counters | 🌈 Gradients | 🧲 Magnetic Buttons', 'color: #c5c6c7; font-size: 14px;');
console.log('%c💼 Looking for internship opportunities!', 'color: #c5c6c7; font-size: 14px;');
console.log('%c📧 Contact: isaaz200623@gmail.com', 'color: #c0ff00; font-size: 14px;');

// ==========================================
// LOADING ANIMATION
// ==========================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    console.log('✅ Portfolio loaded with ALL animations!');
});
