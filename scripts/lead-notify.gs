/**
 * Pit-Stop lead notifications: Google Apps Script web app.
 *
 * Receives the "לפרטים והזמנה" form from the product page (POST, JSON as text/plain),
 * logs it to the bound Google Sheet, emails the admin, and sends a WhatsApp via CallMeBot.
 * Not part of the site build: paste it into Apps Script (see docs/leads-setup.md).
 *
 * Script properties (Project Settings > Script properties), so no secrets live in the repo:
 *   ADMIN_EMAIL    where the email goes, e.g. orders@example.com
 *   WA_PHONE       admin WhatsApp number in international format, e.g. 972501234567
 *   CALLMEBOT_KEY  the API key CallMeBot sent to that WhatsApp number
 */

const FIELDS = ['name', 'phone', 'email', 'car', 'product'];

function doPost(e) {
  try {
    const lead = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const clean = {};
    FIELDS.forEach(k => { clean[k] = String(lead[k] || '').trim().slice(0, 300); });
    if (!clean.name || !/^05\d{8}$/.test(clean.phone)) return json({ ok: false, error: 'invalid' });
    clean.page = String(lead.page || '').slice(0, 300);

    logToSheet(clean);
    const props = PropertiesService.getScriptProperties();
    notifyEmail(clean, props.getProperty('ADMIN_EMAIL'));
    notifyWhatsApp(clean, props.getProperty('WA_PHONE'), props.getProperty('CALLMEBOT_KEY'));
    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: String(err) });
  }
}

function leadText(l) {
  return [
    'ליד חדש מהאתר – Pit-Stop',
    'שם: ' + l.name,
    'נייד: ' + l.phone,
    'אימייל: ' + l.email,
    'רכב: ' + l.car,
    'מוצר: ' + l.product,
    l.page ? 'עמוד: ' + l.page : ''
  ].filter(Boolean).join('\n');
}

function logToSheet(l) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) return; // script not bound to a sheet: skip logging
  const sh = ss.getSheetByName('לידים') || ss.insertSheet('לידים');
  if (sh.getLastRow() === 0) sh.appendRow(['תאריך', 'שם', 'נייד', 'אימייל', 'רכב', 'מוצר', 'עמוד']);
  // leading apostrophe keeps the phone's leading 0 and stops formula injection
  sh.appendRow([new Date(), safe(l.name), "'" + l.phone, safe(l.email), safe(l.car), safe(l.product), l.page]);
}

function notifyEmail(l, to) {
  if (!to) return;
  MailApp.sendEmail({
    to: to,
    subject: 'ליד חדש: ' + l.product,
    body: leadText(l),
    replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l.email) ? l.email : undefined
  });
}

function notifyWhatsApp(l, phone, key) {
  if (!phone || !key) return;
  const url = 'https://api.callmebot.com/whatsapp.php?phone=' + encodeURIComponent(phone) +
    '&text=' + encodeURIComponent(leadText(l)) + '&apikey=' + encodeURIComponent(key);
  UrlFetchApp.fetch(url, { muteHttpExceptions: true });
}

const safe = s => /^[=+\-@]/.test(s) ? "'" + s : s;
const json = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

/** Run once from the editor to test email + WhatsApp without the site. */
function testLead() {
  const fake = { postData: { contents: JSON.stringify({ name: 'בדיקה', phone: '0501234567', email: 'test@example.com', car: 'Volkswagen Golf R Mk8', product: 'בדיקת מערכת', page: 'editor' }) } };
  console.log(doPost(fake).getContent());
}
