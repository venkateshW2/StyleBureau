# Bridal Consultation Form - Google Sheets Setup

Complete guide to connect your Bridal Consultation Questionnaire to Google Sheets.

## Overview

This guide will help you:
- Create a Google Sheet to store consultation form submissions
- Set up automated email notifications
- Deploy the form handler script
- Connect it to your consultation.html page

---

## Step 1: Create Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it: **"Style Bureau - Bridal Consultations"**
4. Rename the first sheet tab to: **"Consultations"**

## Step 2: Set Up Column Headers

In the first row, add these column headers (A to AO - 41 columns total):

### Basic Information (Columns A-F)
| A | B | C | D | E | F |
|---|---|---|---|---|---|
| Timestamp | Bride's Name | Groom's Name | Contact Number | Email | Wedding Date |

### Location & Culture (Columns G-J)
| G | H | I | J |
|---|---|---|---|
| Country | Climate | Cultural Background | Religious Considerations |

### Wedding Vision (Columns K-N)
| K | L | M | N |
|---|---|---|---|
| Wedding Style | Other Style | Color Palette | Overall Vision |

### Lifestyle (Columns O-R)
| O | P | Q | R |
|---|---|---|---|
| Lifestyle | Comfort Level | Post-Wedding Usage | Maintenance Preference |

### Bride Sizing (Columns S-V)
| S | T | U | V |
|---|---|---|---|
| Bride Height | Bride Dress Size | Bride Body Shape | Bride Highlight Areas |

### Groom Sizing (Columns W-Z)
| W | X | Y | Z |
|---|---|---|---|
| Groom Height | Groom Size | Groom Body Type | Groom Fit Preference |

### Budget & Shopping (Columns AA-AD)
| AA | AB | AC | AD |
|---|---|---|---|
| Budget Range | Investment Priority | Shopping Preference | Timeline |

### Specific Requirements (Columns AE-AK)
| AE | AF | AG | AH | AI | AJ | AK |
|---|---|---|---|---|---|---|
| Number of Events | Fabric Preferences | Embellishment Preferences | Jewelry Requirements | Footwear Preferences | Colors to Avoid | Styles to Avoid |

### Inspiration (Columns AL-AN)
| AL | AM | AN |
|---|---|---|
| Favorite Designers | Style Inspiration | Pinterest/Instagram Links |

### Additional Info (Columns AO-AS)
| AO | AP | AQ | AR | AS |
|---|---|---|---|---|
| Allergies | Purchased Items | Previous Experiences | Additional Info | Status |

**Formatting Tips:**
- Bold the header row
- Freeze the header row: View > Freeze > 1 row
- Add data validation to Status column (dropdown): New, Contacted, In Progress, Completed
- Set column widths appropriately (especially for text fields)

---

## Step 3: Create Apps Script

1. In your Google Sheet, click **Extensions** > **Apps Script**
2. Delete any existing code
3. Copy and paste the following code:

