# THE STYLE BUREAU - DESIGN SYSTEM & IMPLEMENTATION GUIDE

**Project:** Style Bureau Website Redesign
**Version:** 1.0
**Last Updated:** October 25, 2024
**Status:** Ready for Implementation

---

## TABLE OF CONTENTS

1. [Project Overview](#1-project-overview)
2. [Brand Identity](#2-brand-identity)
3. [Design Philosophy](#3-design-philosophy)
4. [Color System](#4-color-system)
5. [Typography System](#5-typography-system)
6. [Layout & Spacing](#6-layout--spacing)
7. [Component Library](#7-component-library)
8. [Animation System](#8-animation-system)
9. [Technical Stack](#9-technical-stack)
10. [Folder Structure](#10-folder-structure)
11. [Feature Specifications](#11-feature-specifications)
12. [Integration Guide](#12-integration-guide)
13. [Implementation Checklist](#13-implementation-checklist)
14. [Deployment Guide](#14-deployment-guide)
15. [Maintenance & Updates](#15-maintenance--updates)

---

## 1. PROJECT OVERVIEW

### Vision
Transform The Style Bureau's landing page into a professional, luxury website that reflects the brand's positioning as a personal curator of elevated style for global Indian clientele.

### Goals
- Create warm, inviting yet exclusive digital experience
- Implement sophisticated animations and motion graphics
- Ensure fully responsive design across all devices
- Integrate analytics and contact mechanisms
- Deploy production-ready website for immediate hosting

### Target Audience
- Global Indian clientele (India, USA, UK, Middle East)
- Age: 28-55 years
- Income: Premium/Luxury segment
- Values: Quality, heritage, modern sophistication, personal service

### Reference Inspirations
1. **fspee.com** - Clean header design, typography hierarchy
2. **soil-net.jp** - Minimalist spacing, neutral elegant palette
3. **goldenthinking.io** - Hero text movement, looping marquee effect

### Brand Positioning
**Chanel/Hermès Approach:**
- Timeless, understated luxury
- Warm & inviting + Modern minimalism
- Subtle cultural integration (Indian elements)
- Comfortable & understood + Exclusive & special
- Text-focused with abstract visuals and subtle animations

---

## 2. BRAND IDENTITY

### Brand Essence
"Your Personal Curator of Elevated Style"

### Brand Attributes
- **Sophisticated** - Refined taste without pretension
- **Personal** - Intimate, understanding, tailored approach
- **Knowledgeable** - Expert guidance across global and Indian fashion
- **Timeless** - Classic elegance over fleeting trends
- **Accessible** - Approachable luxury, not intimidating

### Brand Voice
- Tone: Warm, confident, cultured
- Language: Conversational yet polished
- Avoid: Jargon, overly formal, condescending

### Services Overview
1. Bespoke Personal Shopping
2. Wardrobe Curation
3. Virtual Consultations
4. Occasion Styling
5. Sustainable Solutions
6. Seasonal Updates

**Note:** Pricing removed from public-facing site. "Contact for details" approach.

---

## 3. DESIGN PHILOSOPHY

### Core Principles

#### 1. Subtle Luxury
- No loud colors or aggressive contrasts
- Elegant restraint in all design decisions
- Quality over quantity in visual elements

#### 2. Warm Minimalism
- Clean layouts with breathing room
- Warm color palette (creams, golds, taupes)
- Minimal but meaningful details

#### 3. Motion with Purpose
- Animations enhance, never distract
- Smooth, sophisticated transitions
- Text-focused motion graphics

#### 4. Cultural Nuance
- Indian elements integrated subtly (colors, patterns)
- No stereotypical imagery
- Fusion of East-West aesthetics

#### 5. Accessibility First
- Readable typography (18px+ body text)
- Sufficient color contrast
- Respects reduced motion preferences
- Keyboard navigable

---

## 4. COLOR SYSTEM

### Primary Palette

```css
/* Neutrals - Foundation */
--noir-charcoal: #2B2B2B;        /* Primary text, headers */
--warm-cream: #FAF8F3;           /* Main background */
--champagne-white: #FFFFFF;      /* Section backgrounds */

/* Accent - Signature Color */
--accent-gold: #C9A961;          /* Primary accent (current gold - keeping!) */
--rich-gold: #B8934A;            /* Hover states, active elements */
--soft-gold: #E8DCC4;            /* Highlights, subtle accents */

/* Supporting Colors */
--warm-taupe: #8B7355;           /* Secondary accent, borders */
--soft-gray: #686868;            /* Secondary text, captions */
--light-sage: #A8A895;           /* Subtle Indian touch, decorative */
--blush-beige: #F0EBE3;          /* Section dividers, soft backgrounds */

/* Functional Colors */
--success-green: #7A9D7E;        /* Form success, confirmations */
--error-terracotta: #C17767;     /* Form errors, warnings */
--info-slate: #6B7280;           /* Informational elements */
```

### Color Usage Guidelines

**Text:**
- Primary headings: `--noir-charcoal`
- Body text: `--noir-charcoal` at 90% opacity
- Secondary text: `--soft-gray`
- Links: `--accent-gold` (hover: `--rich-gold`)

**Backgrounds:**
- Main: `--warm-cream`
- Cards/Sections: `--champagne-white`
- Dark sections: `--noir-charcoal` (with white text)
- Accents: `--blush-beige` for subtle separation

**Interactive Elements:**
- Buttons: `--accent-gold` background, white text
- Hover: `--rich-gold`
- Borders: `--warm-taupe` at 15-20% opacity
- Focus states: `--accent-gold` outline

### Opacity Scale
```css
--opacity-100: 1;
--opacity-90: 0.9;
--opacity-75: 0.75;
--opacity-50: 0.5;
--opacity-25: 0.25;
--opacity-10: 0.1;
--opacity-5: 0.05;
```

---

## 5. TYPOGRAPHY SYSTEM

### Font Families

```css
/* Google Fonts Import */
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=Libre+Baskerville:wght@400;700&family=Inter:wght@300;400;500;600&family=Italiana&display=swap');

/* Font Stack */
--font-display: 'Cormorant Garamond', Georgia, serif;
--font-headline: 'Libre Baskerville', 'Times New Roman', serif;
--font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-accent: 'Italiana', serif;
```

### Type Scale

#### Desktop (1024px+)
```css
--text-xs: 12px;      /* Small labels, captions */
--text-sm: 14px;      /* Navigation, buttons */
--text-base: 18px;    /* Body text */
--text-lg: 20px;      /* Large body, intros */
--text-xl: 24px;      /* H4 */
--text-2xl: 32px;     /* H3 */
--text-3xl: 48px;     /* H2 */
--text-4xl: 64px;     /* H1 */
--text-5xl: 72px;     /* Hero display */
```

#### Mobile (320px - 768px)
```css
--text-xs: 11px;
--text-sm: 13px;
--text-base: 16px;
--text-lg: 18px;
--text-xl: 20px;
--text-2xl: 24px;
--text-3xl: 32px;
--text-4xl: 36px;
--text-5xl: 40px;
```

### Typography Hierarchy

#### Heading 1 (Hero)
```css
font-family: var(--font-display);
font-size: 64px (desktop) / 36px (mobile);
font-weight: 300;
line-height: 1.2;
letter-spacing: -0.01em;
color: var(--noir-charcoal);
```

#### Heading 2 (Section Titles)
```css
font-family: var(--font-headline);
font-size: 48px (desktop) / 32px (mobile);
font-weight: 400;
line-height: 1.3;
letter-spacing: 0;
color: var(--noir-charcoal);
margin-bottom: 2rem;
```

#### Heading 3 (Subsections)
```css
font-family: var(--font-headline);
font-size: 32px (desktop) / 24px (mobile);
font-weight: 400;
line-height: 1.4;
letter-spacing: 0;
color: var(--noir-charcoal);
margin-bottom: 1rem;
```

#### Body Text
```css
font-family: var(--font-body);
font-size: 18px (desktop) / 16px (mobile);
font-weight: 400;
line-height: 1.8;
letter-spacing: 0.01em;
color: var(--noir-charcoal);
opacity: 0.9;
```

#### Accent Text (Taglines)
```css
font-family: var(--font-accent);
font-size: 20px (desktop) / 18px (mobile);
font-weight: 400;
line-height: 1.6;
letter-spacing: 0.05em;
color: var(--accent-gold);
font-style: italic;
```

#### Buttons & Navigation
```css
font-family: var(--font-body);
font-size: 14px;
font-weight: 500;
line-height: 1;
letter-spacing: 0.1em;
text-transform: uppercase;
```

### Text Styling Rules
- Max line length: 65-75 characters for readability
- Paragraph spacing: 1.5em between paragraphs
- Heading margins: 1.5x font-size above, 0.5x below
- Link underlines: 2px solid on hover, 0.3s transition

---

## 6. LAYOUT & SPACING

### Grid System (Tailwind-based)

```css
/* Container Widths */
--container-xs: 640px;
--container-sm: 768px;
--container-md: 1024px;
--container-lg: 1280px;
--container-xl: 1536px;

/* Content max-width (optimal reading) */
--content-width: 1200px;
```

### Spacing Scale

```css
/* Base unit: 4px */
--space-0: 0;
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 20px;
--space-6: 24px;
--space-8: 32px;
--space-10: 40px;
--space-12: 48px;
--space-16: 64px;
--space-20: 80px;
--space-24: 96px;
--space-32: 128px;
```

### Section Spacing

```css
/* Vertical spacing between sections */
.section {
  padding-top: 96px;      /* Desktop */
  padding-bottom: 96px;
}

@media (max-width: 768px) {
  .section {
    padding-top: 64px;    /* Mobile */
    padding-bottom: 64px;
  }
}

/* Horizontal padding */
.container {
  padding-left: 32px;     /* Desktop */
  padding-right: 32px;
}

@media (max-width: 768px) {
  .container {
    padding-left: 20px;   /* Mobile */
    padding-right: 20px;
  }
}
```

### Responsive Breakpoints

```css
/* Tailwind Custom Config */
screens: {
  'xs': '375px',      /* Small phones */
  'sm': '640px',      /* Large phones */
  'md': '768px',      /* Tablets */
  'lg': '1024px',     /* Small laptops */
  'xl': '1280px',     /* Desktops */
  '2xl': '1536px',    /* Large screens */
  '3xl': '1920px'     /* Ultra-wide */
}
```

### Layout Patterns

#### Two-Column Layout
```
Desktop: 60/40 split (text/image)
Tablet: 50/50 split
Mobile: Stack (text first)
Gap: 64px desktop / 32px mobile
```

#### Three-Column Grid (Services)
```
Desktop (xl): 3 columns
Tablet (md): 2 columns
Mobile (sm): 1 column
Gap: 48px desktop / 32px mobile
```

---

## 7. COMPONENT LIBRARY

### 7.1 HEADER / NAVIGATION

#### Desktop Header
```html
<nav class="fixed top-0 w-full bg-warm-cream/95 backdrop-blur-md z-50">
  <div class="container mx-auto flex justify-between items-center h-20">
    <!-- Logo/Wordmark -->
    <a href="#" class="text-2xl font-display text-noir-charcoal">
      The Style Bureau
    </a>

    <!-- Navigation Links -->
    <ul class="flex gap-10">
      <li><a href="#services">Services</a></li>
      <li><a href="#process">Process</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </div>
</nav>
```

**Specifications:**
- Height: 80px (5rem)
- Background: `rgba(250, 248, 243, 0.95)` with `backdrop-filter: blur(10px)`
- Border bottom: 1px solid `rgba(201, 169, 97, 0.1)`
- Fixed position with smart hide/show on scroll
- Links: 14px, uppercase, 0.1em letter-spacing
- Hover: 2px gold underline, 0.3s transition

#### Mobile Header
- Hamburger menu (right-aligned)
- Full-screen overlay menu on click
- Smooth slide-in animation (right to left)
- Close icon (X) animation from hamburger
- Menu items: Large text, stacked vertically

**Smart Scroll Behavior:**
- Scroll down: Header hides (translateY(-100%))
- Scroll up: Header shows
- At top: Always visible

---

### 7.2 HERO SECTION

#### Layout Structure
```html
<section class="hero min-h-screen flex items-center justify-center">
  <!-- Animated Marquee Text -->
  <div class="marquee-container">
    <div class="marquee-content">
      <span>YOUR PERSONAL CURATOR OF ELEVATED STYLE</span>
      <span>YOUR PERSONAL CURATOR OF ELEVATED STYLE</span>
      <span>YOUR PERSONAL CURATOR OF ELEVATED STYLE</span>
    </div>
  </div>

  <!-- Divider -->
  <div class="divider"></div>

  <!-- Tagline -->
  <p class="tagline">Where timeless elegance meets contemporary sophistication</p>

  <!-- Description -->
  <p class="description">
    The Style Bureau offers bespoke styling services for the discerning
    global Indian clientele...
  </p>

  <!-- CTA Buttons -->
  <div class="cta-buttons">
    <a href="#contact" class="btn btn-primary">Book Your Consultation</a>
    <a href="#services" class="btn btn-secondary">Explore Services</a>
  </div>

  <!-- Scroll Indicator -->
  <div class="scroll-indicator">
    <span>Scroll</span>
    <div class="arrow-down"></div>
  </div>
</section>
```

**Specifications:**
- Min-height: 90vh
- Background: Gradient from `--warm-cream` to `--champagne-white`
- Text alignment: Center
- Max-width: 800px for description

**Marquee Animation:**
- Continuous horizontal scroll (right to left)
- Speed: 40-50 seconds per full loop
- Font: Cormorant Garamond, 72px desktop / 40px mobile
- Seamless infinite loop (GSAP)

**Abstract Background:**
- Subtle SVG blob shapes
- Morphing animation (8-12s cycle)
- Opacity: 3-5%
- Colors: Soft gold, champagne

---

### 7.3 BUTTONS

#### Primary Button
```css
.btn-primary {
  background: var(--accent-gold);
  color: white;
  padding: 16px 40px;
  font-size: 14px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  border: 2px solid transparent;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.btn-primary:hover {
  background: var(--rich-gold);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(201, 169, 97, 0.25);
}
```

#### Secondary Button
```css
.btn-secondary {
  background: transparent;
  color: var(--noir-charcoal);
  border: 2px solid var(--noir-charcoal);
  /* Same padding, font-size, etc. as primary */
}

.btn-secondary:hover {
  background: var(--noir-charcoal);
  color: white;
  transform: translateY(-2px);
}
```

#### Magnetic Button Effect (Desktop)
- Button follows cursor within 50px radius
- Smooth follow with spring physics
- Click: scale(0.95) then bounce back

---

### 7.4 SERVICE CARDS

```html
<div class="service-card group">
  <h3 class="service-title">Bespoke Personal Shopping</h3>
  <p class="service-subtitle">Curated Excellence, Delivered</p>
  <p class="service-description">
    Experience luxury personal shopping with a dedicated style curator...
  </p>
  <a href="#contact" class="service-link">Get Started →</a>
</div>
```

**Styling:**
```css
.service-card {
  background: white;
  padding: 48px;
  border: 1px solid rgba(139, 115, 85, 0.15);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.service-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 60px rgba(43, 43, 43, 0.1);
  border-color: var(--accent-gold);
}

.service-title {
  font-family: var(--font-headline);
  font-size: 28px;
  color: var(--noir-charcoal);
  transition: color 0.3s;
}

.service-card:hover .service-title {
  color: var(--accent-gold);
}
```

**Grid Layout:**
- Desktop (xl): 3 columns
- Tablet (md): 2 columns
- Mobile: 1 column
- Gap: 48px

**Animation:**
- Stagger reveal on scroll (0.1s delay per card)
- Fade in + slide up from 30px

---

### 7.5 FORM COMPONENTS

#### Form Container
```html
<form class="contact-form" id="contactForm">
  <div class="form-group">
    <label for="name">Your Name</label>
    <input type="text" id="name" name="name" required>
  </div>

  <div class="form-group">
    <label for="email">Email Address</label>
    <input type="email" id="email" name="email" required>
  </div>

  <div class="form-group">
    <label for="phone">Phone Number</label>
    <input type="tel" id="phone" name="phone">
  </div>

  <div class="form-group">
    <label for="message">Tell us about your style goals</label>
    <textarea id="message" name="message" rows="5"></textarea>
  </div>

  <button type="submit" class="submit-btn">
    <span class="btn-text">Send Message</span>
    <span class="btn-loading hidden">Sending...</span>
  </button>

  <div class="form-message hidden"></div>
</form>
```

**Styling:**
```css
.form-group {
  margin-bottom: 32px;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: var(--soft-gray);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 16px 0;
  border: none;
  border-bottom: 1px solid rgba(139, 115, 85, 0.2);
  background: transparent;
  font-family: var(--font-body);
  font-size: 18px;
  color: var(--noir-charcoal);
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-bottom: 2px solid var(--accent-gold);
}

/* Floating label on focus */
.form-group.has-value label,
.form-group input:focus + label {
  transform: translateY(-20px);
  font-size: 12px;
  color: var(--accent-gold);
}
```

**Validation States:**
- Error: Red border, error message below field
- Success: Green checkmark icon
- Loading: Disable form, show spinner on button

---

### 7.6 CONTACT OPTIONS (3-Card Layout)

```html
<div class="contact-options grid grid-cols-1 md:grid-cols-3 gap-8">
  <!-- Email Form -->
  <div class="contact-option">
    <div class="option-icon">✉</div>
    <h3>Send a Message</h3>
    <p>Traditional inquiry form</p>
    <button class="option-btn" data-target="form">
      Get in Touch
    </button>
  </div>

  <!-- WhatsApp -->
  <div class="contact-option">
    <div class="option-icon">💬</div>
    <h3>Chat on WhatsApp</h3>
    <p>Instant response during business hours</p>
    <button class="option-btn" onclick="openWhatsApp()">
      Start Conversation
    </button>
  </div>

  <!-- Instagram DM -->
  <div class="contact-option">
    <div class="option-icon">📱</div>
    <h3>DM on Instagram</h3>
    <p>See our latest work & get in touch</p>
    <button class="option-btn" onclick="openInstagram()">
      Send Message
    </button>
  </div>
</div>
```

**Equal Prominence:**
- All three options same visual weight
- No hierarchy bias
- Icons: Simple, elegant (SVG preferred over emoji)

---

## 8. ANIMATION SYSTEM

### Animation Philosophy
- **Subtle & Sophisticated** - Never overwhelming
- **Performance First** - GPU-accelerated properties only
- **Progressive Enhancement** - Respect `prefers-reduced-motion`
- **Purpose-Driven** - Every animation serves UX purpose

### 8.1 CORE ANIMATIONS

#### 1. Text Marquee (Hero)
```javascript
// GSAP Implementation
gsap.to(".marquee-content", {
  x: "-50%",
  duration: 45,
  ease: "none",
  repeat: -1
});
```

**Specifications:**
- Direction: Right to left
- Speed: 45 seconds per full loop
- Seamless: Text duplicated 3x
- No pause or reverse

---

#### 2. Split Text Reveal
```javascript
// Using SplitType library
const splitText = new SplitType('.reveal-text', { types: 'chars, words' });

gsap.from(splitText.chars, {
  opacity: 0,
  y: 20,
  stagger: 0.02,
  duration: 0.6,
  ease: "power2.out",
  scrollTrigger: {
    trigger: '.reveal-text',
    start: 'top 80%'
  }
});
```

**Usage:**
- Section headings
- Hero tagline
- Important callouts

---

#### 3. Service Card Stagger
```javascript
gsap.from('.service-card', {
  opacity: 0,
  y: 30,
  stagger: 0.15,
  duration: 0.8,
  ease: "power3.out",
  scrollTrigger: {
    trigger: '.services-grid',
    start: 'top 75%'
  }
});
```

---

#### 4. Fade In on Scroll (Generic)
```javascript
// Apply to any element with class .fade-in
gsap.utils.toArray('.fade-in').forEach(element => {
  gsap.from(element, {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: element,
      start: 'top 85%'
    }
  });
});
```

---

#### 5. Abstract SVG Morph
```javascript
// Morph between blob shapes
gsap.to('#blob-1', {
  attr: { d: morphPath2 },
  duration: 10,
  ease: "sine.inOut",
  repeat: -1,
  yoyo: true
});
```

**Specifications:**
- 3-4 blob shapes in background
- Morph cycle: 8-12 seconds
- Opacity: 3-5%
- Colors: `--soft-gold`, `--blush-beige`

---

#### 6. Magnetic Button Effect
```javascript
document.querySelectorAll('.btn-magnetic').forEach(button => {
  button.addEventListener('mousemove', (e) => {
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(button, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.3,
      ease: "power2.out"
    });
  });

  button.addEventListener('mouseleave', () => {
    gsap.to(button, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.5)"
    });
  });
});
```

**Desktop only** - Disabled on mobile/tablet

---

#### 7. Smooth Scroll
```javascript
// Using Lenis (alternative to native smooth scroll)
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
```

**OR** Simple CSS approach:
```css
html {
  scroll-behavior: smooth;
}
```

---

#### 8. Header Show/Hide on Scroll
```javascript
let lastScroll = 0;
const header = document.querySelector('nav');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll <= 0) {
    header.classList.remove('scroll-up');
    return;
  }

  if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
    // Scroll down - hide header
    header.classList.remove('scroll-up');
    header.classList.add('scroll-down');
  } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
    // Scroll up - show header
    header.classList.remove('scroll-down');
    header.classList.add('scroll-up');
  }

  lastScroll = currentScroll;
});
```

```css
nav.scroll-down {
  transform: translateY(-100%);
  transition: transform 0.3s ease-in-out;
}

nav.scroll-up {
  transform: translateY(0);
  transition: transform 0.3s ease-in-out;
}
```

---

#### 9. Page Load Sequence
```javascript
window.addEventListener('load', () => {
  const tl = gsap.timeline();

  tl.from('.hero h1', { opacity: 0, y: 30, duration: 1, ease: "power3.out" })
    .from('.hero .tagline', { opacity: 0, y: 20, duration: 0.8 }, "-=0.5")
    .from('.hero .description', { opacity: 0, y: 20, duration: 0.8 }, "-=0.5")
    .from('.hero .cta-buttons', { opacity: 0, y: 20, duration: 0.8 }, "-=0.5")
    .from('.scroll-indicator', { opacity: 0, y: 10, duration: 0.6 }, "-=0.3");
});
```

---

#### 10. Scroll Progress Indicator (Optional)
```javascript
window.addEventListener('scroll', () => {
  const winScroll = document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = (winScroll / height) * 100;

  document.getElementById('progress-bar').style.width = scrolled + '%';
});
```

```html
<div id="progress-bar" class="fixed top-0 left-0 h-1 bg-accent-gold z-50"></div>
```

---

### 8.2 ANIMATION PERFORMANCE

**GPU-Accelerated Properties (Use These):**
- `transform` (translate, scale, rotate)
- `opacity`
- `filter` (blur, etc.)

**Avoid Animating:**
- `width`, `height`
- `margin`, `padding`
- `top`, `left`, `right`, `bottom`
- `font-size`

**Best Practices:**
```css
/* Force GPU acceleration */
.animated-element {
  will-change: transform, opacity;
  transform: translateZ(0);
}

/* Remove will-change after animation */
.animated-element.animation-complete {
  will-change: auto;
}
```

---

### 8.3 REDUCED MOTION

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  /* Disable marquee */
  .marquee-content {
    animation: none;
  }

  /* Disable SVG morph */
  #blob-1, #blob-2 {
    animation: none;
  }
}
```

---

## 9. TECHNICAL STACK

### Core Technologies

```json
{
  "html": "HTML5 (Semantic)",
  "css": "Tailwind CSS 3.4+ & Custom CSS",
  "javascript": "Vanilla ES6+",
  "build": "Optional (Vite or none for simple deploy)"
}
```

### CSS Framework
**Tailwind CSS 3.4**
- Utility-first approach
- Custom theme configuration
- JIT (Just-In-Time) compilation
- PurgeCSS for production (removes unused styles)

### Animation Libraries

```javascript
// GSAP (GreenSock Animation Platform)
"gsap": "^3.12.0"
  - Core: Advanced animations
  - ScrollTrigger: Scroll-based animations
  - Plugins: Morphing, text effects

// SplitType (Text splitting)
"split-type": "^0.3.4"
  - Character/word splitting for reveal animations

// Lenis (Smooth Scroll) - Optional
"@studio-freight/lenis": "^1.0.0"
  - Buttery smooth scrolling
  - Alternative to native smooth scroll
```

### Form Handling
- **Google Apps Script** - Backend for Google Sheets
- **FormData API** - Client-side form handling
- **Fetch API** - AJAX submissions

### Analytics
- **Google Analytics 4** (gtag.js)
- Custom event tracking
- User journey analysis

### Utilities (Optional)
- **Alpine.js** - Lightweight reactivity (for complex UI states)
- **Intersection Observer API** - Efficient scroll detection
- **ResizeObserver API** - Responsive adjustments

---

### Development Tools

```bash
# Package Manager
npm or yarn

# Local Development Server
npx serve
# OR
python -m http.server 8000
# OR
VS Code Live Server extension

# Tailwind CSS Build
npx tailwindcss -i ./css/input.css -o ./css/output.css --watch

# Production Build
npx tailwindcss -i ./css/input.css -o ./css/output.css --minify
```

---

### Browser Support

```
Chrome: Last 2 versions
Firefox: Last 2 versions
Safari: Last 2 versions
Edge: Last 2 versions
Mobile Safari: iOS 13+
Chrome Mobile: Last 2 versions
```

**Fallbacks:**
- Modern CSS with graceful degradation
- Feature detection for advanced features
- Polyfills only if necessary (prefer progressive enhancement)

---

## 10. FOLDER STRUCTURE

```
StyleBureau/
│
├── index.html                          # Main HTML file
│
├── css/
│   ├── input.css                       # Tailwind directives & custom CSS
│   ├── output.css                      # Compiled Tailwind (generated)
│   ├── animations.css                  # GSAP animations, keyframes
│   └── tailwind.config.js              # Tailwind configuration
│
├── js/
│   ├── main.js                         # Core app initialization
│   ├── animations.js                   # GSAP animation setup
│   ├── scroll-effects.js               # ScrollTrigger configurations
│   ├── form-handler.js                 # Form validation & submission
│   ├── navigation.js                   # Header behavior, mobile menu
│   └── analytics.js                    # GA4 event tracking
│
├── assets/
│   ├── images/
│   │   ├── abstract/                   # Abstract SVG shapes, blobs
│   │   ├── textures/                   # Subtle texture overlays
│   │   ├── icons/                      # Custom SVG icons
│   │   └── og-image.jpg                # Open Graph social share image
│   │
│   ├── fonts/                          # Self-hosted fonts (if needed)
│   │   └── (empty - using Google Fonts)
│   │
│   └── favicons/
│       ├── favicon.ico
│       ├── favicon-32x32.png
│       ├── favicon-16x16.png
│       ├── apple-touch-icon.png
│       └── site.webmanifest
│
├── lib/                                # Third-party libraries (CDN alternative)
│   ├── gsap.min.js
│   ├── ScrollTrigger.min.js
│   └── SplitType.min.js
│
├── DESIGN_SYSTEM.md                    # This document
├── README.md                           # Project documentation
├── .gitignore                          # Git ignore file
└── package.json                        # NPM dependencies (optional)
```

---

### File Purpose Breakdown

#### index.html
- Semantic HTML5 structure
- All content and markup
- Meta tags, OG tags, schema markup
- Script and style links

#### css/input.css
```css
/* Tailwind Directives */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom CSS Variables */
:root {
  /* Color system */
  /* Typography */
  /* Spacing */
}

/* Custom Component Classes */
@layer components {
  .btn-primary { ... }
  .service-card { ... }
}

/* Custom Utilities */
@layer utilities {
  .text-balance { ... }
}
```

#### css/tailwind.config.js
```javascript
module.exports = {
  content: ["./*.html", "./js/**/*.js"],
  theme: {
    extend: {
      colors: {
        'noir-charcoal': '#2B2B2B',
        'accent-gold': '#C9A961',
        // ... all custom colors
      },
      fontFamily: {
        'display': ['Cormorant Garamond', 'serif'],
        'headline': ['Libre Baskerville', 'serif'],
        'body': ['Inter', 'sans-serif'],
        'accent': ['Italiana', 'serif']
      },
      // ... other customizations
    }
  },
  plugins: []
}
```

#### js/main.js
- App initialization
- Global variables
- Utility functions
- Entry point for all JS

#### js/animations.js
- GSAP setup
- Animation timeline definitions
- Reusable animation functions

#### js/scroll-effects.js
- ScrollTrigger configurations
- Parallax effects
- Scroll-based interactions

#### js/form-handler.js
- Form validation logic
- Google Sheets submission
- Success/error handling
- WhatsApp/Instagram handlers

#### js/navigation.js
- Mobile menu toggle
- Header scroll behavior
- Smooth scroll to sections
- Active link highlighting

#### js/analytics.js
- GA4 initialization
- Custom event tracking
- User interaction logging

---

## 11. FEATURE SPECIFICATIONS

### 11.1 RESPONSIVE DESIGN

#### Mobile-First Approach
Start with mobile styles, enhance for larger screens.

#### Key Breakpoint Adjustments

**xs (375px) - Small Phones:**
- Single column layout
- Font sizes: Smallest scale
- Touch targets: Minimum 44x44px
- Hamburger menu only

**sm (640px) - Large Phones:**
- Slightly larger fonts
- Still single column for most content
- Two-column service grid starts

**md (768px) - Tablets:**
- Two-column layouts
- Navigation can show (or still hamburger)
- Increased whitespace

**lg (1024px+) - Desktop:**
- Three-column service grid
- Full navigation visible
- Larger hero text
- Hover effects enabled
- Magnetic buttons active

**xl (1280px+):**
- Max content width constraints
- Generous padding
- Optimal reading experience

---

### 11.2 MOBILE NAVIGATION

#### Hamburger Menu
```html
<button class="hamburger" id="hamburger-btn">
  <span class="line"></span>
  <span class="line"></span>
  <span class="line"></span>
</button>

<div class="mobile-menu" id="mobile-menu">
  <nav>
    <ul>
      <li><a href="#services">Services</a></li>
      <li><a href="#process">Process</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
</div>
```

**Animation:**
- Click: Three lines → X (animated)
- Menu: Slide in from right (full screen overlay)
- Background: Dark overlay with blur
- Links: Stagger fade-in animation
- Close: Reverse animation

**Behavior:**
- Click link → Menu closes, smooth scroll to section
- Click outside → Menu closes
- Escape key → Menu closes
- No scroll when menu open (body lock)

---

### 11.3 FORM VALIDATION

#### Client-Side Validation
```javascript
const validateForm = (formData) => {
  const errors = {};

  // Name validation
  if (!formData.name || formData.name.trim().length < 2) {
    errors.name = 'Please enter your name';
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formData.email || !emailRegex.test(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }

  // Phone validation (optional but if provided, must be valid)
  if (formData.phone) {
    const phoneRegex = /^[\d\s\+\-\(\)]+$/;
    if (!phoneRegex.test(formData.phone) || formData.phone.length < 10) {
      errors.phone = 'Please enter a valid phone number';
    }
  }

  // Message validation
  if (!formData.message || formData.message.trim().length < 10) {
    errors.message = 'Please provide more details (at least 10 characters)';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
```

#### Real-Time Validation
- Validate on blur (when user leaves field)
- Show error message below field
- Red border for error state
- Green checkmark for valid state
- Clear error when user starts typing again

---

### 11.4 GOOGLE SHEETS INTEGRATION

#### Setup Steps

**1. Create Google Sheet**
- Spreadsheet name: "Style Bureau Leads"
- Sheet name: "Form Submissions"
- Columns: Timestamp | Name | Email | Phone | Message | Source | Status | Notes

**2. Apps Script Setup**
```javascript
// In Google Sheets: Extensions > Apps Script

function doPost(e) {
  try {
    // Get the active sheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet()
      .getSheetByName('Form Submissions');

    // Parse incoming data
    const data = JSON.parse(e.postData.contents);

    // Append row to sheet
    sheet.appendRow([
      new Date(),                 // Timestamp
      data.name,                  // Name
      data.email,                 // Email
      data.phone || '',           // Phone (optional)
      data.message,               // Message
      data.source || 'Website',   // Source
      'New',                      // Status
      ''                          // Notes (empty initially)
    ]);

    // Send email notification (optional)
    sendEmailNotification(data);

    // Return success response
    return ContentService.createTextOutput(
      JSON.stringify({ success: true, message: 'Form submitted successfully' })
    ).setMimeType(ContentService.MimeType.JSON);

  } catch(error) {
    // Return error response
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function sendEmailNotification(data) {
  const recipient = 'your-email@example.com'; // Change this
  const subject = '🎨 New Style Bureau Inquiry';
  const body = `
New inquiry received from the website:

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || 'Not provided'}

Message:
${data.message}

---
Submitted: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
`;

  MailApp.sendEmail(recipient, subject, body);
}
```

**3. Deploy as Web App**
- Click "Deploy" > "New Deployment"
- Type: Web app
- Execute as: Me
- Who has access: Anyone
- Click "Deploy"
- Copy the web app URL (ends in /exec)

**4. Frontend Implementation**
```javascript
// js/form-handler.js

const FORM_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';

async function submitForm(formData) {
  try {
    const response = await fetch(FORM_SCRIPT_URL, {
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
    console.error('Form submission error:', error);
    return { success: false, error: error.message };
  }
}
```

---

### 11.5 WHATSAPP INTEGRATION

```javascript
// Configuration
const WHATSAPP_NUMBER = '919876543210'; // Format: Country code + number (no spaces, no +)

function openWhatsApp() {
  // Pre-filled message
  const message = encodeURIComponent(
    "Hello! I'm interested in Style Bureau's personal styling services. I'd like to discuss my requirements."
  );

  // Construct WhatsApp URL
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  // Open in new window
  window.open(url, '_blank');

  // Track event
  if (typeof gtag !== 'undefined') {
    gtag('event', 'whatsapp_click', {
      event_category: 'Contact',
      event_label: 'WhatsApp Business'
    });
  }
}
```

**Button HTML:**
```html
<button onclick="openWhatsApp()" class="contact-option-btn">
  <svg class="icon"><!-- WhatsApp icon SVG --></svg>
  <span>Chat on WhatsApp</span>
</button>
```

**Behavior:**
- Mobile: Opens WhatsApp app directly
- Desktop: Opens WhatsApp Web
- Message pre-filled for user convenience

---

### 11.6 INSTAGRAM DM INTEGRATION

```javascript
// Configuration
const INSTAGRAM_USERNAME = 'thestylebureau';

function openInstagram() {
  // Instagram direct message link
  const url = `https://ig.me/m/${INSTAGRAM_USERNAME}`;

  // Open in new window
  window.open(url, '_blank');

  // Track event
  if (typeof gtag !== 'undefined') {
    gtag('event', 'instagram_dm_click', {
      event_category: 'Contact',
      event_label: 'Instagram DM'
    });
  }
}
```

**Alternative (Instagram Profile):**
```javascript
function openInstagramProfile() {
  const url = `https://instagram.com/${INSTAGRAM_USERNAME}`;
  window.open(url, '_blank');
}
```

**Button HTML:**
```html
<button onclick="openInstagram()" class="contact-option-btn">
  <svg class="icon"><!-- Instagram icon SVG --></svg>
  <span>DM on Instagram</span>
</button>
```

---

### 11.7 ANALYTICS SETUP

#### Google Analytics 4 Implementation

**1. HTML Head Tag**
```html
<!-- Google Analytics 4 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

**2. Custom Event Tracking**
```javascript
// js/analytics.js

// Track CTA button clicks
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
  btn.addEventListener('click', (e) => {
    gtag('event', 'cta_click', {
      event_category: 'Engagement',
      event_label: e.target.textContent,
      value: 1
    });
  });
});

// Track service card interactions
document.querySelectorAll('.service-card').forEach((card, index) => {
  card.addEventListener('click', () => {
    const serviceName = card.querySelector('.service-title').textContent;
    gtag('event', 'service_view', {
      event_category: 'Services',
      event_label: serviceName,
      value: index + 1
    });
  });
});

// Track form submission
function trackFormSubmission(success) {
  gtag('event', 'form_submit', {
    event_category: 'Contact',
    event_label: success ? 'Success' : 'Error',
    value: success ? 1 : 0
  });
}

// Track scroll depth
let scrollDepth = 0;
window.addEventListener('scroll', () => {
  const scrollPercentage = Math.round(
    (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
  );

  if (scrollPercentage > scrollDepth && scrollPercentage % 25 === 0) {
    scrollDepth = scrollPercentage;
    gtag('event', 'scroll_depth', {
      event_category: 'Engagement',
      event_label: `${scrollPercentage}%`,
      value: scrollPercentage
    });
  }
});

// Track time on page
let timeOnPage = 0;
setInterval(() => {
  timeOnPage += 30;
  if (timeOnPage % 60 === 0) { // Every 60 seconds
    gtag('event', 'time_on_page', {
      event_category: 'Engagement',
      event_label: `${timeOnPage / 60} minutes`,
      value: timeOnPage
    });
  }
}, 30000);
```

**3. Key Events to Track**
- Page views (automatic)
- CTA button clicks
- Service card clicks
- Form submissions
- WhatsApp button clicks
- Instagram button clicks
- Navigation link clicks
- Scroll depth (25%, 50%, 75%, 100%)
- Time on page (1min, 2min, 5min milestones)
- Outbound link clicks

**4. Analytics Dashboard Setup**
- Set up Goals in GA4
- Create custom reports
- Set up email alerts for conversions
- Weekly/monthly reporting

---

### 11.8 SEO & META TAGS

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Basic Meta Tags -->
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>The Style Bureau - Your Personal Curator of Elevated Style</title>
  <meta name="description" content="Bespoke personal styling and wardrobe curation services for discerning global Indian clientele. Expert guidance bridging Indian heritage and contemporary fashion.">
  <meta name="keywords" content="personal stylist, wardrobe curation, personal shopping, Indian fashion, luxury styling, virtual styling, style consultant">
  <meta name="author" content="The Style Bureau">

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://thestylebureau.com/">
  <meta property="og:title" content="The Style Bureau - Your Personal Curator of Elevated Style">
  <meta property="og:description" content="Bespoke styling services for the discerning global Indian clientele. Where timeless elegance meets contemporary sophistication.">
  <meta property="og:image" content="https://thestylebureau.com/assets/images/og-image.jpg">

  <!-- Twitter -->
  <meta property="twitter:card" content="summary_large_image">
  <meta property="twitter:url" content="https://thestylebureau.com/">
  <meta property="twitter:title" content="The Style Bureau - Your Personal Curator of Elevated Style">
  <meta property="twitter:description" content="Bespoke styling services for the discerning global Indian clientele.">
  <meta property="twitter:image" content="https://thestylebureau.com/assets/images/og-image.jpg">

  <!-- Favicons -->
  <link rel="icon" type="image/x-icon" href="/assets/favicons/favicon.ico">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicons/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="/assets/favicons/favicon-16x16.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/favicons/apple-touch-icon.png">
  <link rel="manifest" href="/assets/favicons/site.webmanifest">

  <!-- Theme Color -->
  <meta name="theme-color" content="#FAF8F3">

  <!-- Canonical URL -->
  <link rel="canonical" href="https://thestylebureau.com/">

  <!-- Robots -->
  <meta name="robots" content="index, follow">
</head>
```

**Schema Markup (JSON-LD):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "The Style Bureau",
  "description": "Personal styling and wardrobe curation services",
  "url": "https://thestylebureau.com",
  "logo": "https://thestylebureau.com/assets/images/logo.png",
  "image": "https://thestylebureau.com/assets/images/og-image.jpg",
  "priceRange": "₹₹₹",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "IN"
  },
  "sameAs": [
    "https://instagram.com/thestylebureau"
  ],
  "service": {
    "@type": "Service",
    "name": "Personal Styling Services",
    "description": "Bespoke personal shopping, wardrobe curation, and virtual consultations"
  }
}
</script>
```

---

## 12. INTEGRATION GUIDE

### 12.1 CONTENT UPDATES

**Removing Pricing Information:**

Current HTML has prices like:
```html
<p class="service-price">Starting at ₹25,000 / $300</p>
```

**Replace with:**
```html
<p class="service-inquiry">Contact for personalized pricing</p>
```

**OR:**
```html
<a href="#contact" class="service-link">
  Inquire About This Service →
</a>
```

**Styling:**
```css
.service-inquiry {
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 500;
  color: var(--accent-gold);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-top: 1.5rem;
}

.service-link {
  display: inline-block;
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 500;
  color: var(--accent-gold);
  text-decoration: none;
  margin-top: 1.5rem;
  transition: all 0.3s ease;
}

.service-link:hover {
  color: var(--rich-gold);
  transform: translateX(4px);
}
```

---

### 12.2 SVG ASSETS CREATION

#### Abstract Blob Shapes (Background)

**Blob 1 - Soft Organic Shape:**
```html
<svg class="blob-shape" viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="blob-gradient-1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#E8DCC4;stop-opacity:0.05" />
      <stop offset="100%" style="stop-color:#C9A961;stop-opacity:0.03" />
    </linearGradient>
  </defs>
  <path id="blob-1" fill="url(#blob-gradient-1)">
    <animate attributeName="d" dur="10s" repeatCount="indefinite"
      values="
        M400,250 Q450,150 400,100 Q350,50 250,50 Q150,50 100,100 Q50,150 50,250 Q50,350 100,400 Q150,450 250,450 Q350,450 400,400 Q450,350 400,250;
        M420,260 Q460,180 410,120 Q360,60 260,60 Q160,60 110,120 Q60,180 60,260 Q60,340 110,390 Q160,440 260,440 Q360,440 410,390 Q460,340 420,260;
        M400,250 Q450,150 400,100 Q350,50 250,50 Q150,50 100,100 Q50,150 50,250 Q50,350 100,400 Q150,450 250,450 Q350,450 400,400 Q450,350 400,250
      "/>
  </path>
</svg>
```

**Blob 2 - Complementary Shape:**
```html
<svg class="blob-shape" viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="blob-gradient-2" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#F0EBE3;stop-opacity:0.04" />
      <stop offset="100%" style="stop-color:#8B7355;stop-opacity:0.02" />
    </linearGradient>
  </defs>
  <path id="blob-2" fill="url(#blob-gradient-2)">
    <animate attributeName="d" dur="12s" repeatCount="indefinite"
      values="
        M450,250 Q450,100 300,50 Q150,0 50,100 Q-50,200 50,300 Q150,400 300,450 Q450,500 450,350;
        M460,240 Q460,90 310,40 Q160,-10 60,90 Q-40,190 60,290 Q160,390 310,440 Q460,490 460,340;
        M450,250 Q450,100 300,50 Q150,0 50,100 Q-50,200 50,300 Q150,400 300,450 Q450,500 450,350
      "/>
  </path>
</svg>
```

**Placement in HTML:**
```html
<div class="blob-container">
  <!-- Blob 1 - Top Right -->
  <svg class="blob blob-1">...</svg>

  <!-- Blob 2 - Bottom Left -->
  <svg class="blob blob-2">...</svg>
</div>
```

**Styling:**
```css
.blob-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
  z-index: -1;
}

.blob {
  position: absolute;
  width: 600px;
  height: 600px;
  opacity: 0.4;
}

.blob-1 {
  top: -100px;
  right: -100px;
}

.blob-2 {
  bottom: -150px;
  left: -150px;
}

@media (max-width: 768px) {
  .blob {
    width: 400px;
    height: 400px;
  }
}
```

---

#### Custom Icons

**WhatsApp Icon:**
```html
<svg class="icon icon-whatsapp" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="currentColor"/>
</svg>
```

**Instagram Icon:**
```html
<svg class="icon icon-instagram" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" fill="currentColor"/>
</svg>
```

**Email Icon:**
```html
<svg class="icon icon-email" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="currentColor"/>
</svg>
```

**Scroll Down Arrow:**
```html
<svg class="icon icon-arrow-down" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M7 10l5 5 5-5z" fill="currentColor"/>
</svg>
```

---

### 12.3 CONFIGURATION CHECKLIST

Before deployment, update these values:

```javascript
// js/form-handler.js
const FORM_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL'; // ✅ Update

// js/form-handler.js
const WHATSAPP_NUMBER = '919876543210'; // ✅ Update with your number

// js/form-handler.js
const INSTAGRAM_USERNAME = 'thestylebureau'; // ✅ Confirm

// index.html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
// ✅ Update G-XXXXXXXXXX with your GA4 ID

// index.html (in Apps Script for email notification)
const recipient = 'your-email@example.com'; // ✅ Update

// index.html
<link rel="canonical" href="https://thestylebureau.com/"> // ✅ Update domain

// index.html (Open Graph)
<meta property="og:url" content="https://thestylebureau.com/"> // ✅ Update

// index.html
<a href="https://instagram.com/thestylebureau" target="_blank">Instagram</a>
// ✅ Confirm link
```

---

## 13. IMPLEMENTATION CHECKLIST

### Phase 1: Project Setup ✅

- [ ] Create folder structure
- [ ] Initialize Git repository
- [ ] Set up Tailwind CSS
  - [ ] Install Tailwind (npm or CDN)
  - [ ] Create tailwind.config.js
  - [ ] Create css/input.css
  - [ ] Test Tailwind build
- [ ] Download GSAP library
- [ ] Set up local development server
- [ ] Create .gitignore file

---

### Phase 2: HTML Structure ✅

- [ ] Create index.html with semantic HTML5
- [ ] Add all meta tags (SEO, OG, Twitter)
- [ ] Add Google Analytics script
- [ ] Link stylesheets (correct order)
- [ ] Link JavaScript files (defer attribute)
- [ ] Create header navigation
- [ ] Build hero section markup
- [ ] Create about section
- [ ] Build services grid (6 cards)
- [ ] Add process timeline section
- [ ] Create contact section
  - [ ] Email form
  - [ ] WhatsApp option
  - [ ] Instagram option
- [ ] Build footer with social links
- [ ] Add schema markup (JSON-LD)
- [ ] Test HTML validation (W3C validator)

---

### Phase 3: CSS Styling ✅

- [ ] Configure Tailwind theme
  - [ ] Add custom colors
  - [ ] Add font families
  - [ ] Add spacing scale
  - [ ] Add breakpoints
- [ ] Set up CSS custom properties
- [ ] Create base styles (typography, resets)
- [ ] Style header
  - [ ] Desktop navigation
  - [ ] Mobile hamburger menu
  - [ ] Fixed positioning
  - [ ] Backdrop blur
- [ ] Style hero section
  - [ ] Layout and centering
  - [ ] Marquee container
  - [ ] Tagline styling
  - [ ] CTA buttons
  - [ ] Scroll indicator
- [ ] Style about section
- [ ] Style service cards
  - [ ] Grid layout
  - [ ] Card design
  - [ ] Hover states
- [ ] Style process timeline
- [ ] Style contact section
  - [ ] Form inputs
  - [ ] Contact options cards
  - [ ] Button styles
- [ ] Style footer
- [ ] Add SVG blob shapes
- [ ] Implement responsive styles
  - [ ] xs breakpoint
  - [ ] sm breakpoint
  - [ ] md breakpoint
  - [ ] lg breakpoint
  - [ ] xl breakpoint
- [ ] Test cross-browser compatibility
- [ ] Build production CSS (minified)

---

### Phase 4: JavaScript Core ✅

- [ ] Set up main.js
  - [ ] App initialization
  - [ ] Global variables
  - [ ] Utility functions
- [ ] Create navigation.js
  - [ ] Mobile menu toggle
  - [ ] Smooth scroll to sections
  - [ ] Header hide/show on scroll
  - [ ] Active link highlighting
- [ ] Create form-handler.js
  - [ ] Form validation functions
  - [ ] Submit handler
  - [ ] Success/error messages
  - [ ] Google Sheets integration
  - [ ] WhatsApp function
  - [ ] Instagram function
- [ ] Test all interactions
- [ ] Error handling and edge cases

---

### Phase 5: Animations (GSAP) ✅

- [ ] Set up animations.js
- [ ] Initialize GSAP and ScrollTrigger
- [ ] Implement page load sequence
  - [ ] Hero text reveal
  - [ ] Tagline fade-in
  - [ ] CTA buttons fade-in
- [ ] Create text marquee animation
  - [ ] Infinite scroll effect
  - [ ] Seamless loop
- [ ] Implement split text reveals
  - [ ] Section headings
  - [ ] About text
- [ ] Add scroll-triggered animations
  - [ ] Service cards stagger
  - [ ] Process timeline reveal
  - [ ] Generic fade-ins
- [ ] Implement SVG blob morphing
- [ ] Add magnetic button effect (desktop)
- [ ] Create smooth scroll behavior
- [ ] Add scroll progress indicator (optional)
- [ ] Test all animations
  - [ ] Desktop performance
  - [ ] Mobile performance
  - [ ] Tablet performance
- [ ] Implement reduced motion preferences
- [ ] Optimize animation performance

---

### Phase 6: Integrations ✅

- [ ] Set up Google Sheets backend
  - [ ] Create spreadsheet
  - [ ] Write Apps Script
  - [ ] Deploy as web app
  - [ ] Test form submission
  - [ ] Test email notifications
- [ ] Configure WhatsApp integration
  - [ ] Update phone number
  - [ ] Test on mobile
  - [ ] Test on desktop
- [ ] Configure Instagram integration
  - [ ] Update username
  - [ ] Test DM link
- [ ] Set up Google Analytics
  - [ ] Create GA4 property
  - [ ] Add tracking code
  - [ ] Test page views
  - [ ] Implement custom events
    - [ ] CTA clicks
    - [ ] Service views
    - [ ] Form submissions
    - [ ] WhatsApp clicks
    - [ ] Instagram clicks
    - [ ] Scroll depth
    - [ ] Time on page
  - [ ] Test all events in GA4 real-time
- [ ] Create custom GA4 reports
- [ ] Set up goal tracking

---

### Phase 7: Content & Assets ✅

- [ ] Update copy (remove pricing)
- [ ] Create/download abstract SVG shapes
- [ ] Create custom icons (SVG)
  - [ ] WhatsApp
  - [ ] Instagram
  - [ ] Email
  - [ ] Arrow down
- [ ] Generate favicons
  - [ ] favicon.ico
  - [ ] PNG versions (16x16, 32x32)
  - [ ] Apple touch icon (180x180)
  - [ ] site.webmanifest
- [ ] Create Open Graph image (1200x630px)
- [ ] Optimize all assets
  - [ ] Compress images
  - [ ] Minify SVGs
- [ ] Add alt text to all images
- [ ] Test all asset loading

---

### Phase 8: Testing ✅

- [ ] Cross-browser testing
  - [ ] Chrome (Windows/Mac)
  - [ ] Firefox (Windows/Mac)
  - [ ] Safari (Mac/iOS)
  - [ ] Edge (Windows)
- [ ] Responsive testing
  - [ ] iPhone SE (375px)
  - [ ] iPhone 12/13 (390px)
  - [ ] iPhone 14 Pro Max (430px)
  - [ ] iPad (768px)
  - [ ] iPad Pro (1024px)
  - [ ] Desktop (1920px)
- [ ] Form testing
  - [ ] Valid submission
  - [ ] Invalid email
  - [ ] Empty fields
  - [ ] Long messages
  - [ ] Google Sheets update
  - [ ] Email notification
- [ ] Link testing
  - [ ] All navigation links
  - [ ] WhatsApp link (mobile/desktop)
  - [ ] Instagram link
  - [ ] Social footer links
  - [ ] External links (target="_blank")
- [ ] Performance testing
  - [ ] Lighthouse audit (desktop)
  - [ ] Lighthouse audit (mobile)
  - [ ] PageSpeed Insights
  - [ ] GTmetrix (optional)
- [ ] Accessibility testing
  - [ ] WAVE tool
  - [ ] axe DevTools
  - [ ] Keyboard navigation
  - [ ] Screen reader test (NVDA/VoiceOver)
  - [ ] Color contrast check
- [ ] SEO testing
  - [ ] Meta tags present
  - [ ] Schema markup valid
  - [ ] Sitemap created
  - [ ] robots.txt created
- [ ] Analytics testing
  - [ ] Page view tracked
  - [ ] All custom events firing
  - [ ] Real-time reporting working

---

### Phase 9: Optimization ✅

- [ ] Minify CSS
  - [ ] Tailwind production build
  - [ ] Custom CSS minified
- [ ] Minify JavaScript
  - [ ] All JS files minified
  - [ ] Remove console.logs
- [ ] Image optimization
  - [ ] Compress all images
  - [ ] Use WebP with fallbacks
  - [ ] Implement lazy loading
- [ ] Font optimization
  - [ ] Preload critical fonts
  - [ ] Use font-display: swap
- [ ] Add preload for critical assets
- [ ] Implement caching strategy
  - [ ] Cache-Control headers
  - [ ] Service worker (optional)
- [ ] Final Lighthouse audit
  - [ ] Performance: 90+
  - [ ] Accessibility: 95+
  - [ ] Best Practices: 95+
  - [ ] SEO: 100

---

### Phase 10: Pre-Deployment ✅

- [ ] Final code review
- [ ] Update README.md
- [ ] Create deployment documentation
- [ ] Double-check all configuration
  - [ ] Google Apps Script URL
  - [ ] WhatsApp number
  - [ ] Instagram username
  - [ ] GA4 tracking ID
  - [ ] Email for notifications
  - [ ] Domain URLs in meta tags
- [ ] Remove development code
  - [ ] Console logs
  - [ ] Test data
  - [ ] Comments (optional)
- [ ] Test on slow 3G connection
- [ ] Final cross-device test
- [ ] Backup all files
- [ ] Create production build

---

### Phase 11: Deployment ✅

See [Section 14: Deployment Guide](#14-deployment-guide)

---

## 14. DEPLOYMENT GUIDE

### 14.1 HOSTING OPTIONS

#### Option 1: Netlify (Recommended - Free)

**Why Netlify:**
- ✅ Free tier generous
- ✅ Automatic SSL certificate
- ✅ Global CDN
- ✅ Drag-and-drop deployment
- ✅ Form handling built-in (alternative to Google Sheets)
- ✅ Easy custom domain setup
- ✅ Automatic deploys from Git

**Steps:**

1. **Prepare Files**
```bash
# Build production CSS
npx tailwindcss -i ./css/input.css -o ./css/output.css --minify

# Ensure all files are ready
# index.html, css/, js/, assets/
```

2. **Create Netlify Account**
- Go to netlify.com
- Sign up with email or GitHub

3. **Deploy via Drag-and-Drop**
- Click "Add new site" > "Deploy manually"
- Drag the entire StyleBureau folder
- Wait for deployment (1-2 minutes)
- Get temporary URL: `random-name-123.netlify.app`

4. **Configure Custom Domain**
- Go to Site settings > Domain management
- Add custom domain (e.g., thestylebureau.com)
- Follow DNS configuration instructions
- SSL certificate auto-provisioned

5. **Netlify Form Setup (Alternative to Google Sheets)**
```html
<!-- Add to form tag -->
<form name="contact" method="POST" data-netlify="true">
  <input type="hidden" name="form-name" value="contact">
  <!-- rest of form -->
</form>
```
- Form submissions appear in Netlify dashboard
- Set up email notifications in Netlify

6. **Environment Variables (if needed)**
- Site settings > Build & deploy > Environment
- Add variables (API keys, etc.)

---

#### Option 2: Vercel (Also Excellent - Free)

**Why Vercel:**
- ✅ Similar to Netlify
- ✅ Very fast global CDN
- ✅ Excellent for static sites
- ✅ Easy Git integration

**Steps:**

1. Install Vercel CLI (optional)
```bash
npm install -g vercel
```

2. **Deploy**
```bash
cd StyleBureau
vercel
# Follow prompts
```

**OR** drag-and-drop at vercel.com

3. **Custom Domain**
- Dashboard > Domains
- Add domain and configure DNS

---

#### Option 3: GitHub Pages (Free)

**Pros:** Free, simple
**Cons:** No server-side forms, basic features

**Steps:**

1. **Create GitHub Repo**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/stylebureau.git
git push -u origin main
```

2. **Enable GitHub Pages**
- Repo Settings > Pages
- Source: main branch
- Save
- Site published at: `username.github.io/stylebureau`

3. **Custom Domain**
- Add CNAME file with domain
- Configure DNS at domain registrar

---

#### Option 4: Traditional Hosting (Paid - Hostinger, SiteGround, etc.)

**For full control and traditional setup**

**Steps:**

1. **Purchase Hosting Plan**
- Shared hosting ($3-10/month)
- Choose plan with cPanel

2. **Upload Files**
- Via FTP (FileZilla)
  - Host: ftp.yourdomain.com
  - Username: provided by host
  - Password: provided by host
  - Upload to `/public_html/` folder

- OR via cPanel File Manager
  - Login to cPanel
  - File Manager
  - Upload zip and extract

3. **Configure Domain**
- If domain purchased separately:
  - Point nameservers to hosting provider
  - OR create A record pointing to server IP

4. **SSL Certificate**
- Most hosts provide free Let's Encrypt SSL
- Enable in cPanel > SSL/TLS

---

### 14.2 DNS CONFIGURATION

**For Custom Domain (e.g., thestylebureau.com)**

#### If Using Netlify/Vercel:

**A Records (for root domain):**
```
Type: A
Name: @
Value: [Netlify/Vercel IP - provided in dashboard]
TTL: 3600
```

**CNAME (for www subdomain):**
```
Type: CNAME
Name: www
Value: [your-site].netlify.app (or vercel.app)
TTL: 3600
```

#### If Using Traditional Hosting:

**A Record:**
```
Type: A
Name: @
Value: [Your server IP address]
TTL: 3600
```

**CNAME:**
```
Type: CNAME
Name: www
Value: thestylebureau.com
TTL: 3600
```

**Note:** DNS propagation takes 24-48 hours (usually faster)

---

### 14.3 POST-DEPLOYMENT CHECKLIST

- [ ] Test website at custom domain
- [ ] Verify SSL certificate (https://)
- [ ] Test all links and navigation
- [ ] Test form submission
- [ ] Verify Google Sheets receiving data
- [ ] Test WhatsApp link (mobile & desktop)
- [ ] Test Instagram link
- [ ] Check Google Analytics tracking
  - [ ] Real-time users showing
  - [ ] Page views recording
  - [ ] Custom events firing
- [ ] Test on multiple devices
- [ ] Run Lighthouse audit on live site
- [ ] Submit sitemap to Google Search Console
  - [ ] Verify domain ownership
  - [ ] Submit sitemap.xml
  - [ ] Request indexing
- [ ] Update social media links with live URL
- [ ] Share website for feedback

---

### 14.4 POST-LAUNCH TASKS

**Week 1:**
- [ ] Monitor analytics daily
- [ ] Check for form submissions
- [ ] Test contact channels (WhatsApp, Instagram)
- [ ] Monitor page load speed
- [ ] Check for any errors (browser console)

**Week 2:**
- [ ] Review analytics data
- [ ] Identify most viewed sections
- [ ] Check bounce rate
- [ ] Analyze user flow
- [ ] Gather user feedback

**Month 1:**
- [ ] SEO performance check
- [ ] Google search rankings
- [ ] Update content based on feedback
- [ ] Optimize based on analytics insights

---

## 15. MAINTENANCE & UPDATES

### 15.1 REGULAR MAINTENANCE

**Weekly:**
- [ ] Check form submissions in Google Sheets
- [ ] Respond to inquiries
- [ ] Review analytics for unusual activity

**Monthly:**
- [ ] Review analytics dashboard
- [ ] Update content if needed
- [ ] Check for broken links
- [ ] Review page speed

**Quarterly:**
- [ ] Update dependencies (Tailwind, GSAP if self-hosted)
- [ ] Security audit
- [ ] Content refresh
- [ ] Design tweaks based on user behavior

**Annually:**
- [ ] Full redesign consideration
- [ ] Technology stack review
- [ ] SEO audit and updates

---

### 15.2 CONTENT UPDATES

**To Update Services:**
1. Open index.html
2. Find service card section
3. Edit text in `.service-card` div
4. Save and redeploy (if using Git, commit and push)

**To Update Contact Info:**
1. Edit `js/form-handler.js` for WhatsApp/Instagram
2. Edit `index.html` for email/social links
3. Redeploy

**To Update Copy:**
1. Edit text directly in `index.html`
2. Maintain class structure
3. Test responsiveness after changes
4. Redeploy

---

### 15.3 ANALYTICS REVIEW

**Key Metrics to Track:**

1. **Traffic:**
   - Total users
   - New vs. returning
   - Traffic sources (direct, social, search, referral)

2. **Engagement:**
   - Average session duration
   - Pages per session
   - Bounce rate
   - Scroll depth

3. **Conversions:**
   - Form submissions
   - WhatsApp clicks
   - Instagram clicks
   - Service page views

4. **Devices:**
   - Mobile vs. desktop traffic
   - Browser distribution
   - Screen resolutions

**Monthly Report Template:**
```
Style Bureau Website - [Month Year]

Traffic:
- Total Users: XXX
- New Users: XXX
- Page Views: XXX

Top Pages:
1. Homepage: XX%
2. Services: XX%
3. Contact: XX%

Conversions:
- Form Submissions: XX
- WhatsApp Clicks: XX
- Instagram Clicks: XX

Insights:
- [Key finding 1]
- [Key finding 2]
- [Action items]
```

---

### 15.4 TROUBLESHOOTING

**Form Not Submitting:**
1. Check browser console for errors
2. Verify Google Apps Script URL is correct
3. Test Apps Script independently
4. Check CORS issues

**WhatsApp Not Opening:**
1. Verify phone number format (no spaces, include country code)
2. Test on mobile device
3. Check if WhatsApp is installed

**Animations Not Working:**
1. Check GSAP loaded (browser console)
2. Verify ScrollTrigger plugin loaded
3. Check for JavaScript errors
4. Test in different browsers

**Slow Page Load:**
1. Run Lighthouse audit
2. Check image sizes (compress large images)
3. Verify CSS/JS minified
4. Check hosting performance
5. Use CDN for libraries

**Mobile Menu Not Opening:**
1. Check JavaScript console for errors
2. Verify click event listener attached
3. Test z-index of menu overlay
4. Check for conflicting CSS

---

### 15.5 UPDATING DESIGN

**Color Changes:**
1. Edit `css/input.css` CSS variables
2. Update `tailwind.config.js` color definitions
3. Rebuild Tailwind CSS
4. Test across all sections
5. Redeploy

**Typography Changes:**
1. Update Google Fonts import in HTML
2. Edit `tailwind.config.js` fontFamily
3. Update CSS custom properties
4. Test readability on mobile
5. Redeploy

**Layout Changes:**
1. Modify Tailwind classes in HTML
2. OR edit custom CSS
3. Test responsive behavior
4. Test cross-browser
5. Redeploy

---

### 15.6 BACKUP STRATEGY

**Before Any Major Changes:**
1. Download full site backup
2. Export Google Sheets data
3. Save current Git commit hash
4. Test changes locally first

**Automated Backups:**
- If using Git: Every commit is a backup
- If using cPanel: Set up automatic backups
- Download monthly local backups

---

### 15.7 FUTURE ENHANCEMENTS

**Phase 2 Features (Post-Launch):**
- [ ] Add portfolio/gallery section (client transformations)
- [ ] Blog for style tips
- [ ] Instagram feed integration
- [ ] Booking system integration (Calendly)
- [ ] Multi-language support (English/Hindi)
- [ ] Dark mode toggle
- [ ] Video testimonials
- [ ] Before/after slider for transformations
- [ ] Newsletter signup
- [ ] FAQ section
- [ ] Virtual consultation booking

**Advanced Features:**
- [ ] CMS integration (Contentful, Strapi)
- [ ] E-commerce (style box subscriptions)
- [ ] Client portal (login, wardrobe management)
- [ ] AI stylist chatbot
- [ ] Virtual try-on (AR)

---

## CONCLUSION

This design system provides a comprehensive blueprint for The Style Bureau website. All specifications, code examples, and guidelines are production-ready and follow industry best practices.

**Next Steps:**
1. Review and approve this design system
2. Proceed with implementation (use checklist in Section 13)
3. Deploy following guide in Section 14
4. Monitor and maintain per Section 15

**Key Contacts & Resources:**
- WhatsApp: [To be provided]
- Instagram: @thestylebureau
- Email: [To be provided]
- Google Analytics: [To be set up]

**Document Version Control:**
- Version 1.0 - October 25, 2024 - Initial comprehensive design system

---

**Ready for Implementation ✅**

This document should be referenced throughout development and maintained as the single source of truth for all design and technical decisions.
