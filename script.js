// Yash Chaudhary - Exceptional Portfolio Logic

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Unified Scroll Reveal Observer
    const revealOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: stop observing once revealed
                // revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    // Apply reveal to sections and key items
    const revealElements = document.querySelectorAll('.fade-in, .bento-card, .skill-card, .project-spotlight-card, .connect-card');
    revealElements.forEach(el => {
        el.classList.add('is-hidden'); // Custom class for initial state
        revealObserver.observe(el);
    });

    // 2. Parallax Effect for Background Blobs
    document.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX * -0.02);
        const moveY = (e.clientY * -0.02);
        
        const blobs = document.querySelectorAll('.blob');
        blobs.forEach((blob, index) => {
            const factor = (index + 1) * 0.5;
            blob.style.transform = `translate(${moveX * factor}px, ${moveY * factor}px)`;
        });
        
        // Also a slight parallax for the profile image wrapper
        const profileContainer = document.querySelector('.image-wrapper');
        if (profileContainer) {
            const imgMoveX = (e.clientX * 0.01);
            const imgMoveY = (e.clientY * 0.01);
            profileContainer.style.transform = `translate(${imgMoveX}px, ${imgMoveY}px)`;
        }
    });

    // 3. Smooth Scrolling for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 100, // Account for fixed nav
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Horizontal Scroll Scroll-Hint (optional)
    const projectScroll = document.querySelector('.horizontal-scroll');
    if (projectScroll) {
        projectScroll.addEventListener('wheel', (evt) => {
            if (Math.abs(evt.deltaX) < Math.abs(evt.deltaY)) {
                // If scrolling mostly vertically, still allow the project area to scroll horizontally
                // projectScroll.scrollLeft += evt.deltaY;
            }
        });
    }

    // 5. Professional Tabs for Certifications
    const tabTriggers = document.querySelectorAll('.tab-trigger');
    const tabPanes = document.querySelectorAll('.tab-pane');

    if (tabTriggers.length > 0) {
        tabTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const target = trigger.getAttribute('data-target');

                // Update active trigger
                tabTriggers.forEach(t => t.classList.remove('active'));
                trigger.classList.add('active');

                // Update active pane
                tabPanes.forEach(pane => {
                    pane.classList.remove('active');
                    if (pane.id === target) {
                        pane.classList.add('active');
                    }
                });
            });
        });
    }

    // 6. Enhanced Lightbox for Active Certification
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    const lightboxImg = document.createElement('img');
    lightboxImg.className = 'lightbox-img';
    lightbox.appendChild(lightboxImg);
    document.body.appendChild(lightbox);

    document.addEventListener('click', (e) => {
        if (e.target.closest('.cert-preview img')) {
            lightboxImg.src = e.target.src;
            lightbox.classList.add('active');
        }
        if (e.target.classList.contains('lightbox')) {
            lightbox.classList.remove('active');
        }
    });

    // 6. Dynamic Year for Copyright
    const yearElement = document.querySelector('.copyright');
    if (yearElement) {
        yearElement.innerHTML = `&copy; ${new Date().getFullYear()} Yash Chaudhary. Architecting the Future.`;
    }

    // 6. Typing Effect Logic (Manual Implementation for Tagline)
    const heroH1 = document.querySelector('.hero-text h1');
    if (heroH1) {
        // Initial state is already handled by CSS fade-in
        // This is a simple logic to re-trigger if needed or handle more complex sequences
    }
});

// Extra dynamic styles for initial hidden state
const animStyles = document.createElement('style');
animStyles.textContent = `
    .is-hidden {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 1s cubic-bezier(0.22, 1, 0.36, 1), transform 1s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .is-hidden.is-visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    /* Reveal Staggering */
    .hero .fade-in:nth-child(1) { transition-delay: 0.1s; }
    .hero .fade-in:nth-child(2) { transition-delay: 0.2s; }
    .hero .fade-in:nth-child(3) { transition-delay: 0.3s; }
    .hero .fade-in:nth-child(4) { transition-delay: 0.4s; }
    
    .bento-card:nth-child(2) { transition-delay: 0.2s; }
    .bento-grid .skill-card:nth-child(1) { transition-delay: 0.1s; }
    .bento-grid .skill-card:nth-child(2) { transition-delay: 0.2s; }
    .bento-grid .skill-card:nth-child(3) { transition-delay: 0.3s; }
    
    /* Project Card Hover Shadows */
    .project-spotlight-card:hover {
        box-shadow: 0 30px 60px rgba(0,0,0,0.1);
    }
`;
document.head.appendChild(animStyles);