```javascript
/**
 * Style Bureau - Bridal Consultation Form Handler
 * Receives consultation form submissions and adds to Google Sheet
 */

function doPost(e) {
  try {
    // Get the active sheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet()
      .getSheetByName('Consultations');

    if (!sheet) {
      throw new Error('Sheet "Consultations" not found');
    }

    // Parse incoming data
    const data = JSON.parse(e.postData.contents);

    // Add row to sheet with all 41 fields
    sheet.appendRow([
      new Date(),                           // A: Timestamp
      data.brideName || '',                 // B: Bride's Name
      data.groomName || '',                 // C: Groom's Name
      data.contactNumber || '',             // D: Contact Number
      data.email || '',                     // E: Email
      data.weddingDate || '',               // F: Wedding Date
      data.country || '',                   // G: Country
      data.climate || '',                   // H: Climate
      data.culturalBackground || '',        // I: Cultural Background
      data.religiousConsiderations || '',   // J: Religious Considerations
      data.weddingStyle || '',              // K: Wedding Style
      data.weddingStyleOther || '',         // L: Other Style
      data.colorPalette || '',              // M: Color Palette
      data.overallVision || '',             // N: Overall Vision
      data.lifestyle || '',                 // O: Lifestyle
      data.comfortLevel || '',              // P: Comfort Level
      data.postWeddingUsage || '',          // Q: Post-Wedding Usage
      data.maintenance || '',               // R: Maintenance Preference
      data.brideHeight || '',               // S: Bride Height
      data.brideDressSize || '',            // T: Bride Dress Size
      data.brideBodyShape || '',            // U: Bride Body Shape
      data.brideHighlightAreas || '',       // V: Bride Highlight Areas
      data.groomHeight || '',               // W: Groom Height
      data.groomSize || '',                 // X: Groom Size
      data.groomBodyType || '',             // Y: Groom Body Type
      data.groomFitPreference || '',        // Z: Groom Fit Preference
      data.budgetRange || '',               // AA: Budget Range
      data.investmentPriority || '',        // AB: Investment Priority
      data.shoppingPreference || '',        // AC: Shopping Preference
      data.timeline || '',                  // AD: Timeline
      data.numberOfEvents || '',            // AE: Number of Events
      data.fabricPreferences || '',         // AF: Fabric Preferences
      data.embellishmentPreferences || '',  // AG: Embellishment Preferences
      data.jewelryRequirements || '',       // AH: Jewelry Requirements
      data.footwearPreferences || '',       // AI: Footwear Preferences
      data.colorsToAvoid || '',             // AJ: Colors to Avoid
      data.stylesToAvoid || '',             // AK: Styles to Avoid
      data.favoriteDesigners || '',         // AL: Favorite Designers
      data.styleInspiration || '',          // AM: Style Inspiration
      data.pinterestLinks || '',            // AN: Pinterest/Instagram Links
      data.allergies || '',                 // AO: Allergies
      data.purchasedItems || '',            // AP: Purchased Items
      data.previousExperiences || '',       // AQ: Previous Experiences
      data.additionalInfo || '',            // AR: Additional Info
      'New'                                 // AS: Status
    ]);

    // Send email notification
    sendEmailNotification(data);

    // Return success response
    return ContentService.createTextOutput(
      JSON.stringify({
        success: true,
        message: 'Consultation form submitted successfully'
      })
    ).setMimeType(ContentService.MimeType.JSON);

  } catch(error) {
    // Log error
    console.error('Error:', error);

    // Return error response
    return ContentService.createTextOutput(
      JSON.stringify({
        success: false,
        error: error.toString()
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Send email notification when consultation form is submitted
 */
function sendEmailNotification(data) {
  // UPDATE THIS EMAIL ADDRESS
  const recipientEmail = 'your-email@example.com';

  const subject = '💍 New Bridal Consultation - ' + (data.brideName || 'New Inquiry');

  const body = `
New Bridal Consultation Received!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

BASIC INFORMATION:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Bride's Name: ${data.brideName || 'Not provided'}
Groom's Name: ${data.groomName || 'Not provided'}
Contact: ${data.contactNumber || 'Not provided'}
Email: ${data.email || 'Not provided'}
Wedding Date: ${data.weddingDate || 'Not provided'}

LOCATION & CULTURE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Country: ${data.country || 'Not provided'}
Climate: ${data.climate || 'Not provided'}
Cultural Background: ${data.culturalBackground || 'Not provided'}

WEDDING VISION:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Wedding Style: ${data.weddingStyle || 'Not provided'}
Color Palette: ${data.colorPalette || 'Not provided'}
Overall Vision: ${data.overallVision || 'Not provided'}

BUDGET & TIMELINE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Budget Range: ${data.budgetRange || 'Not provided'}
Timeline: ${data.timeline || 'Not provided'}
Number of Events: ${data.numberOfEvents || 'Not provided'}

BRIDE SIZING:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Height: ${data.brideHeight || 'Not provided'}
Dress Size: ${data.brideDressSize || 'Not provided'}
Body Shape: ${data.brideBodyShape || 'Not provided'}

