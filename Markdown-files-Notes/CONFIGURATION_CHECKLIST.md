# ⚙️ Configuration Checklist

Complete this checklist before deploying your website to ensure everything is configured correctly.

## 📋 Pre-Launch Checklist

### 1. Contact Information

- [ ] **WhatsApp Number** (`/js/main.js` line 8)
  - Format: Country code + number (no spaces, no +)
  - Example: `919876543210`
  - Current: `919876543210` ⬅️ **UPDATE THIS**

- [ ] **Instagram Username** (`/js/main.js` line 9)
  - Current: `thestylebureau`
  - Verified: [ ] Yes [ ] No

- [ ] **Notification Email** (`/js/main.js` line 11)
  - Current: `hello@thestylebureau.com` ⬅️ **UPDATE THIS**

### 2. Google Sheets Backend

- [ ] Google Sheet created
  - Name: "Style Bureau - Contact Form Submissions"
  - Sheet tab: "Form Submissions"

- [ ] Column headers added
  - Timestamp | Name | Email | Phone | Message | Source | Status | Notes

- [ ] Apps Script created
  - Code copied from GOOGLE_SHEETS_SETUP.md
  - Email updated in script (line 48)

- [ ] Apps Script deployed
  - Deployed as Web app
  - Execute as: Me
  - Who has access: Anyone

- [ ] Web app URL copied to `/js/main.js`
  - Line 10: `googleSheetsUrl`
  - Format: `https://script.google.com/macros/s/.../exec`

- [ ] Form tested
  - Submitted test form
  - Data appeared in Google Sheet
  - Email notification received

### 3. Google Analytics (Optional)

- [ ] GA4 property created
  - Property name: The Style Bureau
  - Measurement ID obtained (G-XXXXXXXXXX)

- [ ] Tracking code added to `index.html`
  - Lines 55-63 uncommented
  - Measurement ID updated (2 places)

- [ ] Tracking verified
  - Opened website
  - Checked GA4 Realtime report
  - Saw active user

### 4. Content Updates

- [ ] **Removed pricing** from all services
  - Changed to "Inquire About This Service"
  - Verified all 6 service cards updated

- [ ] **Social links** updated in footer
  - Instagram: `https://instagram.com/thestylebureau`
  - Pinterest: Updated or removed
  - Email: `mailto:your@email.com`

- [ ] **Copyright year** correct
  - Footer: © 2024 (or current year)

### 5. Meta Tags & SEO

- [ ] **Open Graph image** created
  - Size: 1200x630px
  - Uploaded to `/assets/images/og-image.jpg`
  - Updated in `index.html` (lines 23, 30)

- [ ] **Favicon** added
  - Generated favicons
  - Added to `/assets/favicons/`
  - Links added to `index.html` (after line 40)

- [ ] **Domain URLs** updated
  - Canonical URL (line 39)
  - Open Graph URL (line 22)
  - Twitter URL (line 27)

### 6. Testing

#### Desktop Testing
- [ ] Chrome - All features working
- [ ] Firefox - All features working
- [ ] Safari - All features working
- [ ] Edge - All features working

#### Mobile Testing
- [ ] iPhone (Safari) - Responsive & working
- [ ] Android (Chrome) - Responsive & working
- [ ] Mobile menu - Opens/closes smoothly
- [ ] Touch interactions - All work

#### Functionality Testing
- [ ] **Navigation**
  - All nav links scroll to sections
  - Header hides on scroll down
  - Header shows on scroll up
  - Mobile menu works

- [ ] **Forms**
  - Validation works (empty fields)
  - Email validation works
  - Submission succeeds
  - Success message shows
  - Form clears after submit

- [ ] **Integrations**
  - WhatsApp opens correctly (mobile & desktop)
  - Instagram opens correctly
  - Social links work

- [ ] **Animations**
  - Hero marquee scrolls
  - Page load sequence smooth
  - Service cards fade in on scroll
  - All scroll animations trigger
  - Magnetic buttons work (desktop)

