/**
 * The Style Bureau - Homepage Scripts
 */

// WhatsApp Contact
function openWhatsApp() {
    const phone = '919876543210'; // UPDATE THIS WITH YOUR ACTUAL NUMBER
    const message = encodeURIComponent("Hello! I'm interested in The Style Bureau's styling services.");
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
}

// Instagram Contact
function openInstagram() {
    window.open('https://ig.me/m/thestylebureau', '_blank');
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== DYNAMIC EDITORIAL GALLERY =====
const HERO_IMAGES_FOLDER = 'assets/hero-images/';
let allImages = [];
let panelConfigs = [];

// Hero images auto-detection system initialized

// Function to automatically detect and load all images from hero-images folder
async function loadHeroImages() {
    try {
        // Fetch the images.json manifest file
        const response = await fetch(HERO_IMAGES_FOLDER + 'images.json');

        if (!response.ok) {
            console.error('❌ images.json not found. Please run the update script.');
            return;
        }

        const imageList = await response.json();

        // Load all images
        const imagePromises = imageList.map(async (imageName) => {
            const imgPath = HERO_IMAGES_FOLDER + imageName;
            return new Promise((resolve) => {
                const img = new Image();
                img.onload = () => resolve(imgPath);
                img.onerror = () => {
                    console.warn(`Failed to load: ${imageName}`);
                    resolve(null);
                };
                img.src = imgPath;
            });
        });

        const results = await Promise.all(imagePromises);
        allImages = results.filter(path => path !== null);

        if (allImages.length > 0) {
            initEditorialGallery();
        } else {
            console.error('❌ No images loaded! Check the hero-images folder.');
        }
    } catch (error) {
        console.error('❌ Error loading hero images:', error);
    }
}

function initEditorialGallery() {
    const panels = document.querySelectorAll('.hero-image-panel');

    if (allImages.length === 0) {
        console.error('No images found in hero-images folder');
        return;
    }

    // Distribute images across panels
    const leftPanelImages = [];
    const rightPanelImages = [];

    allImages.forEach((imgPath, index) => {
        if (index % 2 === 0) {
            leftPanelImages.push(imgPath);
        } else {
            rightPanelImages.push(imgPath);
        }
    });

    // If odd number of images, add an extra to one panel
    if (leftPanelImages.length === 0) leftPanelImages.push(...allImages.slice(0, Math.ceil(allImages.length / 2)));
    if (rightPanelImages.length === 0) rightPanelImages.push(...allImages.slice(Math.ceil(allImages.length / 2)));

    panels.forEach(panel => {
        const panelType = panel.dataset.panel;
        const imagesToUse = panelType === 'left' ? leftPanelImages : rightPanelImages;

        // Create image elements
        imagesToUse.forEach((imgPath, index) => {
            const img = document.createElement('img');
            img.src = imgPath;
            img.alt = 'Editorial fashion';
            if (index === 0) img.classList.add('active');
            panel.appendChild(img);
        });

        // Store config for rotation
        panelConfigs.push({
            panel: panel,
            images: panel.querySelectorAll('img'),
            currentIndex: 0
        });
    });

    // Start rotation
    panelConfigs.forEach((config) => {
        setInterval(() => {
            // Fade out current
            config.images[config.currentIndex].classList.remove('active');

            // Move to next image
            config.currentIndex = (config.currentIndex + 1) % config.images.length;

            // Fade in next
            config.images[config.currentIndex].classList.add('active');
        }, 5000); // Change every 5 seconds
    });
}

// Subtle parallax on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const panels = document.querySelectorAll('.hero-image-panel');

    panels.forEach((panel, index) => {
        const speed = index === 0 ? 0.15 : 0.25;
        panel.style.transform = `translateY(${scrolled * speed}px)`;
    });
}, { passive: true });

// Initialize on load
window.addEventListener('load', loadHeroImages);
