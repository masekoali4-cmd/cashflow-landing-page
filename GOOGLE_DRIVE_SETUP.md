# Google Drive & Google Sheets Analytics Setup Guide

This landing page automatically sends structured JSON payloads (`visit`, `click`, `lead`, and `sale`) to a **Google Apps Script Web App** endpoint (`GOOGLE_DRIVE_WEBHOOK_URL` in `src/config/siteConfig.ts`).

Every event is appended to dedicated tabs (`Visits`, `Clicks`, `Leads`, `Sales`) in a Google Sheet stored inside your Google Drive—and optionally logs JSON receipts to a Google Drive folder.

---

## Step 1: Create Your Google Sheet in Google Drive

1. Open [Google Drive](https://drive.google.com) and create a new **Google Sheet** (e.g., `Cash Flow Survival Guide - Analytics & Sales`).
2. Copy the **Spreadsheet ID** from the URL:
   `https://docs.google.com/spreadsheets/d/YOUR_SPREADSHEET_ID_HERE/edit`

---

## Step 2: Create the Google Apps Script Webhook

1. In your new Google Sheet, click **Extensions → Apps Script**.
2. Delete any boilerplate code inside `Code.gs` and paste the complete script below.
3. Replace `YOUR_SPREADSHEET_ID_HERE` (or leave it empty to auto-use the bound active spreadsheet!).

```javascript
/**
 * Google Apps Script Web App for The Cash Flow Survival Guide Landing Page
 * Receives POST requests for 'visit', 'click', 'lead', and 'sale' events
 * and appends them to tabs inside Google Sheets / Google Drive.
 */

const SPREADSHEET_ID = ''; // Optional: paste Spreadsheet ID if standalone; leave '' when bound to a Sheet
const BACKUP_DRIVE_FOLDER_ID = ''; // Optional: paste a Google Drive Folder ID to also save JSON sale receipts

function getTargetSpreadsheet() {
  if (SPREADSHEET_ID) {
    return SpreadsheetApp.openById(SPREADSHEET_ID);
  }
  return SpreadsheetApp.getActiveSpreadsheet();
}

function getOrCreateSheet(ss, sheetName, headers) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(rawBody);
    const ss = getTargetSpreadsheet();

    const eventType = String(data.eventType || 'unknown').toLowerCase();
    const meta = data.metadata || {};
    const common = [
      data.timestamp || new Date().toISOString(),
      data.id || '',
      data.sessionId || '',
      data.label || '',
      data.section || '',
      data.pageUrl || '',
      data.referrer || '',
      data.utmSource || '',
      data.utmMedium || '',
      data.utmCampaign || '',
    ];

    if (eventType === 'visit') {
      const sheet = getOrCreateSheet(ss, 'Visits', [
        'Timestamp', 'Event ID', 'Session ID', 'Label', 'Section',
        'Page URL', 'Referrer', 'UTM Source', 'UTM Medium', 'UTM Campaign',
        'Viewport Width', 'User Agent'
      ]);
      sheet.appendRow([...common, meta.viewportWidth || '', meta.userAgentShort || '']);
    } else if (eventType === 'click') {
      const sheet = getOrCreateSheet(ss, 'Clicks', [
        'Timestamp', 'Event ID', 'Session ID', 'Label', 'Section',
        'Page URL', 'Referrer', 'UTM Source', 'UTM Medium', 'UTM Campaign',
        'Metadata JSON'
      ]);
      sheet.appendRow([...common, JSON.stringify(meta)]);
    } else if (eventType === 'lead') {
      const sheet = getOrCreateSheet(ss, 'Leads', [
        'Timestamp', 'Event ID', 'Session ID', 'Label', 'Section',
        'Page URL', 'Referrer', 'UTM Source', 'UTM Medium', 'UTM Campaign',
        'Name', 'Email', 'WhatsApp', 'Interest'
      ]);
      sheet.appendRow([
        ...common,
        meta.name || '',
        meta.email || '',
        meta.whatsapp || '',
        meta.interest || ''
      ]);
    } else if (eventType === 'sale') {
      const sheet = getOrCreateSheet(ss, 'Sales', [
        'Timestamp', 'Event ID', 'Session ID', 'Label', 'Section',
        'Page URL', 'Referrer', 'UTM Source', 'UTM Medium', 'UTM Campaign',
        'Order Ref', 'Buyer Name', 'Buyer Email', 'Buyer WhatsApp',
        'Delivery Address', 'Business Type', 'Product Format',
        'Amount (ZAR)', 'Gateway', 'Mode'
      ]);
      sheet.appendRow([
        ...common,
        meta.orderRef || '',
        meta.buyerName || '',
        meta.buyerEmail || '',
        meta.buyerWhatsapp || '',
        meta.deliveryAddress || '',
        meta.businessType || '',
        meta.productFormat || '',
        meta.amountZar || '',
        meta.gateway || '',
        meta.mode || ''
      ]);

      // Optional: save individual JSON receipt file in Google Drive
      if (BACKUP_DRIVE_FOLDER_ID) {
        const folder = DriveApp.getFolderById(BACKUP_DRIVE_FOLDER_ID);
        const fileName = `sale-${meta.orderRef || data.id}.json`;
        folder.createFile(fileName, JSON.stringify(data, null, 2), MimeType.PLAIN_TEXT);
      }
    } else {
      const sheet = getOrCreateSheet(ss, 'OtherEvents', [
        'Timestamp', 'Event ID', 'Session ID', 'Label', 'Section',
        'Page URL', 'Referrer', 'UTM Source', 'UTM Medium', 'UTM Campaign',
        'Raw Payload'
      ]);
      sheet.appendRow([...common, rawBody]);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, eventType: eventType }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'Cash Flow Survival Guide Webhook Active' }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

---

## Step 3: Deploy as a Web App

1. In the Apps Script editor, click **Deploy → New deployment**.
2. Click the gear icon next to **Select type** and choose **Web app**.
3. Set:
   - **Description**: `Cash Flow Landing Page Logger`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
4. Click **Deploy**, authorize permissions when prompted, and copy the **Web app URL** (it ends in `/exec`).

---

## Step 4: Connect to the Landing Page

Add your Web App URL in **either** place:

- **Environment variable** (recommended for Vite / Vercel / Netlify):
  Create `.env.local` and set:
  ```env
  VITE_GOOGLE_DRIVE_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
  ```
- **Or directly in `src/config/siteConfig.ts`**:
  Update `GOOGLE_DRIVE_WEBHOOK_URL`.

---

## Step 5: Verify Before Going Live

1. Run `npm run dev` and open the landing page.
2. Click the floating **Analytics Log** pill at the bottom-right corner (`?debug=1` also forces it open in production).
3. Click **+ Test Visit**, interact with buttons, or submit a test checkout in **Test Mode**.
4. Confirm the `webhookStatus` changes to `"sent"` and check your Google Sheet tabs (`Visits`, `Clicks`, `Leads`, `Sales`) in Google Drive!
