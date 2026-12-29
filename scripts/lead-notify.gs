/**
 * Pit-Stop lead notifications: Google Apps Script web app.
 *
 * Receives the "לפרטים והזמנה" form from the product page (POST, JSON as text/plain),
 * logs it to the bound Google Sheet, emails the admin, and sends a WhatsApp via Green-API.
 * Also WhatsApps the same numbers when a visitor opens checkout.html ({type:'checkout'}).
 * Not part of the site build: paste it into Apps Script (see docs/leads-setup.md).
 *
 * Script properties (Project Settings > Script properties), so no secrets live in the repo:
 *   ADMIN_EMAIL  where the email goes; several addresses comma-separated
 *   WA_PHONE     admin WhatsApp number(s), international format, comma-separated, e.g. 972501234567,972521234567
 *   GREEN_URL    Green-API apiUrl, e.g. https://7105.api.greenapi.com
 *   GREEN_ID     Green-API idInstance
 *   GREEN_TOKEN  Green-API apiTokenInstance
 *   ADMIN_URL    optional: the dashboard page; default https://ps-digital-heb.github.io/pitstop-site/admin.html
 *
 * The site saves each lead in Firestore first and sends its id as leadId, so the email and WhatsApp
 * carry a link straight to that lead's card in the dashboard (ADMIN_URL#lead=<id>).
 */

const DEFAULT_ADMIN_URL = 'https://ps-digital-heb.github.io/pitstop-site/admin.html';

const FIELDS = ['name', 'phone', 'email', 'car', 'product'];

function doPost(e) {
  try {
    const lead = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (lead.type === 'checkout') return checkoutAlert(lead);
    const clean = {};
    FIELDS.forEach(k => { clean[k] = String(lead[k] || '').trim().slice(0, 300); });
    if (!clean.name || !/^05\d{8}$/.test(clean.phone)) return json({ ok: false, error: 'invalid' });
    clean.note = String(lead.note || '').trim().slice(0, 1000);
    clean.page = String(lead.page || '').slice(0, 300);
    const props = PropertiesService.getScriptProperties();
    // only a Firestore-style id, so the link can't be pointed anywhere else
    const id = String(lead.leadId || '');
    clean.link = /^[A-Za-z0-9_-]{1,64}$/.test(id) ? (props.getProperty('ADMIN_URL') || DEFAULT_ADMIN_URL) + '#lead=' + id : '';

    logToSheet(clean);
    notifyEmail(clean, props.getProperty('ADMIN_EMAIL'));
    sendWhatsApp(leadText(clean), props.getProperty('WA_PHONE'), props);
    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: String(err) });
  }
}

// Someone opened checkout.html: WhatsApp only (no email, no sheet row).
// The endpoint is public, so at most 30 of these go out per hour.
function checkoutAlert(d) {
  const cache = CacheService.getScriptCache();
  const key = 'checkout-' + Math.floor(Date.now() / 3600000), n = Number(cache.get(key) || 0);
  if (n >= 30) return json({ ok: false, error: 'rate' });
  cache.put(key, String(n + 1), 3600);
  const items = (Array.isArray(d.items) ? d.items : []).slice(0, 20).map(i => '• ' + String(i).slice(0, 200));
  const text = ['לקוח נכנס לעמוד התשלום – Pit-Stop']
    .concat(items.length ? items : ['הסל ריק'])
    .concat(items.length && d.total ? ['סה״כ: ' + String(d.total).slice(0, 30)] : [])
    .join('\n');
  const props = PropertiesService.getScriptProperties();
  sendWhatsApp(text, props.getProperty('WA_PHONE'), props);
  return json({ ok: true });
}

function leadText(l) {
  return [
    'ליד חדש מהאתר – Pit-Stop',
    'שם: ' + l.name,
    'נייד: ' + l.phone,
    'אימייל: ' + l.email,
    'רכב: ' + l.car,
    'מוצר: ' + l.product,
    l.note ? 'הערות: ' + l.note : '',
    l.page ? 'עמוד: ' + l.page : '',
    l.link ? '\nלכרטיס הפנייה בלוח הניהול:\n' + l.link : ''
  ].filter(Boolean).join('\n');
}

function logToSheet(l) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) return; // script not bound to a sheet: skip logging
  const sh = ss.getSheetByName('לידים') || ss.insertSheet('לידים');
  if (sh.getLastRow() === 0) sh.appendRow(['תאריך', 'שם', 'נייד', 'אימייל', 'רכב', 'מוצר', 'עמוד', 'כרטיס בלוח הניהול', 'הערות']);
  else [[8, 'כרטיס בלוח הניהול'], [9, 'הערות']].forEach(([c, t]) => { if (!sh.getRange(1, c).getValue()) sh.getRange(1, c).setValue(t); });
  // leading apostrophe keeps the phone's leading 0 and stops formula injection
  sh.appendRow([new Date(), safe(l.name), "'" + l.phone, safe(l.email), safe(l.car), safe(l.product), l.page, l.link, safe(l.note)]);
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

// WhatsApp via Green-API (green-api.com): a WhatsApp account linked to an "instance" by QR code
function sendWhatsApp(text, phone, props) {
  const api = props.getProperty('GREEN_URL'), id = props.getProperty('GREEN_ID'), token = props.getProperty('GREEN_TOKEN');
  if (!phone || !api || !id || !token) return;
  const url = api.replace(/\/$/, '') + '/waInstance' + id + '/sendMessage/' + token;
  // WA_PHONE may hold several numbers, comma-separated
  phone.split(',').map(p => p.replace(/\D/g, '')).filter(Boolean).forEach(p => {
    UrlFetchApp.fetch(url, {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      payload: JSON.stringify({ chatId: p + '@c.us', message: text })
    });
  });
}

const safe = s => /^[=+\-@]/.test(s) ? "'" + s : s;
const json = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

/** Run once from the editor to test email + WhatsApp without the site. */
function testLead() {
  const fake = { postData: { contents: JSON.stringify({ name: 'בדיקה', phone: '0501234567', email: 'test@example.com', car: 'Volkswagen Golf R Mk8', product: 'בדיקת מערכת', note: 'בדיקת שדה ההערות', page: 'editor', leadId: 'test' }) } };
  console.log(doPost(fake).getContent());
}
