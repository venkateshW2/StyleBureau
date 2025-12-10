# The Style Bureau - Luxury Styling & Wardrobe Curation

> A professional, elegant website for The Style Bureau - offering personalized styling consultations and wardrobe curation services.

[![Live Demo](https://img.shields.io/badge/demo-live-success)](https://your-demo-url.com)
[![License](https://img.shields.io/badge/license-Private-red)](LICENSE)

## ✨ Features

- **Elegant Design**: Cream, black, and gold color scheme with luxury aesthetics
- **Kinetic Animations**: Dramatic 3D shuffle effects and glitch animations on hero section
- **6 Service Types**: Comprehensive consultation forms for different styling needs
- **Multi-Step Forms**: Smart forms with progress tracking, validation, and auto-save
- **Responsive Design**: Mobile-first, fully responsive across all devices
- **Contact Integration**: WhatsApp Business, Instagram DM, and email forms
- **Ready for Airtable**: Forms ready to integrate with Airtable database

## 🎯 Services Offered

1. **Bridal Consultation** (Most Popular) - Comprehensive wedding styling
2. **Virtual Styling** - Remote styling consultations
3. **Personal Shopping** - Curated shopping experiences
4. **Occasion Styling** - Event-specific styling services
5. **Wardrobe Curation** - Complete wardrobe audits and organization
6. **Seasonal Updates** - Quick seasonal wardrobe refreshes

## 📁 Project Structure

```
StyleBureau/
├── index.html                     # Homepage with hero, services, process
├── consultation.html              # Service selector page (6 cards)
│
├── Forms/
│   ├── bridal-form.html          # 9-step bridal consultation (15-20 min)
│   ├── virtual-form.html         # 5-step virtual styling (10-12 min)
│   ├── shopping-form.html        # 4-step personal shopping (8-10 min)
│   ├── occasion-form.html        # 4-step occasion styling (6-8 min)
│   ├── wardrobe-form.html        # 5-step wardrobe curation (10-12 min)
│   └── seasonal-form.html        # 3-step seasonal update (5-7 min)
│
├── css/
│   ├── styles.css                # Homepage styles (876 lines)
│   └── consultation.css          # All form styles (shared across forms)
│
├── js/
│   ├── homepage.js               # Homepage interactivity & animations
│   └── consultation.js           # Form navigation, validation, auto-save
│
├── assets/                       # Images and icons
│
└── docs/
    ├── CLAUDE.md                 # Complete project documentation
    ├── AIRTABLE_INTEGRATION_GUIDE.md
    ├── AIRTABLE_VS_SHEETS_DEBATE.md
    ├── REFACTORING_GUIDE.md
    └── FORMS_SUMMARY.md
```

## 🚀 Quick Start

### Option 1: Open Directly (Fastest)

The website uses vanilla HTML, CSS, and JavaScript - no build process required:

```bash
# Simply open in browser
open index.html

# OR use a local server (recommended)
python -m http.server 8000
# Then visit: http://localhost:8000

# OR with Node.js
npx serve
# OR
npx http-server
```

### Option 2: GitHub Pages (Free Hosting)

1. **Fork or Clone this repository**
2. **Go to Settings > Pages**
3. **Select branch**: `main` or `master`
4. **Click Save**
5. **Your site is live at**: `https://username.github.io/StyleBureau`

### Option 3: Netlify (Recommended - 2 minutes)

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
cd StyleBureau
netlify deploy --prod
```

**OR** drag and drop the folder at [netlify.com/drop](https://app.netlify.com/drop)

### Option 4: Vercel (Also Great)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd StyleBureau
vercel --prod
```

**OR** drag and drop at [vercel.com](https://vercel.com/new)

## ⚙️ Configuration

### 1. Update Contact Information

Edit contact details in the homepage (`index.html`):

```html
<!-- WhatsApp Number -->
<a href="https://wa.me/YOUR_NUMBER">

<!-- Instagram Handle -->
<a href="https://instagram.com/YOUR_HANDLE">
```

### 2. Set Up Form Backend (Airtable - Recommended)

See [docs/AIRTABLE_INTEGRATION_GUIDE.md](docs/AIRTABLE_INTEGRATION_GUIDE.md) for complete setup.

**Quick Steps:**
1. Create Airtable account at [airtable.com](https://airtable.com)
2. Create base with 7 tables (one for each form type)
3. Create forms in Airtable for each service
4. Choose integration method:
   - **Option 1**: Redirect to Airtable forms (2 min setup)
   - **Option 2**: Embed Airtable forms via iframe (recommended)
   - **Option 3**: Use Airtable API (custom integration)

### 3. Customize Design

**Colors**: Edit `css/styles.css`
```css
:root {
  --primary: #0a0a0a;      /* Black */
  --cream: #f8f6f3;        /* Cream background */
  --gold: #c9a961;         /* Gold accent */
  --red: #ff33338c;        /* Red panel */
}
```

**Typography**: Update font imports in CSS files
- Primary: Space Grotesk
- Accent: Playfair Display

## 🎨 Key Features

### Kinetic Hero Animation

Dramatic 3D shuffle effect on homepage title with:
- Word-by-word stagger animation
- 3D transforms and rotations
- Glitch effect on "CURATOR" word
- Colored panels under "STYLE" and "BUREAU"

### Smart Multi-Step Forms

All consultation forms include:
- ✅ Progress bar with step counter
- ✅ Form validation before proceeding
- ✅ Auto-save to localStorage (prevents data loss)
- ✅ Previous/Next navigation
- ✅ Loading state during submission
- ✅ Thank you page after completion

### Responsive Design

- Mobile-first approach
- Breakpoints: 768px (tablet), 1024px (desktop)
- Touch-friendly form controls
- Optimized animations for mobile

## 🧪 Testing Locally

### Test the Homepage

1. Open `index.html` in browser
2. Verify animations work (kinetic shuffle, glitch effect)
3. Click "Book Your Consultation" → should go to `consultation.html`
4. Test service cards → should link to specific forms

### Test Forms

1. Open any form (e.g., `bridal-form.html`)
2. Fill out Step 1 → Click Next
3. Verify progress bar updates
4. Click Previous → verify data persists
5. Refresh page → verify auto-save works (localStorage)
6. Complete all steps → Submit
7. Verify thank you message appears

### Test on Mobile

```bash
# Get your local IP
ifconfig | grep "inet " | grep -v 127.0.0.1

# Start server on network
python -m http.server 8000

# Visit from phone: http://YOUR_IP:8000
```

## 📱 Browser Support

- ✅ Chrome (last 2 versions)
- ✅ Firefox (last 2 versions)
- ✅ Safari (last 2 versions)
- ✅ Edge (last 2 versions)
- ✅ Mobile Safari (iOS 13+)
- ✅ Chrome Mobile (Android)

## 🔧 Customization Guide

### Add a New Service

1. **Create form HTML**: Copy structure from `bridal-form.html`
2. **Add to service selector**: Edit `consultation.html`
3. **Update homepage**: Add service card in `index.html`
4. **Create Airtable table**: For storing submissions

### Modify Form Steps

Edit the form HTML file:
```html
<!-- Add new step -->
<div class="form-step" id="step-5">
  <h2>Step 5: Your New Step</h2>
  <div class="form-group">
    <label>Question</label>
    <input type="text" name="newField" required>
  </div>
</div>
```

Update `js/consultation.js`:
```javascript
// Update total steps
const totalSteps = 5; // if you added a 5th step
```

## 📊 Analytics (Optional)

Add Google Analytics 4:

```html
<!-- Add to <head> of index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-YOUR-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-YOUR-ID');
</script>
```

Track form completions:
```javascript
// In consultation.js after successful submission
gtag('event', 'form_submit', {
  'event_category': 'consultation',
  'event_label': 'bridal_form'
});
```

## 🐛 Troubleshooting

### Forms Not Saving

**Issue**: Data lost on page refresh
**Fix**: Check browser console for localStorage errors. Some browsers block localStorage in private mode.

### Animations Not Working

**Issue**: Hero animation not playing
**Fix**:
1. Clear browser cache
2. Check `js/homepage.js` is loading
3. Verify no JavaScript errors in console

### WhatsApp Link Not Working

**Issue**: WhatsApp not opening on mobile
**Fix**: Format number as `919876543210` (country code + number, no spaces/symbols)

### Form Submission Not Working

**Issue**: Submit button does nothing
**Fix**:
1. Check browser console for errors
2. Verify all required fields are filled
3. If using Airtable API, check credentials

## 📄 Documentation

- **[CLAUDE.md](CLAUDE.md)** - Complete project context and history
- **[AIRTABLE_INTEGRATION_GUIDE.md](docs/AIRTABLE_INTEGRATION_GUIDE.md)** - Step-by-step Airtable setup
- **[FORMS_SUMMARY.md](docs/FORMS_SUMMARY.md)** - Detailed breakdown of all forms
- **[REFACTORING_GUIDE.md](docs/REFACTORING_GUIDE.md)** - Modular architecture explanation

## 🎯 Deployment Checklist

- [ ] Update contact information (WhatsApp, Instagram)
- [ ] Set up Airtable integration
- [ ] Test all forms on mobile and desktop
- [ ] Add Google Analytics (optional)
- [ ] Test WhatsApp and Instagram links
- [ ] Verify all images load correctly
- [ ] Test on different browsers
- [ ] Set up custom domain (optional)
- [ ] Enable HTTPS
- [ ] Test form submissions end-to-end

## 🚀 Going Live

### For GitHub Pages:
```bash
git init
git add .
git commit -m "Initial commit - The Style Bureau website"
git branch -M main
git remote add origin https://github.com/username/StyleBureau.git
git push -u origin main
```

Then enable GitHub Pages in Settings > Pages.

### For Custom Domain:

**Netlify/Vercel:**
1. Go to Domain Settings
2. Add custom domain
3. Update DNS records at your registrar
4. Wait for SSL certificate (automatic)

## 🤝 Contributing

This is a private project for The Style Bureau. For questions or issues:
- Review documentation in `/docs` folder
- Check the [CLAUDE.md](CLAUDE.md) for project context

## 📜 License

Private/Proprietary - The Style Bureau © 2025

---

## 🛠️ Built With

- **HTML5** - Semantic markup
- **CSS3** - Custom styles with CSS variables
- **Vanilla JavaScript** - No frameworks needed
- **Space Grotesk** - Primary font
- **Playfair Display** - Accent font

## 📈 What's Next?

- [ ] Mobile responsiveness improvements
- [ ] Image gallery for portfolio
- [ ] Testimonials section
- [ ] Blog for style tips
- [ ] Before/After gallery
- [ ] Instagram feed integration
- [ ] SEO optimization
- [ ] Performance optimization

---

**Last Updated**: January 2025
**Status**: Ready for testing and deployment
**Demo**: [Add your demo URL after deployment]

**Made with ✨ for The Style Bureau**
