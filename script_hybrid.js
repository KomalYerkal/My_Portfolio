// ==========================================
// HYBRID PORTFOLIO JAVASCRIPT
// ==========================================

// Smooth Scrolling for Navigation Links
document.querySelectorAll('.nav-link, a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');

        if (targetId && targetId !== '#') {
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

// Skill Progress Bars Animation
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

// Parallax Effect for Projects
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
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Show success message in CLI style
        const cliBody = document.querySelector('.cli-body');
        const successMsg = document.createElement('div');
        successMsg.className = 'cli-output';
        successMsg.innerHTML = `
            <p><span class="cli-success">✓</span> Message sent successfully!</p>
            <p><span class="cli-prompt">$</span> Thank you for reaching out. I'll get back to you soon.</p>
        `;

        cliBody.appendChild(successMsg);

        // Reset form
        contactForm.reset();

        // Remove success message after 5 seconds
        setTimeout(() => {
            successMsg.remove();
        }, 5000);

        console.log('Form submitted successfully');
    });
}

// Scroll Animations for Elements
const observeElements = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

// Animate cards on scroll
document.querySelectorAll('.bento-card, .cert-card, .project-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observeElements.observe(card);
});

// Navbar Active Link on Scroll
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
});

// Console Welcome Message
console.log('%c👋 Welcome to Komal\'s Portfolio!', 'color: #c0ff00; font-size: 24px; font-weight: bold;');
console.log('%c🚀 Hybrid Design - Best of Both Worlds', 'color: #c5c6c7; font-size: 16px;');
console.log('%c💼 Looking for internship opportunities!', 'color: #c5c6c7; font-size: 14px;');

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    console.log('Hybrid Portfolio loaded successfully!');

    // Add smooth reveal to hero section
    const hero = document.querySelector('.home-section');
    if (hero) {
        hero.style.opacity = '1';
    }
});

// Handle External Links
document.querySelectorAll('a[href^="http"]').forEach(link => {
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    // Press 'Home' to scroll to top
    if (e.key === 'Home') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});
