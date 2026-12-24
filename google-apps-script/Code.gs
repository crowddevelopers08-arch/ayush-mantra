/**
 * Ayush Mantra – lead capture (Google Apps Script web app → Google Sheet)
 *
 * SETUP
 * 1. Open the Google Sheet → Extensions → Apps Script. Paste this whole file into Code.gs and Save.
 * 2. (Optional, for reading leads via doGet) Project Settings → Script properties → add
 *      API_KEY = <any long random text>
 * 3. Deploy → New deployment → type "Web app"
 *      Execute as:      Me
 *      Who has access:  Anyone
 *    Copy the Web app URL (ends in /exec).
 * 4. In the website's .env:  NEXT_PUBLIC_GAS_URL=<that /exec URL>   then restart / redeploy the site.
 * 5. After editing this script later: Deploy → Manage deployments → Edit → Version: "New version" → Deploy
 *    (the /exec URL stays the same).
 *
 * The website (app/api/submissions/route.ts) POSTs JSON like:
 *   { formName, source, name, phone, concern, location, lang, pageUrl, timestamp }
 * and treats the lead as saved ONLY if this script replies {"result":"success"}.
 */

const SHEET_NAME = "Leads";

// Column order in the sheet. Keep in sync with HEADERS in app/api/submissions/route.ts.
const HEADERS = ["Timestamp", "Form Name", "Source", "Name", "Phone", "Concern", "Location", "Language", "URL"];

// Which JSON field fills each column.
const FIELD_FOR = {
  "Timestamp": "timestamp",
  "Form Name": "formName",
  "Source": "source",
  "Name": "name",
  "Phone": "phone",
  "Concern": "concern",
  "Location": "location",
  "Language": "lang",
  "URL": "pageUrl",
};

/* ───────────────────────── POST: save a lead ───────────────────────── */

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000); // avoid two leads writing the same row at once

    if (!e || !e.postData || !e.postData.contents) {
      return json_({ result: "error", message: "Empty request body" });
    }

    const data = JSON.parse(e.postData.contents);

    // Basic validation so junk requests don't fill the sheet.
    const phone = String(data.phone || "").replace(/\D/g, "");
    if (!String(data.name || "").trim()) return json_({ result: "error", message: "Name is required" });
    if (!/^[6-9]\d{9}$/.test(phone)) return json_({ result: "error", message: "Invalid mobile number" });
    data.phone = phone;

    if (!data.timestamp) {
      data.timestamp = Utilities.formatDate(new Date(), "Asia/Kolkata", "dd/MM/yyyy, hh:mm:ss a");
    }
    if (!data.formName) data.formName = "Book Your Consultation";

    const sheet = getSheet_();
    const row = HEADERS.map(function (h) {
      return safe_(data[FIELD_FOR[h]]);
    });
    sheet.appendRow(row);
    const rowNumber = sheet.getLastRow();

    return json_({ result: "success", row: rowNumber });
  } catch (err) {
    console.error(err);
    return json_({ result: "error", message: String(err && err.message ? err.message : err) });
  } finally {
    try {
      lock.releaseLock();
    } catch (ignored) {}
  }
}

/* ───────────────────────── GET: health check / read leads ───────────────────────── */
/**
 *   <exec URL>                          → {"result":"success","status":"ok","sheet":"Leads","totalLeads":N}
 *   <exec URL>?action=leads&key=API_KEY → also returns the latest leads (default 50, max 500 via &limit=)
 *
 * Lead data is only returned with the correct API_KEY (Script properties), never publicly.
 */
function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    const sheet = getSheet_();
    const total = Math.max(sheet.getLastRow() - 1, 0);

    if (params.action !== "leads") {
      return json_({ result: "success", status: "ok", sheet: SHEET_NAME, totalLeads: total });
    }

    const apiKey = PropertiesService.getScriptProperties().getProperty("API_KEY");
    if (!apiKey || params.key !== apiKey) {
      return json_({ result: "error", message: "Unauthorized" });
    }

    const limit = Math.min(Math.max(parseInt(params.limit, 10) || 50, 1), 500);
    if (total === 0) return json_({ result: "success", totalLeads: 0, leads: [] });

    const count = Math.min(limit, total);
    const startRow = sheet.getLastRow() - count + 1;
    const values = sheet.getRange(startRow, 1, count, HEADERS.length).getDisplayValues();
    const leads = values.reverse().map(function (r) {
      const o = {};
      HEADERS.forEach(function (h, i) {
        o[h] = r[i];
      });
      return o;
    });

    return json_({ result: "success", totalLeads: total, leads: leads });
  } catch (err) {
    console.error(err);
    return json_({ result: "error", message: String(err && err.message ? err.message : err) });
  }
}

/* ───────────────────────── helpers ───────────────────────── */

/** Returns the Leads sheet, creating it (with a styled header row) if needed. */
function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

  const width = HEADERS.length;
  const current = sheet.getLastRow() > 0 ? sheet.getRange(1, 1, 1, width).getValues()[0] : [];
  const needsHeader = HEADERS.some(function (h, i) {
    return current[i] !== h;
  });

  if (needsHeader) {
    sheet.getRange(1, 1, 1, width).setValues([HEADERS]).setFontWeight("bold").setBackground("#0B2D23").setFontColor("#F3EFDF");
    sheet.setFrozenRows(1);
    // Keep phone numbers as text (no scientific notation / lost digits).
    sheet.getRange(1, HEADERS.indexOf("Phone") + 1, sheet.getMaxRows(), 1).setNumberFormat("@");
  }
  return sheet;
}

/** Stops spreadsheet formula injection (values starting with = + - @). */
function safe_(value) {
  const s = value === undefined || value === null ? "" : String(value).trim();
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
