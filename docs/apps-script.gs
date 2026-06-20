/**
 * Vayal Vimani — Google Apps Script Web App
 *
 * Setup:
 * 1) Open your Google Sheet → Extensions → Apps Script.
 * 2) Paste this file as `Code.gs`. Save.
 * 3) Set the two script properties:
 *      Project Settings → Script properties:
 *        SHEET_ID    = <your sheet ID>      (the long ID in the sheet URL)
 *        ADMIN_EMAIL = you@example.com      (where booking notifications go)
 * 4) Deploy → New deployment → Type: Web app
 *      Execute as: Me
 *      Who has access: Anyone
 *    Copy the `/exec` URL and put it in the frontend as:
 *        VITE_APPS_SCRIPT_URL=<paste the /exec URL>
 *
 * Notes:
 *  - Frontend posts JSON with Content-Type: text/plain (to avoid CORS preflight).
 *  - First call auto-creates a "Bookings" sheet with headers.
 *  - Sends an email to ADMIN_EMAIL on every booking, and to the farmer
 *    when an email address is provided.
 */

const SHEET_NAME = "Bookings";
const HEADERS = [
  "Booking ID",
  "Submitted At",
  "Farmer Name",
  "Phone",
  "Email",
  "Village",
  "Taluk",
  "District",
  "Farm Address",
  "Crop Type",
  "Farm Area",
  "Unit",
  "Tank Mix",
  "Preferred Date",
  "Preferred Time",
  "Notes",
];

function doPost(e) {
  try {
    const props = PropertiesService.getScriptProperties();
    const SHEET_ID = props.getProperty("SHEET_ID");
    const ADMIN_EMAIL = props.getProperty("ADMIN_EMAIL");
    if (!SHEET_ID) throw new Error("SHEET_ID script property not set");

    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.openById(SHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
    }

    const bookingId = "VV-" + new Date().getTime().toString(36).toUpperCase();
    const now = new Date();
    sheet.appendRow([
      bookingId,
      now,
      data.farmerName,
      data.phone,
      data.email || "",
      data.village,
      data.taluk,
      data.district,
      data.farmAddress,
      data.cropType,
      data.farmArea,
      data.unit,
      data.tankMixRequired,
      data.preferredDate,
      data.preferredTime,
      data.notes || "",
    ]);

    if (ADMIN_EMAIL) sendAdminEmail(ADMIN_EMAIL, bookingId, data);
    if (data.email) sendFarmerEmail(data.email, bookingId, data);

    return jsonOut({ success: true, bookingId: bookingId });
  } catch (err) {
    return jsonOut({ success: false, message: String(err) });
  }
}

function doGet() {
  return jsonOut({ ok: true, service: "Vayal Vimani Booking API" });
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

function rows(data, bookingId) {
  return [
    ["Booking ID", bookingId],
    ["Farmer", data.farmerName],
    ["Phone", data.phone],
    ["Email", data.email || "—"],
    ["Village", data.village],
    ["Taluk", data.taluk],
    ["District", data.district],
    ["Farm Address", data.farmAddress],
    ["Crop", data.cropType],
    ["Area", data.farmArea + " " + data.unit],
    ["Tank Mix", data.tankMixRequired],
    ["Preferred", data.preferredDate + " @ " + data.preferredTime],
    ["Notes", data.notes || "—"],
  ]
    .map(function (r) {
      return (
        '<tr><td style="padding:6px 12px;color:#666;font-size:12px">' +
        r[0] +
        '</td><td style="padding:6px 12px;font-weight:600">' +
        r[1] +
        "</td></tr>"
      );
    })
    .join("");
}

function sendAdminEmail(to, bookingId, data) {
  const html =
    '<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto">' +
    '<h2 style="color:#1f6b3a">New Vayal Vimani Booking</h2>' +
    "<p>Booking <b>" +
    bookingId +
    "</b> received.</p>" +
    '<table style="border-collapse:collapse;width:100%;border:1px solid #eee;border-radius:8px">' +
    rows(data, bookingId) +
    "</table>" +
    "</div>";
  MailApp.sendEmail({
    to: to,
    subject: "New Booking " + bookingId + " — " + data.farmerName,
    htmlBody: html,
  });
}

function sendFarmerEmail(to, bookingId, data) {
  const html =
    '<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto">' +
    '<h2 style="color:#1f6b3a">Thanks for booking with Vayal Vimani!</h2>' +
    "<p>Hi " +
    data.farmerName +
    ", we've received your drone spraying request." +
    " Our team will call you on <b>" +
    data.phone +
    "</b> shortly to confirm.</p>" +
    '<p>Your Booking ID: <b style="font-size:18px;color:#1f6b3a">' +
    bookingId +
    "</b></p>" +
    '<table style="border-collapse:collapse;width:100%;border:1px solid #eee;border-radius:8px">' +
    rows(data, bookingId) +
    "</table>" +
    '<p style="color:#888;font-size:12px;margin-top:16px">— Team Vayal Vimani</p>' +
    "</div>";
  MailApp.sendEmail({ to: to, subject: "Booking received — " + bookingId, htmlBody: html });
}