- [ ] **Performance**
  - Page loads in < 3 seconds
  - No console errors
  - Images load quickly
  - Animations smooth (60fps)

### 7. Analytics Events

Test these are tracking (check GA4 Realtime):

- [ ] Page view
- [ ] CTA button click
- [ ] Service card click
- [ ] Form submission
- [ ] WhatsApp click
- [ ] Instagram click
- [ ] Navigation click
- [ ] Scroll to 50%

### 8. Accessibility

- [ ] **Keyboard navigation**
  - Tab through all interactive elements
  - Enter/Space activate buttons
  - Escape closes mobile menu

- [ ] **Screen reader** (optional)
  - Test with VoiceOver (Mac) or NVDA (Windows)
  - All images have alt text
  - Headings in logical order

- [ ] **Color contrast**
  - Text readable on all backgrounds
  - Links distinguishable

- [ ] **Reduced motion**
  - Test with system setting enabled
  - Animations still functional but not distracting

### 9. SEO

- [ ] **Lighthouse audit**
  - Performance: > 90
  - Accessibility: > 95
  - Best Practices: > 95
  - SEO: 100

- [ ] **Meta description** accurate
  - Describes services clearly
  - < 160 characters

- [ ] **Page title** descriptive
  - Includes main keywords
  - < 60 characters

### 10. Pre-Deployment

- [ ] **Remove test data**
  - No console.logs in production
  - No test form submissions in sheet
  - No dummy content

- [ ] **Backup files**
  - Copy entire folder to safe location
  - Export Google Sheet as backup

- [ ] **Final review**
  - All text reads professionally
  - No typos or grammatical errors
  - All links go to correct places

## 🚀 Deployment Checklist

### Netlify Deployment

- [ ] Account created at netlify.com
- [ ] Folder uploaded (drag & drop)
- [ ] Site URL received
- [ ] Custom domain added (if applicable)
- [ ] SSL certificate active (https://)
- [ ] Site loads correctly on live URL

### Post-Deployment

- [ ] Test live site on desktop
- [ ] Test live site on mobile
- [ ] Submit form on live site
- [ ] Verify Google Sheets receives data
- [ ] Check email notification
- [ ] Test WhatsApp on mobile device
- [ ] Test Instagram link
- [ ] Check all pages/sections load
- [ ] Verify HTTPS working

### Search Engines

- [ ] **Google Search Console**
  - Property added
  - Ownership verified
  - Sitemap submitted (optional for single page)

- [ ] **Bing Webmaster Tools** (optional)
  - Site added
  - Verified

## 📊 Monitoring Setup

### Week 1
- [ ] Check Google Sheet daily
- [ ] Respond to inquiries within 24 hours
- [ ] Monitor analytics daily
- [ ] Check for any errors

### Monthly
- [ ] Review analytics report
- [ ] Export Google Sheet backup
- [ ] Check site speed (Lighthouse)
- [ ] Update content if needed

## ✅ Launch Ready?

All items checked? **You're ready to launch!**

**Final steps:**
1. Deploy to Netlify/Vercel
2. Share URL with friends/colleagues for feedback
3. Announce on social media
4. Start receiving inquiries!

---

## 🔧 Quick Reference

**Config Files:**
- Contact info: `/js/main.js`
- Content: `index.html`
- Colors: `/css/input.css`
- Meta tags: `index.html` (head section)

**Important URLs to Update:**
- WhatsApp: `/js/main.js` line 8
- Instagram: `/js/main.js` line 9
- Google Sheets: `/js/main.js` line 10
- Email: `/js/main.js` line 11
- Social links: `index.html` footer section

**Documentation:**
- Quick start: [QUICK_START.md](QUICK_START.md)
- Full guide: [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)
- Google Sheets: [GOOGLE_SHEETS_SETUP.md](GOOGLE_SHEETS_SETUP.md)

---

**Last Updated:** October 25, 2024
