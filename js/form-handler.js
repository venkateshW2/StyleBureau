/**
 * Form Handling & Contact Integration
 * Handles form validation, submission, WhatsApp, and Instagram
 */

// Form validation and submission
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            message: document.getElementById('message').value.trim(),
            source: 'Website Contact Form',
            timestamp: new Date().toISOString()
        };

        // Validate form
        const validation = validateForm(formData);
        if (!validation.isValid) {
            showFormMessage(validation.errors.join('<br>'), 'error');
            return;
        }

        // Show loading state
        setFormLoading(true);

        // Submit form
        try {
            const result = await submitToGoogleSheets(formData);

            if (result.success) {
                showFormMessage('Thank you for your inquiry! We\'ll be in touch soon.', 'success');
                contactForm.reset();

                // Track event in analytics
                trackEvent('form_submit', 'Contact', 'Success');
            } else {
                throw new Error('Submission failed');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            showFormMessage('There was an error submitting your form. Please try WhatsApp or Instagram instead.', 'error');
            trackEvent('form_submit', 'Contact', 'Error');
        } finally {
            setFormLoading(false);
        }
    });
}

// Form validation
function validateForm(data) {
    const errors = [];

    // Name validation
    if (!data.name || data.name.length < 2) {
        errors.push('Please enter your name (at least 2 characters)');
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        errors.push('Please enter a valid email address');
    }

    // Phone validation (optional but if provided, must be valid)
    if (data.phone) {
        const phoneRegex = /^[\d\s\+\-\(\)]+$/;
        if (!phoneRegex.test(data.phone) || data.phone.replace(/\D/g, '').length < 10) {
            errors.push('Please enter a valid phone number');
        }
    }

    // Message validation
    if (!data.message || data.message.length < 10) {
        errors.push('Please provide more details about your style goals (at least 10 characters)');
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

// Submit to Google Sheets
async function submitToGoogleSheets(formData) {
    // Get Google Apps Script URL from config
    const scriptUrl = window.APP_CONFIG.googleSheetsUrl;

    // If no URL configured, simulate success (for testing)
    if (!scriptUrl || scriptUrl === '') {
        console.warn('Google Sheets URL not configured. Form data:', formData);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        return { success: true };
    }

    try {
        const response = await fetch(scriptUrl, {
            method: 'POST',
            mode: 'no-cors', // Required for Google Apps Script
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        // Note: no-cors mode doesn't allow reading response
        // We assume success if no error thrown
        return { success: true };

    } catch (error) {
        console.error('Google Sheets submission error:', error);
        return { success: false, error: error.message };
    }
}

// Show form message
function showFormMessage(message, type) {
    const messageDiv = document.querySelector('.form-message');
    if (!messageDiv) return;

    messageDiv.innerHTML = message;
    messageDiv.className = `form-message ${type}`;
    messageDiv.classList.remove('hidden');

    // Auto-hide success messages after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            messageDiv.classList.add('hidden');
        }, 5000);
    }
}

// Set form loading state
function setFormLoading(isLoading) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');

    if (isLoading) {
        submitBtn.disabled = true;
        btnText.classList.add('hidden');
        btnLoading.classList.remove('hidden');
    } else {
        submitBtn.disabled = false;
        btnText.classList.remove('hidden');
        btnLoading.classList.add('hidden');
    }
}

// WhatsApp Integration
function openWhatsApp() {
    const phoneNumber = window.APP_CONFIG.whatsappNumber;
    const message = encodeURIComponent(
        "Hello! I'm interested in The Style Bureau's personal styling services. I'd like to discuss my requirements."
    );

    const url = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(url, '_blank');

    // Track event
    trackEvent('whatsapp_click', 'Contact', 'WhatsApp Business');
}

// Instagram Integration
function openInstagram() {
    const username = window.APP_CONFIG.instagramUsername;
    const url = `https://ig.me/m/${username}`;

    window.open(url, '_blank');

    // Track event
    trackEvent('instagram_dm_click', 'Contact', 'Instagram DM');
}

// Track events (placeholder - will be used by analytics.js)
function trackEvent(eventName, category, label) {
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, {
            event_category: category,
            event_label: label
        });
    }
    console.log('Event tracked:', eventName, category, label);
}

// Make functions globally available
window.openWhatsApp = openWhatsApp;
window.openInstagram = openInstagram;
