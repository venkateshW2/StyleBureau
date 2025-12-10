/**
 * Main JavaScript Entry Point
 * The Style Bureau Website
 */

// App Configuration
const APP_CONFIG = {
    whatsappNumber: '919876543210', // UPDATE THIS with your WhatsApp Business number
    instagramUsername: 'thestylebureau', // UPDATE THIS if needed
    googleSheetsUrl: '', // UPDATE THIS with your Google Apps Script URL
    notificationEmail: 'thestylebureau2@gmail.com' // UPDATE THIS
};


// Utility Functions
const utils = {
    // Smooth scroll to element
    scrollTo: (element, offset = 80) => {
        const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    },

    // Debounce function for performance
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Check if element is in viewport
    isInViewport: (element) => {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    },

    // Show/hide element
    toggleElement: (element, show) => {
        if (show) {
            element.classList.remove('hidden');
        } else {
            element.classList.add('hidden');
        }
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('The Style Bureau - Website Initialized');

    // Initialize scroll animations
    initScrollAnimations();

    // Initialize smooth scroll for anchor links
    initSmoothScroll();
});

// Smooth scroll for all anchor links
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const targetId = href.substring(1);
            const target = document.getElementById(targetId);

            if (target) {
                utils.scrollTo(target);

                // Close mobile menu if open
                const mobileMenu = document.getElementById('mobile-menu');
                const hamburger = document.getElementById('hamburger-btn');
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });
    });
}

// Basic scroll animations (fade in on scroll)
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

// Helper function for scrolling to form from contact options
function scrollToForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        utils.scrollTo(form, 100);
    }
}

// Export for use in other modules
window.APP_CONFIG = APP_CONFIG;
window.utils = utils;
