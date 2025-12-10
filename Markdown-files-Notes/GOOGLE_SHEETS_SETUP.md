# Google Sheets Backend Setup Guide

Complete step-by-step guide to connect your contact form to Google Sheets.

## Overview

When users submit the contact form, data will be automatically sent to a Google Sheet where you can:
- View all inquiries in one place
- Receive email notifications
- Export data for CRM
- Track lead status

## Step 1: Create Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it: **"Style Bureau - Contact Form Submissions"**
4. Rename the first sheet tab to: **"Form Submissions"**

## Step 2: Set Up Column Headers

In the first row, add these column headers:

| A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|
| Timestamp | Name | Email | Phone | Message | Source | Status | Notes |

**Formatting (Optional):**
- Bold the header row
- Freeze the header row (View > Freeze > 1 row)
- Set Status column to dropdown: New, Contacted, Converted, Closed

## Step 3: Create Apps Script

1. In your Google Sheet, click **Extensions** > **Apps Script**
2. Delete any existing code
3. Copy and paste the following code:

```javascript
/**
 * Style Bureau - Contact Form Handler
 * Receives form submissions and adds to Google Sheet
 */

function doPost(e) {
  try {
    // Get the active sheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet()
      .getSheetByName('Form Submissions');

    if (!sheet) {
      throw new Error('Sheet "Form Submissions" not found');
    }

    // Parse incoming data
    const data = JSON.parse(e.postData.contents);

    // Add row to sheet
    sheet.appendRow([
      new Date(),                     // Timestamp
      data.name || '',                // Name
      data.email || '',               // Email
      data.phone || '',               // Phone (optional)
      data.message || '',             // Message
      data.source || 'Website',       // Source
      'New',                          // Status
      ''                              // Notes (empty initially)
    ]);

    // Send email notification
    sendEmailNotification(data);

    // Return success response
    return ContentService.createTextOutput(
      JSON.stringify({
        success: true,
        message: 'Form submitted successfully'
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
 * Send email notification when form is submitted
 */
function sendEmailNotification(data) {
  // UPDATE THIS EMAIL ADDRESS
  const recipientEmail = 'your-email@example.com';

  const subject = '🎨 New Style Bureau Inquiry';

  const body = `
New inquiry received from the website!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NAME: ${data.name}
EMAIL: ${data.email}
PHONE: ${data.phone || 'Not provided'}

MESSAGE:
${data.message}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Submitted: ${new Date().toLocaleString('en-IN', {
  timeZone: 'Asia/Kolkata',
  dateStyle: 'full',
  timeStyle: 'long'
})}

Source: ${data.source || 'Website'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

View all submissions:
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
 * Test function - you can run this to test email notifications
 */
function testEmailNotification() {
  const testData = {
    name: 'Test User',
    email: 'test@example.com',
    phone: '+91 98765 43210',
    message: 'This is a test inquiry to check if email notifications are working.',
    source: 'Manual Test'
  };

  sendEmailNotification(testData);
  console.log('Test email sent!');
}
```

4. **IMPORTANT:** Update line 48 with your email:
   ```javascript
   const recipientEmail = 'your-email@example.com'; // Change this!
   ```

5. Click **Save** (floppy disk icon)
6. Name the project: **"Contact Form Handler"**

## Step 4: Test the Script (Optional)

1. Select the `testEmailNotification` function from the dropdown
2. Click **Run** (play button)
3. You'll be asked to authorize:
   - Click **Review Permissions**
   - Choose your Google account
   - Click **Advanced** > **Go to Contact Form Handler (unsafe)**
   - Click **Allow**
4. Check your email - you should receive a test notification

## Step 5: Deploy as Web App

1. Click **Deploy** > **New deployment**
2. Click the gear icon (⚙️) next to "Select type"
3. Choose **Web app**
4. Configure settings:
   - **Description:** "Contact Form Handler v1"
   - **Execute as:** Me (your email)
   - **Who has access:** Anyone
5. Click **Deploy**
6. **IMPORTANT:** Copy the **Web app URL**
   - It looks like: `https://script.google.com/macros/s/ABC123.../exec`
   - You'll need this in the next step

## Step 6: Add URL to Website

1. Open `/js/main.js` in your code editor
2. Find this line:
   ```javascript
   googleSheetsUrl: '', // UPDATE THIS
   ```
3. Paste your web app URL:
   ```javascript
   googleSheetsUrl: 'https://script.google.com/macros/s/ABC123.../exec',
   ```
4. Save the file

## Step 7: Test the Form

1. Open your website in a browser
2. Go to the Contact section
3. Fill out the form with test data
4. Submit
5. Check:
   - ✅ Success message appears on website
   - ✅ New row appears in Google Sheet
   - ✅ Email notification received

## Troubleshooting

### Form submits but no data in sheet

**Cause:** Sheet name doesn't match script

**Solution:**
- Ensure sheet tab is named exactly: `Form Submissions`
- OR update the script with your sheet name

### No email notifications

**Cause:** Email address not updated in script

**Solution:**
- Edit Apps Script
- Update line 48 with your email
- Re-deploy (Deploy > Manage deployments > Edit > Deploy)

### "Permission denied" error

**Cause:** Script not authorized

**Solution:**
- Run test function first (Step 4)
- Grant permissions when prompted
- Try deploying again

### CORS errors in browser

**Solution:**
- This is normal with `mode: 'no-cors'`
- Form will still work
- Data will reach Google Sheets
- Check sheet to verify

### Old deployment still active

**Solution:**
- Deploy > Manage deployments
- Click pencil icon on current deployment
- Change version to "New version"
- Click Deploy

## Data Management

### Export Data

1. File > Download > CSV or Excel
2. Or use: Tools > Script editor > export functions

### Clean Up Old Entries

1. Select rows to delete
2. Right-click > Delete rows
3. Or create archive sheet and move old data

### Create Backups

1. File > Make a copy (weekly recommended)
2. Or use Google Sheets API for automated backups

## Advanced: Auto-Response Email (Optional)

Add this function to Apps Script to send auto-reply to users:

```javascript
function sendAutoResponse(userEmail, userName) {
  const subject = 'Thank you for contacting The Style Bureau';

  const body = `
Dear ${userName},

Thank you for reaching out to The Style Bureau!

We've received your inquiry and will respond within 24-48 hours.

In the meantime, feel free to:
• Follow us on Instagram: @thestylebureau
• Explore our services: https://thestylebureau.com

Looking forward to being part of your style journey.

Warm regards,
The Style Bureau Team

━━━━━━━━━━━━━━━━━━━━━━
This is an automated message. Please do not reply.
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
```

Then add this line in `doPost()` function after `sendEmailNotification(data);`:

```javascript
sendAutoResponse(data.email, data.name);
```

## Security Notes

- ✅ Web app URL is public but safe (no sensitive data exposed)
- ✅ Only accepts POST requests
- ✅ Form validation happens before submission
- ✅ Email addresses are never exposed to frontend
- ⚠️ Anyone can submit to your form (add CAPTCHA if spam is an issue)

## Need Help?

Common issues and solutions:
- Script doesn't save: Check for syntax errors (red underlines)
- Can't deploy: Ensure you're the sheet owner
- Emails not sending: Check Gmail quota (100/day for free accounts)

For more help, refer to:
- [Google Apps Script Documentation](https://developers.google.com/apps-script)
- [Google Sheets API](https://developers.google.com/sheets/api)

---

**Setup Complete!** Your contact form is now connected to Google Sheets with email notifications.
