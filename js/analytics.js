/**
 * Analytics & Event Tracking
 * Google Analytics 4 custom events
 */

// Check if GA4 is loaded
function isGALoaded() {
    return typeof gtag !== 'undefined';
}

// Track CTA button clicks
document.addEventListener('DOMContentLoaded', () => {
    // Track primary and secondary CTA buttons
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const buttonText = e.target.textContent.trim();
            trackEvent('cta_click', 'Engagement', buttonText);
        });
    });

    // Track service card clicks
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            const serviceName = card.querySelector('.service-title')?.textContent || `Service ${index + 1}`;
            trackEvent('service_view', 'Services', serviceName);
        });
    });

    // Track navigation clicks
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const linkText = e.target.textContent.trim();
            trackEvent('navigation_click', 'Navigation', linkText);
        });
    });

    // Track scroll depth
    trackScrollDepth();

    // Track time on page
    trackTimeOnPage();
});

// Generic event tracking function
function trackEvent(eventName, category, label, value = null) {
    if (!isGALoaded()) {
        console.log('[Analytics] Event:', eventName, category, label, value);
        return;
    }

    const eventData = {
        event_category: category,
        event_label: label
    };

    if (value !== null) {
        eventData.value = value;
    }

    gtag('event', eventName, eventData);
    console.log('[Analytics] Tracked:', eventName, eventData);
}

// Scroll depth tracking
function trackScrollDepth() {
    let maxScroll = 0;
    const milestones = [25, 50, 75, 100];
    const tracked = new Set();

    const trackScroll = () => {
        const scrollPercentage = Math.round(
            (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
        );

        if (scrollPercentage > maxScroll) {
            maxScroll = scrollPercentage;

            milestones.forEach(milestone => {
                if (scrollPercentage >= milestone && !tracked.has(milestone)) {
                    tracked.add(milestone);
                    trackEvent('scroll_depth', 'Engagement', `${milestone}%`, milestone);
                }
            });
        }
    };

    // Debounced scroll listener
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(trackScroll, 100);
    });
}

// Time on page tracking
function trackTimeOnPage() {
    let timeOnPage = 0;
    const milestones = [30, 60, 120, 300]; // 30s, 1min, 2min, 5min
    const tracked = new Set();

    setInterval(() => {
        timeOnPage += 10; // Increment every 10 seconds

        milestones.forEach(milestone => {
            if (timeOnPage >= milestone && !tracked.has(milestone)) {
                tracked.add(milestone);
                const label = milestone < 60 ? `${milestone}s` : `${Math.floor(milestone / 60)}min`;
                trackEvent('time_on_page', 'Engagement', label, milestone);
            }
        });
    }, 10000); // Check every 10 seconds
}

// Track outbound links
document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;

    const href = link.getAttribute('href');
    if (href && (href.startsWith('http') || href.startsWith('mailto:'))) {
        const destination = href.startsWith('mailto:') ? 'Email' : new URL(href).hostname;
        trackEvent('outbound_click', 'Outbound', destination);
    }
});

// Track form interactions
const formInputs = document.querySelectorAll('#contactForm input, #contactForm textarea');
formInputs.forEach(input => {
    let interacted = false;

    input.addEventListener('focus', () => {
        if (!interacted) {
            interacted = true;
            trackEvent('form_interaction', 'Contact', 'Form Started');
        }
    });
});

// Export track function for use in other scripts
window.trackEvent = trackEvent;

// Log analytics status
console.log('[Analytics] GA4 Status:', isGALoaded() ? 'Loaded' : 'Not configured (tracking to console)');
