# הגדרת התראות לידים (וואטסאפ + אימייל)

הטופס "לפרטים והזמנה" בעמוד המוצר שומר את הפנייה ב-Firestore (לשונית "פניות" בלוח הניהול) ושולח את הפרטים לסקריפט של Google Apps Script. הסקריפט רושם את הליד בגיליון, שולח אימייל ושולח הודעת וואטסאפ, ובשניהם קישור ישיר לכרטיס הפנייה בלוח הניהול. ההגדרה נעשית פעם אחת וחינמית.

## 1. גיליון וסקריפט
1. פותחים Google Sheet חדש (למשל "לידים – Pit-Stop").
2. בתפריט: **תוספים ← Apps Script**.
3. מוחקים את הקוד הקיים ומדביקים את כל התוכן של `scripts/lead-notify.gs`. שומרים.

## 2. וואטסאפ דרך Green-API
1. נרשמים ב-green-api.com ופותחים Instance בתוכנית Developer (חינם).
2. בעמוד ה-Instance לוחצים על הקוד (QR) וסורקים אותו מהטלפון: וואטסאפ ← הגדרות ← מכשירים מקושרים ← קישור מכשיר. המספר הזה ישלח את ההתראות.
3. מעתיקים מעמוד ה-Instance את: **apiUrl**, **idInstance**, **apiTokenInstance**.

## 3. הגדרות (Script properties)
ב-Apps Script: **Project Settings (גלגל שיניים) ← Script properties ← Add**:

| Property | ערך |
|---|---|
| `ADMIN_EMAIL` | הכתובות שאליהן יגיעו הלידים, מופרדות בפסיק |
| `WA_PHONE` | מספרי הוואטסאפ שמקבלים את ההתראה, בפורמט בינלאומי בלי +, מופרדים בפסיק (למשל `972501234567,972521234567`) |
| `GREEN_URL` | ה-apiUrl מ-Green-API |
| `GREEN_ID` | ה-idInstance |
| `GREEN_TOKEN` | ה-apiTokenInstance |
| `ADMIN_URL` | לא חובה. כתובת לוח הניהול לקישור בהתראה. ברירת מחדל: `https://ps-digital-heb.github.io/pitstop-site/admin.html` |

## 4. בדיקה
בעורך בוחרים בפונקציה `testLead` ולוחצים **Run**. בהרצה הראשונה Google מבקשת אישור הרשאות (גיליון, שליחת מייל, גישה לאינטרנט). אחרי האישור אמורים להגיע מייל ווואטסאפ של "בדיקה".

## 5. פרסום
1. **Deploy ← New deployment ← Web app**.
2. *Execute as*: **Me**. *Who has access*: **Anyone**.
3. מעתיקים את ה-**Web app URL** (מסתיים ב-`/exec`).
4. מדביקים אותו ב-`src/assets/app.js`, בשורה `const LEAD_ENDPOINT = '';`, ודוחפים ל-main. (או שולחים אותו ל-Claude.)

כל עוד `LEAD_ENDPOINT` ריק, הטופס עובד באתר ומציג את הודעת האישור, אבל שום דבר לא נשלח.

> אחרי כל שינוי בקוד הסקריפט צריך **Deploy ← Manage deployments ← Edit ← New version**, אחרת הכתובת ממשיכה להריץ את הגרסה הקודמת.
