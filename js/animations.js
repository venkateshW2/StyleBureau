/**
 * GSAP Animations
 * Advanced scroll-based and interactive animations
 */

// Wait for GSAP to load
window.addEventListener('load', () => {
    if (typeof gsap === 'undefined') {
        console.warn('GSAP not loaded - animations disabled');
        return;
    }

    // Register ScrollTrigger plugin
    if (typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    // Page load animation sequence
    pageLoadAnimation();

    // Scroll-triggered animations
    scrollAnimations();

    // Magnetic button effect (desktop only)
    if (window.innerWidth >= 1024) {
        magneticButtons();
    }
});

// Page load animation
function pageLoadAnimation() {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Animate hero elements
    tl.from('.hero .marquee-container', {
        opacity: 0,
        y: 30,
        duration: 1
    })
    .from('.hero .divider', {
        scaleX: 0,
        duration: 0.6
    }, '-=0.5')
    .from('.hero .fade-in', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.2
    }, '-=0.4');
}

// Scroll-triggered animations
function scrollAnimations() {
    if (typeof ScrollTrigger === 'undefined') return;

    // Service cards stagger animation
    gsap.from('.service-card', {
        scrollTrigger: {
            trigger: '#services',
            start: 'top 75%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
    });

    // Process steps animation
    gsap.from('.step', {
        scrollTrigger: {
            trigger: '#process',
            start: 'top 75%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });

    // Contact options animation
    gsap.from('.contact-option', {
        scrollTrigger: {
            trigger: '.contact-option',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
    });

    // Generic fade-in animations for remaining elements
    gsap.utils.toArray('.fade-in').forEach(element => {
        gsap.from(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: 'power2.out'
        });
    });
}

// Magnetic button effect (desktop only)
function magneticButtons() {
    const magneticBtns = document.querySelectorAll('.btn-primary, .btn-secondary');

    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(btn, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.5)'
            });
        });

        // Click animation
        btn.addEventListener('click', () => {
            gsap.to(btn, {
                scale: 0.95,
                duration: 0.1,
                yoyo: true,
                repeat: 1,
                ease: 'power2.inOut'
            });
        });
    });
}

// Parallax effect for blob shapes (optional - very subtle)
if (typeof ScrollTrigger !== 'undefined' && window.innerWidth >= 1024) {
    gsap.to('#blob-1', {
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1
        },
        y: 100,
        rotation: 10,
        ease: 'none'
    });

    gsap.to('#blob-2', {
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1
        },
        y: -100,
        rotation: -10,
        ease: 'none'
    });
}

// Reduced motion preference
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.globalTimeline.timeScale(100); // Fast forward all animations
    ScrollTrigger.refresh();
}