GROOM SIZING:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Height: ${data.groomHeight || 'Not provided'}
Size: ${data.groomSize || 'Not provided'}
Body Type: ${data.groomBodyType || 'Not provided'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Submitted: ${new Date().toLocaleString('en-IN', {
  timeZone: 'Asia/Kolkata',
  dateStyle: 'full',
  timeStyle: 'long'
})}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 View full details in Google Sheets:
${SpreadsheetApp.getActiveSpreadsheet().getUrl()}
`;

  try {
    MailApp.sendEmail({
      to: recipientEmail,
      subject: subject,
      body: body
    });
  } catch(error) {
    console.error('Email notification error:', error);
    // Don't throw error - we still want form to succeed even if email fails
  }
}

/**
 * Send auto-response to the bride
 */
function sendAutoResponse(userEmail, userName) {
  const subject = 'Thank you for your Bridal Consultation Request - The Style Bureau';

  const body = `
Dear ${userName},

Thank you for completing our Bridal Consultation Questionnaire!

We're thrilled to be part of your wedding journey. Our team has received your detailed preferences and will carefully review all the information you've shared.

NEXT STEPS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. We'll review your questionnaire within 24-48 hours
2. Our stylist will prepare personalized recommendations
3. You'll receive a detailed email with:
   • Shop and tailor recommendations
   • Specific outfit suggestions based on your body type
   • Style guidance for each wedding event
   • Budget-appropriate options

In the meantime, feel free to:
• Follow us on Instagram: @thestylebureau
• Check out our style inspiration boards
• Prepare any additional questions you might have

We look forward to helping you look absolutely stunning on your special day!

Warm regards,
The Style Bureau Team

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
WhatsApp: [Your WhatsApp Number]
Email: hello@thestylebureau.com
Instagram: @thestylebureau
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is an automated confirmation. We'll be in touch soon with your personalized recommendations.
`;

  try {
    MailApp.sendEmail({
      to: userEmail,
      subject: subject,
      body: body
    });
  } catch(error) {
    console.error('Auto-response error:', error);
  }
}

/**
 * Test function - run this to test email notifications
 */
function testEmailNotification() {
  const testData = {
    brideName: 'Priya Sharma',
    groomName: 'Rahul Mehta',
    contactNumber: '+91 98765 43210',
    email: 'test@example.com',
    weddingDate: '2024-12-15',
    country: 'India',
    climate: 'Tropical/Hot',
    budgetRange: 'Mid-Range',
    timeline: '3-6 months available'
  };

  sendEmailNotification(testData);
  console.log('Test email sent! Check your inbox.');
}
```

4. **IMPORTANT:** Update line 81 with your email:
   ```javascript
   const recipientEmail = 'your-email@example.com'; // Change this to your actual email!
   ```

5. **OPTIONAL:** If you want to send auto-response emails to brides, add this line in the `doPost()` function after line 64 (after `sendEmailNotification(data);`):
   ```javascript
   sendAutoResponse(data.email, data.brideName);
   ```

6. Click **Save** (floppy disk icon or Ctrl+S)
7. Name the project: **"Bridal Consultation Handler"**

---

## Step 4: Test the Script (Optional but Recommended)

1. In Apps Script editor, select `testEmailNotification` from the dropdown menu at the top
2. Click **Run** (▶️ play button)
3. You'll be asked to authorize the script:
   - Click **Review Permissions**
   - Choose your Google account
   - Click **Advanced**
   - Click **Go to Bridal Consultation Handler (unsafe)**
   - Click **Allow**
4. Check your email - you should receive a test notification
5. Check the "Consultations" sheet - a test row should appear

---

## Step 5: Deploy as Web App

1. In Apps Script, click **Deploy** > **New deployment**
2. Click the gear icon (⚙️) next to "Select type"
3. Choose **Web app**
4. Configure settings:
   - **Description:** "Bridal Consultation Handler v1"
   - **Execute as:** Me (your email address)
   - **Who has access:** Anyone
5. Click **Deploy**
6. **IMPORTANT:** Copy the **Web app URL**
   - It looks like: `https://script.google.com/macros/s/AKfycbz.../exec`
   - Save this URL - you'll need it in the next step!

---

## Step 6: Add URL to consultation.html

1. Open `consultation.html` in your code editor
2. Find line 1023 (look for this code):
   ```javascript
   const GOOGLE_SHEETS_URL = 'YOUR_GOOGLE_SHEETS_WEB_APP_URL_HERE';
   ```
3. Replace with your actual Web App URL:
   ```javascript
   const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbz.../exec';
   ```
4. Save the file

---

## Step 7: Test the Complete Form

1. Open `consultation.html` in your browser
2. Fill out the entire questionnaire with test data
3. Submit the form
4. Verify:
   - ✅ "Thank You" message appears on the website
   - ✅ New row appears in your Google Sheet with all the data
   - ✅ Email notification received in your inbox
   - ✅ (If enabled) Auto-response sent to the test email

---

## Troubleshooting

### Form submits but no data appears in sheet

**Possible causes:**
- Sheet name doesn't match the script
- Script not deployed or wrong URL

**Solution:**
- Verify sheet tab is named exactly: `Consultations` (case-sensitive)
- Check that you copied the correct Web App URL
- Re-deploy: Deploy > Manage deployments > Edit > New version > Deploy

### No email notifications received

**Possible causes:**
- Email address not updated in script
- Gmail quota exceeded (100 emails/day for free accounts)

**Solution:**
- Edit Apps Script and update line 81 with your email
- Check Gmail spam folder
- Verify script authorization (run test function again)

### "Script function not found" error

**Solution:**
- Make sure you saved the script (Ctrl+S)
- Re-deploy with a new version

### CORS errors in browser console

**This is normal!**
- The form uses `mode: 'no-cors'` which prevents reading the response
- Data still reaches Google Sheets successfully
- The thank you message appears based on a timeout, not the response
- Check your Google Sheet to confirm submissions are working

### Form data is incomplete in sheet

**Solution:**
- Check that all field names in the HTML match the script exactly
- Common issue: typos in field names
- Compare `name=""` attributes in HTML with `data.fieldName` in script

---

## Data Management Tips

### Organize Your Data

1. **Use Status column** to track progress:
   - New (default)
   - Contacted
   - In Progress
   - Completed

2. **Add conditional formatting**:
   - Format > Conditional formatting
   - Set colors for different statuses (e.g., green for Completed)

3. **Create filters**:
   - Data > Create a filter
   - Filter by date, status, budget range, etc.

### Export & Backup

- **Export:** File > Download > Excel (.xlsx) or CSV
- **Backup:** File > Make a copy (recommended weekly)
- **Share:** Share with team members if needed

### Privacy & Security

- Only share the Google Sheet with team members who need access
- Never share the Web App URL publicly (though it's safe, it's best practice)
- Delete test submissions before going live
- Regularly backup your data

---

## Going Live Checklist

Before launching to real users:

- [ ] Email address updated in script (line 81)
- [ ] Test submission completed successfully
- [ ] Email notification received
- [ ] Web App URL added to consultation.html
- [ ] Test submissions deleted from sheet
- [ ] Status column dropdown configured
- [ ] Sheet shared with team members (if needed)
- [ ] Auto-response email reviewed (if using)

---

## Advanced: Email Formatting

For better-looking HTML emails, you can modify the `sendEmailNotification` function to use HTML:

```javascript
MailApp.sendEmail({
  to: recipientEmail,
  subject: subject,
  htmlBody: `<html>...formatted HTML...</html>`
});
```

---

## Need Help?

Common resources:
- [Google Apps Script Documentation](https://developers.google.com/apps-script)
- [Google Sheets API Reference](https://developers.google.com/sheets/api)
- Test your script regularly using the test function

---

**Setup Complete!** 🎉

Your Bridal Consultation Questionnaire is now connected to Google Sheets with automated email notifications. You'll receive detailed information about every consultation request, making it easy to provide personalized styling recommendations.
