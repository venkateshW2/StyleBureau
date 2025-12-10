# 🚀 Quick Start Guide

Get your Style Bureau website up and running in 5 minutes!

## ✅ Step 1: Open the Website Locally

**Easiest Method - Just Open the File:**

1. Navigate to your StyleBureau folder
2. Double-click `index.html`
3. Website opens in your browser!

**OR Use a Local Server (Recommended):**

```bash
# Option A: Python (if installed)
cd /Users/justmac/w2app/StyleBureau
python -m http.server 8000
# Open http://localhost:8000

# Option B: Node.js serve
npx serve
# Open the URL shown

# Option C: VS Code Live Server
# Install Live Server extension
# Right-click index.html > "Open with Live Server"
```

## ⚙️ Step 2: Configure Your Details

### A. Update Contact Information

Edit `/js/main.js` (around line 8):

```javascript
const APP_CONFIG = {
    whatsappNumber: '919876543210',      // ⬅️ YOUR WhatsApp number
    instagramUsername: 'thestylebureau', // ⬅️ YOUR Instagram handle
    googleSheetsUrl: '',                  // ⬅️ Add after setup (Step 3)
    notificationEmail: 'your@email.com'   // ⬅️ YOUR email
};
```

**WhatsApp Number Format:**
- Include country code
- No spaces, no plus sign
- Example: `919876543210` (India)
- Example: `14155552671` (USA)

### B. Update Social Links

Edit `index.html` (scroll to Footer section, around line 515):

```html
<a href="https://instagram.com/thestylebureau" target="_blank">
  Instagram  <!-- ⬅️ Update your handle -->
</a>
<a href="mailto:hello@thestylebureau.com">
  Email  <!-- ⬅️ Update your email -->
</a>
```

## 📊 Step 3: Set Up Google Sheets (10 minutes)

**Follow the detailed guide:** [GOOGLE_SHEETS_SETUP.md](GOOGLE_SHEETS_SETUP.md)

**Quick version:**

1. Create Google Sheet named "Style Bureau - Contact Form Submissions"
2. Add column headers: Timestamp | Name | Email | Phone | Message | Source | Status | Notes
3. Extensions > Apps Script
4. Copy code from GOOGLE_SHEETS_SETUP.md
5. Update email address in script (line 48)
6. Deploy > New deployment > Web app
7. Copy the web app URL
8. Paste URL in `/js/main.js` under `googleSheetsUrl`

**Test it:**
- Submit form on website
- Check Google Sheet for new row
- Check email for notification

## 📈 Step 4: Add Google Analytics (Optional)

1. Create GA4 property at [analytics.google.com](https://analytics.google.com)
2. Get your Measurement ID (starts with `G-`)
3. Edit `index.html`, find line 55-63
4. Uncomment and update:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-YOUR-ID-HERE"></script>
   <script>
       window.dataLayer = window.dataLayer || [];
       function gtag(){dataLayer.push(arguments);}
       gtag('js', new Date());
       gtag('config', 'G-YOUR-ID-HERE');
   </script>
   ```

## 🌐 Step 5: Deploy to the Web

### Option A: Netlify (Fastest - Free)

1. Go to [netlify.com](https://netlify.com)
2. Sign up (free)
3. Drag your entire `StyleBureau` folder onto Netlify
4. Get instant URL: `your-site.netlify.app`
5. Add custom domain in settings (if you have one)

**That's it!** Your site is live.

### Option B: Vercel (Also Great - Free)

```bash
npx vercel
# Follow prompts
```

Or drag & drop at [vercel.com](https://vercel.com)

### Option C: Traditional Hosting

Upload all files via FTP to your hosting's `public_html` folder.

See [README.md](README.md#-deployment) for detailed deployment options.

## ✨ Step 6: Test Everything

**Checklist:**

- [ ] Website loads correctly
- [ ] All sections visible (Hero, About, Services, Process, Contact)
- [ ] Animations working (scroll down to see)
- [ ] Mobile menu works (resize browser)
- [ ] Form validation works (try submitting empty)
- [ ] Form submission works (check Google Sheet)
- [ ] Email notification received
- [ ] WhatsApp button opens WhatsApp
- [ ] Instagram button opens Instagram
- [ ] All links work
- [ ] Responsive on mobile (use device toolbar in Chrome)

## 🎨 Customization Quick Tips

### Change Colors

Edit `/css/input.css` (lines 9-20):

```css
:root {
  --accent-gold: #C9A961;  /* ⬅️ Change this */
  --warm-cream: #FAF8F3;   /* ⬅️ Or this */
}
```

### Change Text

Edit `index.html` directly. Find the text and change it. Keep the HTML tags the same.

### Add/Remove Services

In `index.html`, find the Services section. Copy/paste a service card block to add more, or delete one to remove.

## 🐛 Common Issues

**Form not submitting?**
- Check Google Sheets URL is correct in `/js/main.js`
- Check browser console for errors (F12)
- Verify Apps Script is deployed

**WhatsApp not working?**
- Check number format (no spaces, include country code)
- Test on mobile device

**Animations not smooth?**
- Ensure GSAP is loading (check browser console)
- Try different browser

**Page loading slow?**
- Images too large? Compress them
- Check internet connection
- Run Lighthouse audit (F12 > Lighthouse)

## 📚 Documentation

- **Full Design System:** [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)
- **Google Sheets Setup:** [GOOGLE_SHEETS_SETUP.md](GOOGLE_SHEETS_SETUP.md)
- **General Docs:** [README.md](README.md)

## 🎯 Next Steps

After launching:

1. **Week 1:**
   - Monitor form submissions daily
   - Test all contact methods
   - Gather initial feedback
   - Check analytics

2. **Month 1:**
   - Review analytics insights
   - Update content based on user behavior
   - Add Instagram feed (if needed)
   - Consider adding portfolio/gallery

3. **Ongoing:**
   - Update services as needed
   - Add client testimonials
   - Refresh seasonal content
   - Monitor performance

## 💡 Pro Tips

1. **Test on real devices** - Not just browser resize
2. **Ask friends to test** - Fresh eyes catch issues
3. **Monitor Google Sheet regularly** - Don't miss inquiries
4. **Set up email filters** - So notifications don't go to spam
5. **Backup regularly** - Download Google Sheet data monthly

## 🆘 Need Help?

1. Check [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) - Comprehensive documentation
2. Check browser console (F12) - Shows errors
3. Test in incognito mode - Rules out cache issues
4. Try different browser - Rules out browser-specific issues

---

## 🎉 You're Done!

Your luxury Style Bureau website is ready to launch.

**Remember to:**
- ✅ Update WhatsApp number
- ✅ Update Instagram handle
- ✅ Set up Google Sheets
- ✅ Test form submission
- ✅ Deploy to web
- ✅ Share your new website!

---

**Questions?** Review the full documentation in DESIGN_SYSTEM.md

**Ready to launch?** Just deploy to Netlify or Vercel and you're live!
