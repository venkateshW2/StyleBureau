# Services Section Update

## Changes Made

### ✅ Replaced "Sustainable Solutions" with "Bridal Consultation"

**Before:**
- 6 service cards
- Sustainable Solutions had "Book Consultation →" link to consultation.html
- No bridal service visible on homepage

**After:**
- 6 service cards
- **Bridal Consultation** now featured as a main service
- Links directly to bridal-form.html

### Service Card Details

**Bridal Consultation** (New)
- **Title**: Bridal Consultation
- **Subtitle**: Your Perfect Day, Perfectly Styled
- **Description**: Comprehensive styling for bride and groom, from engagement to reception. Wedding outfit curation, trousseau planning, and complete look coordination for your most special moments.
- **Link**: [bridal-form.html](../bridal-form.html)
- **Position**: 5th card (between Occasion Styling and Seasonal Updates)

### ✅ Added Sustainable Solutions Callout

**Location**: Below services grid, within services section

**Design**:
- Cream gradient background box
- Centered layout
- Instagram gradient button (purple-red-orange)
- Hover effect on button

**Content**:
- **Title**: Sustainable Solutions
- **Description**: "Interested in conscious luxury? Explore vintage curation, upcycling possibilities, and ethical brand partnerships. Connect with us on Instagram to discuss sustainable styling options."
- **CTA**: "Message on Instagram →"
- **Link**: https://instagram.com/thestylebureau

---

## Updated Services Structure

### Main Services (6 cards with booking forms)
1. **Bespoke Personal Shopping** → [shopping-form.html](../shopping-form.html)
2. **Wardrobe Curation** → [wardrobe-form.html](../wardrobe-form.html)
3. **Virtual Consultations** → [virtual-form.html](../virtual-form.html)
4. **Occasion Styling** → [occasion-form.html](../occasion-form.html)
5. **Bridal Consultation** → [bridal-form.html](../bridal-form.html) ⭐ NEW
6. **Seasonal Updates** → [seasonal-form.html](../seasonal-form.html)

### Additional Service (Instagram DM)
7. **Sustainable Solutions** → Instagram DM (no form)

---

## Reasoning

### Why This Structure Works

1. **Bridal Gets Prominence**: Bridal consultations are typically high-value services and deserve visibility on the homepage
2. **Sustainable Solutions Flexibility**: Not having a fixed form allows for custom discussions based on client needs (vintage, upcycling, ethical brands all require different approaches)
3. **Instagram for Sustainability**: Allows for:
   - Visual sharing of sustainable options
   - Personalized discussions
   - Flexibility in approach
   - Building community around conscious fashion

### User Journey

#### For Bridal Clients:
1. Visit homepage
2. See "Bridal Consultation" in services
3. Click "Book Consultation →"
4. Fill out comprehensive bridal form (9 steps)
5. Submit to Airtable

#### For Sustainable Fashion Clients:
1. Visit homepage
2. See "Sustainable Solutions" callout below services
3. Click "Message on Instagram →"
4. DM on Instagram to discuss custom sustainable options

---

## Consultation Selector Page Update

The [consultation.html](../consultation.html) page still shows all 6 services including Bridal Consultation, so users can also access bridal booking through:
- Homepage hero "Book Your Consultation" button → consultation.html → Bridal Consultation card

Both paths lead to the same bridal-form.html.

---

## Files Modified

- ✅ [index.html](../index.html)
  - Replaced Sustainable Solutions card with Bridal Consultation card
  - Added Sustainable Solutions callout with Instagram link

---

## Visual Design

### Sustainable Solutions Callout Styling
```css
- Background: Cream gradient (f8f6f3 → e8e6e3)
- Border radius: 12px
- Max width: 800px
- Padding: 2rem
- Centered with margin: 3rem auto 0

Button:
- Instagram gradient background (purple-red-orange)
- White text
- Border radius: 8px
- Hover: Lifts up 2px
- Smooth transition
```

---

## Next Steps (Optional)

### If you want to enhance further:

1. **Add Sustainable icon/image**: Could add a small leaf or recycle icon
2. **Create dedicated Sustainable page**: Full page explaining sustainable services (like a landing page)
3. **Add Pinterest link**: For sustainable fashion inspiration boards
4. **Track Instagram DMs**: Note in Airtable or CRM when sustainable inquiries come through Instagram

---

## Status

✅ **COMPLETE**: Services section updated with Bridal Consultation and Sustainable Solutions Instagram link

**Date**: January 26, 2025
