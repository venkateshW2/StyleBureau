# Bridal Form Issue

## Problem

The bridal form has **9 steps with 40+ fields**, but your Airtable "Bridal Consultations" table only has **15 fields**.

### Fields in Airtable (from Schema.yaml):
1. Bride Name ✓
2. Groom Name ✓
3. Email ✓
4. Phone Number ✓
5. Wedding Date ✓
6. Wedding Location ✓
7. Cultural Background ✓
8. Budget Range ✓
9. Bride Size ✓
10. Groom Size ✓
11. **Wedding Theme** (Long text - should be textarea, NOT checkboxes!)
12. **Style Preference** (Long text)
13. Special Requirements (Long text)
14. Pintrest Links (URL)
15. Additional Info (Long text)

### Fields in Form but NOT in Airtable (being skipped):
- climate
- weddingStyleOther
- colorPalette
- lifestyle
- comfortLevel
- postWeddingUsage
- maintenance
- brideHeight
- brideBodyShape
- brideHighlightAreas
- groomHeight
- groomBodyType
- groomFitPreference
- investmentPriority
- timeline
- numberOfEvents
- fabricPreferences
- embellishmentPreferences
- jewelryRequirements
- footwearPreferences
- colorsToAvoid
- stylesToAvoid
- favoriteDesigners
- styleInspiration
- allergies
- purchasedItems
- previousExperiences

## Current Error

`Cannot parse value "["Traditional/Classic","Destination/Beach"]" for field Wedding Theme`

**Cause**: Form uses checkboxes (sends array) but Airtable expects Long text (string)

## Solutions

### Option 1: Simplify Form (RECOMMENDED - 10 minutes)
Reduce bridal form from 9 steps to 3-4 steps with only the 15 fields Airtable has.

**Pros:**
- Quick fix
- Matches your actual data needs
- Form is simpler for users

**Cons:**
- Collects less detailed information

### Option 2: Expand Airtable Table (30+ minutes)
Add all missing fields to your Airtable "Bridal Consultations" table.

**Pros:**
- Keep the detailed 9-step form
- Collect comprehensive data

**Cons:**
- Takes longer
- Need to add 25+ fields to Airtable
- More complex data management

## Recommendation

**Go with Option 1** - The current bridal form is overly detailed. Most of those fields aren't essential for initial consultation booking. You can always collect more details later during the actual consultation.

Let me know which option you prefer!
