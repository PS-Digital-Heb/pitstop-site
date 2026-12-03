# הגדרת התראות לידים (וואטסאפ + אימייל)

הטופס "לפרטים והזמנה" בעמוד המוצר שולח את הפרטים לסקריפט של Google Apps Script. הסקריפט רושם את הליד בגיליון, שולח אימייל ושולח הודעת וואטסאפ. ההגדרה נעשית פעם אחת וחינמית.

## 1. גיליון וסקריפט
1. פותחים Google Sheet חדש (למשל "לידים – Pit-Stop").
2. בתפריט: **תוספים ← Apps Script**.
3. מוחקים את הקוד הקיים ומדביקים את כל התוכן של `scripts/lead-notify.gs`. שומרים.

## 2. וואטסאפ דרך CallMeBot
1. שומרים באנשי הקשר בטלפון של המנהל את המספר של CallMeBot. המספר המעודכן מופיע ב-callmebot.com, בעמוד WhatsApp API.
2. שולחים אליו בוואטסאפ: `I allow callmebot to send me messages`
3. מתקבלת תשובה עם **apikey**.

## 3. הגדרות (Script properties)
ב-Apps Script: **Project Settings (גלגל שיניים) ← Script properties ← Add**:

| Property | ערך |
|---|---|
| `ADMIN_EMAIL` | הכתובת שאליה יגיעו הלידים |
| `WA_PHONE` | מספר הוואטסאפ בפורמט בינלאומי, בלי + (למשל `972501234567`) |
| `CALLMEBOT_KEY` | ה-apikey שהתקבל בשלב 2 |

## 4. בדיקה
בעורך בוחרים בפונקציה `testLead` ולוחצים **Run**. בהרצה הראשונה Google מבקשת אישור הרשאות (גיליון, שליחת מייל, גישה לאינטרנט). אחרי האישור אמורים להגיע מייל ווואטסאפ של "בדיקה".

## 5. פרסום
1. **Deploy ← New deployment ← Web app**.
2. *Execute as*: **Me**. *Who has access*: **Anyone**.
3. מעתיקים את ה-**Web app URL** (מסתיים ב-`/exec`).
4. מדביקים אותו ב-`src/assets/app.js`, בשורה `const LEAD_ENDPOINT = '';`, ודוחפים ל-main. (או שולחים אותו ל-Claude.)

כל עוד `LEAD_ENDPOINT` ריק, הטופס עובד באתר ומציג את הודעת האישור, אבל שום דבר לא נשלח.

> אחרי כל שינוי בקוד הסקריפט צריך **Deploy ← Manage deployments ← Edit ← New version**, אחרת הכתובת ממשיכה להריץ את הגרסה הקודמת.
