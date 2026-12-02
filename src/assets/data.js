/* ---------- data ---------- */
// Product-fit keys. The search bar uses the full KW vehicle list in assets/vehicles.json (lazy-loaded);
// engines there carry one of these keys when products fit them. Products list the keys they fit in `fit`.
const CARS = {
  'vw-golfr':     {make:'פולקסווגן', model:'Golf R', gen:'Mk8',   engine:'2.0 TSI', code:'EA888.4', hp:320, years:'2021+'},
  'vw-golfr-mk75':{make:'פולקסווגן', model:'Golf R', gen:'Mk7.5', engine:'2.0 TSI', code:'EA888.3', hp:300, years:'2017-2020'},
  'vw-gti':       {make:'פולקסווגן', model:'Golf GTI', gen:'Mk8', engine:'2.0 TSI', code:'EA888.4', hp:245, years:'2020+'},
  'vw-gti-cs':    {make:'פולקסווגן', model:'Golf GTI', gen:'Mk8 Clubsport', engine:'2.0 TSI', code:'EA888.4', hp:300, years:'2021+'},
  'audi-s3':      {make:'אאודי', model:'S3', gen:'8Y', engine:'2.0 TFSI', code:'EA888.4', hp:310, years:'2020+'},
  'audi-rs3':     {make:'אאודי', model:'RS3', gen:'8Y', engine:'2.5 TFSI', code:'EA855', hp:400, years:'2021+'},
  'cupra-vz':     {make:'קופרה', model:'Formentor', gen:'VZ', engine:'2.0 TSI', code:'EA888.4', hp:310, years:'2021+'},
  'cupra-vz5':    {make:'קופרה', model:'Formentor', gen:'VZ5', engine:'2.5 TFSI', code:'EA855', hp:390, years:'2022+'},
  'skoda-rs':     {make:'סקודה', model:'Octavia RS', gen:'Mk4', engine:'2.0 TSI', code:'EA888.4', hp:245, years:'2020+'},
  'skoda-rs-tdi': {make:'סקודה', model:'Octavia RS', gen:'Mk4 TDI', engine:'2.0 TDI', code:'EA288', hp:200, years:'2020+'}
};
const carShort = k => `${CARS[k].model} ${CARS[k].gen}`;
const carName = k => `${CARS[k].make} ${carShort(k)}, ${CARS[k].engine} ${CARS[k].code} (${CARS[k].years})`;

const CATS = {
  software:   {name:'תוכנה וכיול', icon:'chip'},
  engine:     {name:'מנוע, יניקה וטורבו', icon:'turbo'},
  exhaust:    {name:'מערכות פליטה', icon:'pipe'},
  suspension: {name:'מתלים', icon:'spring'},
  brakes:     {name:'בלמים', icon:'disc'},
  drivetrain: {name:'הנעה ותיבה', icon:'gear'},
  ignition:   {name:'הצתה', icon:'bolt'}
};

const DYNO = {
  stock: [[1500,250],[2100,420],[5350,420],[6500,350]],
  apr1:  [[1500,265],[2500,530],[4800,530],[6000,452],[6500,405]],
  pcp:   [[1500,220],[3000,560],[5200,560],[6200,487],[6500,440]]
};

const P = [
{id:'remus-catback', cat:'exhaust', brand:'REMUS', art:'exhaust', badge:'רב מכר',
 name:'מערכת פליטה Cat-Back ספורטיבית', model:'Golf R Mk8 / S3 8Y / Formentor VZ', sku:'RM-956020-1500',
 price:14900, hp:9, nm:15, installPrice:650, install:'כ-2.5 שעות', warranty:'3 שנים', stock:true,
 fit:['vw-golfr','audi-s3','cupra-vz'],
 short:'נירוסטה T304, צינורות בכיפוף מנדרל ושסתום סאונד אלקטרוני.',
 desc:['מערכת ה-Cat-Back של REMUS מחליפה את כל מקטע הפליטה שמאחורי הממיר הקטליטי. הצינורות מכופפים במנדרל ושומרים על קוטר אחיד לאורך כל המסלול, כך שהגזים יוצאים מהר יותר והמנוע נושם בקלות.','השסתום האלקטרוני מתחבר למצבי הנהיגה המקוריים של הרכב: שקט בנסיעה עירונית, סאונד מלא במצב Race. המערכת מגיעה עם אישור תקינה אירופי ומותקנת על נקודות התלייה המקוריות.'],
 features:['נירוסטה T304 בעובי 1.5 מ״מ','שסתום אלקטרוני מסונכרן למצבי הנהיגה','4 קצוות Street Race בגימור קרבון או כרום','הפחתת משקל של 7.4 ק״ג','אישור EC להתקנה בכביש'],
 specs:[['חומר','נירוסטה T304'],['קוטר צינור','76 מ״מ'],['קצוות','4 × 98 מ״מ'],['משקל','14.2 ק״ג'],['שסתום','אלקטרוני, חיבור מקורי'],['תקינה','EC-ECE']]},

{id:'apr-stage1', cat:'software', brand:'APR', art:'ecu', badge:'רב מכר',
 name:'שדרוג תוכנת מנוע APR Stage 1', model:'מנוע EA888.4 2.0 TSI', sku:'APR-T2-EA8884-S1',
 price:5900, hp:66, nm:110, installPrice:0, install:'כ-1.5 שעות', warranty:'אחריות APR על התוכנה', stock:true, dyno:'apr1',
 fit:['vw-golfr','audi-s3','cupra-vz','vw-gti-cs'],
 short:'עד 386 כ״ס ו-530 Nm בלי להחליף חלקים.',
 desc:['כיול APR Stage 1 כותב מחדש את מפות ההזרקה, ההצתה ולחץ הטורבו במחשב המנוע המקורי. השדרוג מתאים לרכב סטוק לחלוטין ולא דורש חלקי חומרה נוספים.','כל כיול עובר בדיקות עמידות ובטיחות של APR, כולל הגנות המנוע המקוריות. התוכנה נטענת דרך חיבור OBD בעזרת כבל APR, ואפשר לחזור לתוכנה המקורית בכל רגע.'],
 features:['תוספת של עד 66 כ״ס ו-110 Nm בדלק 98','שמירה על כל הגנות המנוע המקוריות','אפשרות חזרה לתוכנת מקור בכל עת','נתוני כוח ומומנט שנמדדו ואומתו על ידי APR','עדכוני תוכנה חינם מ-APR'],
 specs:[['מנוע','EA888.4 2.0 TSI'],['כוח מקורי','320 כ״ס / 420 Nm'],['אחרי השדרוג','386 כ״ס / 530 Nm'],['דלק נדרש','98 אוקטן'],['חיבור','OBD-II, ללא פתיחת המחשב'],['זמן טעינה','כ-25 דקות']]},

{id:'apr-intake', cat:'engine', brand:'APR', art:'intake',
 name:'מערכת יניקה פתוחה APR Carbon', model:'מנוע EA888.4 2.0 TSI', sku:'APR-CI100046',
 price:4200, hp:6, nm:8, installPrice:300, install:'כשעה', warranty:'שנתיים', stock:true,
 fit:['vw-golfr','vw-gti','audi-s3','cupra-vz','skoda-rs','vw-gti-cs'],
 short:'מסנן בזרימה גבוהה ותא אוויר קר מסיבי קרבון.',
 desc:['מערכת היניקה של APR מחליפה את תיבת האוויר המקורית בתא סגור מסיבי קרבון ובמסנן קוני גדול. האוויר נשאב מאזור הפגוש הקדמי, רחוק מחום המנוע, ומגיע לטורבו בטמפרטורה נמוכה יותר.','הצינור עוצב בסימולציית זרימה כך שמהירות האוויר במד הזרימה נשארת יציבה, והמחשב המקורי ממשיך לקרוא נתונים מדויקים גם ללא כיול.'],
 features:['תא אוויר סגור מסיבי קרבון','מסנן רחיץ ורב-פעמי','סאונד יניקה וטורבו מודגש','התקנה על נקודות החיבור המקוריות','מתאים לרכב סטוק ולשדרוגי Stage'],
 specs:[['חומר התא','סיבי קרבון 2×2'],['קוטר כניסה לטורבו','89 מ״מ'],['מסנן','כותנה רב-שכבתית, רחיץ'],['תוספת כוח','עד 6 כ״ס'],['התקנה','ללא חיתוך או קידוח']]},

{id:'apr-intercooler', cat:'engine', brand:'APR', art:'intercooler',
 name:'אינטרקולר מוגדל APR', model:'פלטפורמת MQB Evo', sku:'APR-IC100030',
 price:6800, hp:8, nm:12, installPrice:900, install:'כ-3 שעות', warranty:'שנתיים', stock:false,
 fit:['vw-golfr','vw-gti','audi-s3','cupra-vz','skoda-rs','vw-gti-cs'],
 short:'ליבה גדולה ב-88% וכוח עקבי במשיכות חוזרות.',
 desc:['באינטרקולר המקורי טמפרטורת האוויר עולה מהר בנהיגה ספורטיבית, והמחשב מוריד כוח כדי להגן על המנוע. ליבת ה-APR בנויה בשיטת Bar & Plate עם נפח גדול בהרבה וזרימה חופשית יותר.','התוצאה היא כוח עקבי במשיכה העשירית כמו בראשונה, על המסלול ובימי קיץ חמים. החלק מומלץ במיוחד לרכבים בשדרוג Stage 2 ומעלה.'],
 features:['ליבת Bar & Plate גדולה ב-88% מהמקורית','ירידה של עד 25°C בטמפרטורת אוויר היניקה','מיכלי קצה יצוקים בזרימה אופטימלית','ללא שינוי בפגוש וללא חיתוך','מתאים לרכבי Stage 1 עד Stage 3'],
 specs:[['סוג ליבה','Bar & Plate, אלומיניום'],['נפח ליבה','גדול ב-88%'],['מידות ליבה','620 × 410 × 65 מ״מ'],['ירידה בטמפ׳ יניקה','עד 25°C'],['גימור','שחור, עמיד לחום']]},

{id:'kw-v3', cat:'suspension', brand:'KW', art:'coilover', badge:'רב מכר',
 name:'מתלי כיוונון KW Variant 3', model:'סט מלא, 4 בולמים', sku:'KW-35280-108',
 price:13500, installPrice:1200, install:'כ-4 שעות כולל גיאומטריה', warranty:'3 שנים', stock:true,
 fit:['vw-golfr','vw-gti','audi-s3','audi-rs3','vw-gti-cs','vw-golfr-mk75'],
 short:'גובה, ריבאונד וקומפרשן בכיוון נפרד. גוף נירוסטה.',
 desc:['ה-Variant 3 הוא סט המתלים הפופולרי של KW לנהגים שעוברים בין כביש למסלול. שיכוך הקפיצה (Rebound) ושיכוך הדחיסה (Compression) מכוונים בנפרד, כך שאפשר לבנות את התנהגות הרכב בדיוק לפי השימוש.','גוף הבולם עשוי נירוסטה ומוגן מקורוזיה, וכיוון הגובה נעשה בהברגה בלי לשנות את מהלך הבולם. אחרי ההתקנה מומלץ לבצע כיוון גיאומטריה מלא.'],
 features:['16 דרגות ריבאונד ו-6 דרגות קומפרשן','הנמכה של 20–45 מ״מ','גוף נירוסטה עמיד לקורוזיה','ערכת ביטול לבולמים אלקטרוניים (DCC)','מומלץ כיוון גיאומטריה אחרי ההתקנה'],
 specs:[['הנמכה קדמית','20–45 מ״מ'],['הנמכה אחורית','20–40 מ״מ'],['ריבאונד','16 דרגות'],['קומפרשן','6 דרגות'],['חומר','נירוסטה'],['ייצור','גרמניה']]},

{id:'st-xta', cat:'suspension', brand:'ST SUSPENSIONS', art:'coilover-st', badge:'מבצע',
 name:'מתלי כיוונון ST XTA', model:'סט מלא עם תושבות קמבר', sku:'ST-1828080H',
 price:7900, was:9300, installPrice:1200, install:'כ-4 שעות כולל גיאומטריה', warranty:'שנתיים', stock:true,
 fit:['vw-golfr','vw-gti','audi-s3','cupra-vz','skoda-rs','vw-gti-cs','vw-golfr-mk75','cupra-vz5','skoda-rs-tdi'],
 short:'קמבר מתכוונן ו-16 דרגות שיכוך במחיר נגיש.',
 desc:['ST Suspensions היא חברת הבת של KW, וה-XTA מביא את ההנדסה שלה לנהגים שרוצים מתלה מסלול במחיר נגיש. 16 דרגות כיוון לשיכוך מאפשרות לעבור בין נוחות יומיומית לאחיזה מקסימלית.','תושבות עליונות מאלומיניום עם כיוון קמבר כלולות בערכה, כך שאפשר לכוון את זווית הגלגל הקדמי לנהיגת מסלול בלי חלקים נוספים.'],
 features:['16 דרגות כיוון שיכוך','תושבות עליונות עם כיוון קמבר','הנמכה של 25–50 מ״מ','גוף פלדה מגולוונת','מבצע סוף עונה: 15% הנחה'],
 specs:[['הנמכה קדמית','25–50 מ״מ'],['הנמכה אחורית','25–45 מ״מ'],['שיכוך','16 דרגות, משולב'],['קמבר','מתכוונן, תושבת אלומיניום'],['ייצור','גרמניה']]},

{id:'apr-bbk', cat:'brakes', brand:'APR', art:'brakes',
 name:'ערכת בלמים גדולה APR, 6 בוכנות', model:'סרן קדמי, 380 מ״מ', sku:'APR-BRK00030',
 price:22900, installPrice:800, install:'כ-3 שעות', warranty:'שנתיים', stock:false,
 fit:['vw-golfr','audi-s3','audi-rs3','cupra-vz','vw-golfr-mk75','cupra-vz5'],
 short:'קליפרים מכורסמים מגוש אחד וצלחות צפות 380 מ״מ.',
 desc:['ערכת הבלמים של APR מחליפה את הבלמים הקדמיים בקליפרים מונובלוק של 6 בוכנות, מכורסמים מגוש אלומיניום אחד. הקשיחות הגבוהה נותנת דוושה קצרה ומדויקת גם אחרי סיבובים רבים במסלול.','הצלחות הדו-חלקיות בקוטר 380 מ״מ צפות על פעמון אלומיניום, מפזרות חום מהר ומפחיתות משקל לא מוקפץ. הערכה כוללת צינורות פלדה קלועה ורפידות ספורט.'],
 features:['קליפר מונובלוק 6 בוכנות','צלחות דו-חלקיות צפות 380 × 34 מ״מ','צינורות בלם בקליעת פלדה','רפידות ספורט לכביש ולמסלול','נכנס מאחורי חישוקי 19 אינץ׳ ומעלה'],
 specs:[['קליפר','6 בוכנות, מונובלוק'],['צלחת','380 × 34 מ״מ, דו-חלקית'],['חישוק מינימלי','19 אינץ׳'],['צבע קליפר','אדום / שחור'],['כולל','צינורות, רפידות, ברגים']]},

{id:'apr-coils', cat:'ignition', brand:'APR', art:'coils',
 name:'סלילי הצתה APR, סט 4', model:'מנועי TSI/TFSI 2.0', sku:'APR-MS100187',
 price:1250, installPrice:100, install:'כ-15 דקות', warranty:'שנתיים', stock:true,
 fit:['vw-golfr','vw-gti','audi-s3','cupra-vz','skoda-rs','vw-gti-cs','vw-golfr-mk75'],
 short:'ניצוץ חזק ויציב גם בלחץ טורבו גבוה.',
 desc:['בלחץ טורבו גבוה, סלילי ההצתה המקוריים מתקשים לייצר ניצוץ יציב ומופיעות החטאות הצתה. סלילי APR מספקים מתח גבוה יותר וזמן טעינה קצר, והם מתאימים במיוחד לרכבים עם שדרוג תוכנה.','הסלילים נכנסים ישירות במקום המקוריים עם אותו מחבר, וההתקנה לוקחת דקות ספורות.'],
 features:['אנרגיית ניצוץ גבוהה ב-25%','מונעים החטאות הצתה בלחץ טורבו גבוה','החלפה ישירה עם אותו מחבר','ראש אדום APR'],
 specs:[['כמות','4 יחידות'],['מתח יציאה','עד 40kV'],['התאמה','מנועי TSI/TFSI 2.0'],['התקנה','כ-15 דקות']]},

{id:'apr-shifter', cat:'drivetrain', brand:'APR', art:'shifter',
 name:'קיצור הילוכים APR Short Shifter', model:'תיבה ידנית 6 הילוכים', sku:'APR-MS100208',
 price:1650, installPrice:350, install:'כ-1.5 שעות', warranty:'שנתיים', stock:true,
 fit:['vw-gti','skoda-rs','vw-gti-cs'],
 short:'מהלך קצר ב-30% ותחושה מכנית חדה.',
 desc:['קיצור ההילוכים של APR מקצר את מהלך הידית בין ההילוכים ומחליף את הגומיות הרכות של המקור ברכיבים קשיחים. כל העברה מרגישה מדויקת וקצרה יותר.','גובה הידית מתכוונן בשלושה מצבים כדי להתאים לתנוחת הנהיגה שלכם. הערכה מתאימה לתיבות ידניות של 6 הילוכים בפלטפורמת MQB.'],
 features:['קיצור מהלך ב-30%','גובה ידית מתכוונן ב-3 מצבים','רכיבים מכורסמים מאלומיניום ופלדה','שימוש בידית ובבסיס המקוריים'],
 specs:[['קיצור מהלך','30%'],['תיבה','ידנית 6 הילוכים, MQB'],['חומר','אלומיניום 6061 ופלדה'],['כוונון גובה','3 מצבים']]},

{id:'pcp-is38', cat:'engine', brand:'PCP', art:'turbo', badge:'חדש',
 name:'טורבו היברידי PCP IS38+', model:'כולל כיול Stage 3 ייעודי', sku:'PCP-IS38P-HYB',
 price:11900, hp:110, nm:140, installPrice:3500, install:'כ-8 שעות', warranty:'שנה, אחריות PCP', stock:false, dyno:'pcp',
 fit:['vw-golfr','audi-s3','cupra-vz','vw-gti-cs'],
 short:'עד 430 כ״ס ו-560 Nm עם כיול PCP תואם.',
 desc:['ה-IS38+ של Power Code Performance משתמש בגוף הטורבו המקורי עם גלגל מדחס גדול יותר וגלגל טורבינה מעודכן. ההתקנה נשארת על נקודות החיבור המקוריות, והתגובה נשארת חדה כמעט כמו במקור.','הטורבו מגיע עם כיול PCP ייעודי שמותאם לחומרה החדשה. מומלץ להתקין אותו יחד עם אינטרקולר מוגדל ומערכת יניקה פתוחה.'],
 features:['גלגל מדחס מכורסם מגוש אחד (Billet)','החלפה ישירה בגוף המקורי','כיול PCP ייעודי כלול','עד 430 כ״ס ו-560 Nm','אחריות PCP לשנה'],
 specs:[['מדחס','Billet, 6+6 להבים'],['לחץ מקסימלי','2.0 בר'],['כוח מקסימלי','430 כ״ס'],['מומנט מקסימלי','560 Nm'],['דרישות','אינטרקולר, יניקה, דלק 98']]}
];
// <kw-suspension-accessories> generated by scripts/kw/accessories.py from the KW store (category 166). Do not edit by hand.
// Prices: KW UK price excl. VAT x 4.4 GBP->ILS x 1.18 Israeli VAT, rounded up to 5 shekels.
P.push(...[
{
"id": "kw-apspannerwrench100mm",
"cat": "suspension",
"brand": "AP",
"img": [
"assets/kw/apspannerwrench100mm-1.jpg"
],
"universal": true,
"name": "מפתח טבעת למתלים 100 מ״מ",
"model": "אביזרים וחלפים למתלים",
"sku": "68510039",
"price": 55,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "מפתח C לכיוון גובה במתלי AP עם צלחת קפיץ בקוטר 100 מ״מ.",
"desc": [
"מפתח C לכיוון גובה במתלי AP עם צלחת קפיץ בקוטר 100 מ״מ. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של AP",
"מתאים למתלי AP לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"מפתח טבעת"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-apspannerwrench80mm",
"cat": "suspension",
"brand": "AP",
"img": [
"assets/kw/apspannerwrench80mm-1.jpg"
],
"universal": true,
"name": "מפתח טבעת למתלים 80 מ״מ",
"model": "אביזרים וחלפים למתלים",
"sku": "68510084",
"price": 50,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "מפתח C לכיוון צלחת הקפיץ במתלי AP בקוטר 80 מ״מ.",
"desc": [
"מפתח C לכיוון צלחת הקפיץ במתלי AP בקוטר 80 מ״מ. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של AP",
"מתאים למתלי AP לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"מפתח טבעת"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-apspringperchtr52x3",
"cat": "suspension",
"brand": "AP",
"img": [
"assets/kw/apspringperchtr52x3-1.jpg",
"assets/kw/apspringperchtr52x3-2.jpg",
"assets/kw/apspringperchtr52x3-3.jpg"
],
"universal": true,
"name": "צלחת קפיץ TR52x3",
"model": "אביזרים וחלפים למתלים",
"sku": "65020393",
"price": 105,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "צלחת קפיץ חלופית בהברגה TR52x3 למתלי AP.",
"desc": [
"צלחת קפיץ חלופית בהברגה TR52x3 למתלי AP. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של AP",
"מתאים למתלי AP לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"צלחת קפיץ"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwadjustmentwheelforrebound",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwadjustmentwheelforrebound-1.jpg",
"assets/kw/kwadjustmentwheelforrebound-2.jpg",
"assets/kw/kwadjustmentwheelforrebound-3.jpg"
],
"universal": true,
"name": "גלגלת כיוון ריבאונד",
"model": "אביזרים וחלפים למתלים",
"sku": "68525100",
"price": 30,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "גלגלת לכיוון שיכוך הריבאונד בראש הבולם, חלק חלופי מקורי.",
"desc": [
"גלגלת לכיוון שיכוך הריבאונד בראש הבולם, חלק חלופי מקורי. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"גלגלת כיוון"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwassemblyspringperchblacktr52x2dmr82forinoxline",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwassemblyspringperchblacktr52x2dmr82for-1.jpg",
"assets/kw/kwassemblyspringperchblacktr52x2dmr82for-2.jpg",
"assets/kw/kwassemblyspringperchblacktr52x2dmr82for-3.jpg"
],
"universal": true,
"name": "צלחת קפיץ שחורה TR52x2 DMR82 למתלי Inox-Line",
"model": "אביזרים וחלפים למתלים",
"sku": "65245226",
"price": 105,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "צלחת קפיץ מורכבת בהברגה TR52x2 וקוטר 82 מ״מ, למפתח חצי עגול 75 מ״מ.",
"desc": [
"צלחת קפיץ מורכבת בהברגה TR52x2 וקוטר 82 מ״מ, למפתח חצי עגול 75 מ״מ. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"צלחת קפיץ"
],
[
"גרסה",
"TR52x2, קוטר 82 מ״מ, למפתח חצי עגול 75 מ״מ"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwassemblytopmountpurplewithplasticspringperch",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwassemblytopmountpurplewithplasticsprin-1.jpg",
"assets/kw/kwassemblytopmountpurplewithplasticsprin-2.jpg",
"assets/kw/kwassemblytopmountpurplewithplasticsprin-3.jpg"
],
"universal": true,
"name": "תושבת עליונה סגולה עם צלחת קפיץ",
"model": "אביזרים וחלפים למתלים",
"sku": "19100999",
"price": 255,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "תושבת עליונה מורכבת בגוון הסגול של KW, עם צלחת קפיץ מפלסטיק בהברגה TR52x2.",
"desc": [
"תושבת עליונה מורכבת בגוון הסגול של KW, עם צלחת קפיץ מפלסטיק בהברגה TR52x2. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"תושבת עליונה"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwdustcover",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwdustcover-1.jpg"
],
"universal": true,
"name": "כיסוי אבק לבולם",
"model": "אביזרים וחלפים למתלים",
"sku": "65210122",
"price": 50,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": [
{
"sku": "65210122",
"label": "100 מ״מ",
"price": 50
},
{
"sku": "65245009",
"label": "50 מ״מ",
"price": 50
},
{
"sku": "65245010",
"label": "70 מ״מ",
"price": 50
}
],
"short": "כיסוי שמגן על מוט הבוכנה מאבק ולכלוך. זמין ב-3 אורכים.",
"desc": [
"כיסוי שמגן על מוט הבוכנה מאבק ולכלוך. זמין ב-3 אורכים. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"3 גרסאות לבחירה",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"כיסוי אבק"
],
[
"באריזה",
"יחידה אחת"
],
[
"גרסאות",
"3"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwelastomer",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwelastomer-1.jpg",
"assets/kw/kwelastomer-2.jpg"
],
"universal": true,
"name": "אלסטומר (בולם חבטות)",
"model": "אביזרים וחלפים למתלים",
"sku": "65210025",
"price": 65,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": [
{
"sku": "65210025",
"label": "למוט בוכנה 10-12 מ״מ · אורך 65 מ״מ, צפיפות 400",
"price": 65
},
{
"sku": "65210334",
"label": "למוט בוכנה 10-12 מ״מ · אורך 65 מ״מ, צפיפות 500",
"price": 65
},
{
"sku": "65210032",
"label": "למוט בוכנה 15-18 מ״מ · אורך 50 מ״מ, צפיפות 500",
"price": 65
},
{
"sku": "65210027",
"label": "למוט בוכנה 15-18 מ״מ · אורך 65 מ״מ, צפיפות 500",
"price": 65
},
{
"sku": "65210028",
"label": "למוט בוכנה 15-18 מ״מ · אורך 65 מ״מ, צפיפות 650",
"price": 65
},
{
"sku": "65210029",
"label": "למוט בוכנה 20-12 מ״מ · אורך 50 מ״מ, צפיפות 400",
"price": 65
},
{
"sku": "65210030",
"label": "למוט בוכנה 20-12 מ״מ · אורך 50 מ״מ, צפיפות 500",
"price": 65
},
{
"sku": "65210046",
"label": "למוט בוכנה 20-12 מ״מ · אורך 50 מ״מ, צפיפות 600",
"price": 65
}
],
"short": "בולם חבטות לבולמי KW, בשני אורכים ושלוש דרגות קשיחות לפי קוטר מוט הבוכנה.",
"desc": [
"בולם חבטות לבולמי KW, בשני אורכים ושלוש דרגות קשיחות לפי קוטר מוט הבוכנה. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"8 גרסאות לבחירה",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"אלסטומר"
],
[
"תקינה",
"ללא צורך ברישום"
],
[
"באריזה",
"יחידה אחת"
],
[
"גרסאות",
"8"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwextensionofrebounddampingadjustment",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwextensionofrebounddampingadjustment-1.jpg",
"assets/kw/kwextensionofrebounddampingadjustment-2.jpg",
"assets/kw/kwextensionofrebounddampingadjustment-3.jpg"
],
"universal": true,
"name": "מאריך לכיוון ריבאונד",
"model": "אביזרים וחלפים למתלים",
"sku": "68525033",
"price": 185,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": [
{
"sku": "68525033",
"label": "אורך 100 מ״מ · מפתח 10",
"price": 185
},
{
"sku": "68525013",
"label": "אורך 100 מ״מ · מפתח 8",
"price": 185
},
{
"sku": "68525023",
"label": "אורך 100 מ״מ · מפתח 9",
"price": 185
},
{
"sku": "68525034",
"label": "אורך 150 מ״מ · מפתח 10",
"price": 185
},
{
"sku": "68525014",
"label": "אורך 150 מ״מ · מפתח 8",
"price": 185
},
{
"sku": "68525024",
"label": "אורך 150 מ״מ · מפתח 9",
"price": 185
},
{
"sku": "68525035",
"label": "אורך 200 מ״מ · מפתח 10",
"price": 185
},
{
"sku": "68525015",
"label": "אורך 200 מ״מ · מפתח 8",
"price": 185
},
{
"sku": "68525025",
"label": "אורך 200 מ״מ · מפתח 9",
"price": 185
},
{
"sku": "68525036",
"label": "אורך 250 מ״מ · מפתח 10",
"price": 185
},
{
"sku": "68525016",
"label": "אורך 250 מ״מ · מפתח 8",
"price": 185
},
{
"sku": "68525026",
"label": "אורך 250 מ״מ · מפתח 9",
"price": 185
},
{
"sku": "68525037",
"label": "אורך 300 מ״מ · מפתח 10",
"price": 185
},
{
"sku": "68525017",
"label": "אורך 300 מ״מ · מפתח 8",
"price": 185
},
{
"sku": "68525027",
"label": "אורך 300 מ״מ · מפתח 9",
"price": 185
},
{
"sku": "68525038",
"label": "אורך 350 מ״מ · מפתח 10",
"price": 185
},
{
"sku": "68525018",
"label": "אורך 350 מ״מ · מפתח 8",
"price": 185
},
{
"sku": "68525028",
"label": "אורך 350 מ״מ · מפתח 9",
"price": 185
}
],
"short": "מאריך שמביא את כפתור כיוון הריבאונד למקום נגיש. 6 אורכים ו-3 מידות מפתח.",
"desc": [
"מאריך שמביא את כפתור כיוון הריבאונד למקום נגיש. 6 אורכים ו-3 מידות מפתח. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"18 גרסאות לבחירה",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"מאריך כיוון ריבאונד"
],
[
"תקינה",
"ללא צורך ברישום"
],
[
"באריזה",
"יחידה אחת"
],
[
"גרסאות",
"18"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwformspring",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwformspring-1.jpg",
"assets/kw/kwformspring-2.jpg"
],
"universal": true,
"name": "קפיץ מעוצב KW",
"model": "אביזרים וחלפים למתלים",
"sku": "60210245",
"price": 295,
"fromPrice": true,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": [
{
"sku": "60210245",
"label": "סימון 60210245",
"price": 295
},
{
"sku": "60210203",
"label": "סימון 1036",
"price": 305
},
{
"sku": "60210268",
"label": "סימון 1043",
"price": 305
},
{
"sku": "60210008",
"label": "סימון 1009",
"price": 310
},
{
"sku": "60210092",
"label": "סימון 1009",
"price": 310
},
{
"sku": "60210122",
"label": "סימון 1009",
"price": 310
},
{
"sku": "60210011",
"label": "סימון 1013",
"price": 310
},
{
"sku": "60210000",
"label": "סימון 1015",
"price": 310
},
{
"sku": "60210034",
"label": "סימון 1017",
"price": 310
},
{
"sku": "60210096",
"label": "סימון 1018",
"price": 310
},
{
"sku": "60210097",
"label": "סימון 1019",
"price": 310
},
{
"sku": "60210098",
"label": "סימון 1020",
"price": 310
},
{
"sku": "60210115",
"label": "סימון 1022",
"price": 310
},
{
"sku": "60210116",
"label": "סימון 1023",
"price": 310
},
{
"sku": "60210117",
"label": "סימון 1024",
"price": 310
},
{
"sku": "60210135",
"label": "סימון 1025",
"price": 310
},
{
"sku": "60210128",
"label": "סימון 1027",
"price": 310
},
{
"sku": "60210198",
"label": "סימון 1034",
"price": 310
},
{
"sku": "60210269",
"label": "סימון 1044",
"price": 310
},
{
"sku": "60210275",
"label": "סימון 1045",
"price": 310
},
{
"sku": "60210286",
"label": "סימון 1046",
"price": 310
},
{
"sku": "60210014",
"label": "סימון 2002",
"price": 310
},
{
"sku": "60210015",
"label": "סימון 2003",
"price": 310
},
{
"sku": "60210095",
"label": "סימון 2008",
"price": 310
},
{
"sku": "60210129",
"label": "סימון 2011",
"price": 310
},
{
"sku": "60210130",
"label": "סימון 2012",
"price": 310
},
{
"sku": "60210152",
"label": "סימון 2017",
"price": 310
},
{
"sku": "60210159",
"label": "סימון 2018",
"price": 310
},
{
"sku": "60210178",
"label": "סימון 2022",
"price": 310
},
{
"sku": "60210257",
"label": "סימון 2039",
"price": 310
},
{
"sku": "60210271",
"label": "סימון 2041",
"price": 310
},
{
"sku": "60210052",
"label": "סימון 2506",
"price": 310
},
{
"sku": "60210121",
"label": "סימון 2512",
"price": 310
},
{
"sku": "60210194",
"label": "סימון 2522",
"price": 310
},
{
"sku": "60210071",
"label": "סימון 3008",
"price": 310
},
{
"sku": "60210062",
"label": "סימון 4003",
"price": 310
},
{
"sku": "60210204",
"label": "סימון 6008",
"price": 310
},
{
"sku": "60210044",
"label": "סימון 6009",
"price": 310
},
{
"sku": "60210032",
"label": "סימון 8002",
"price": 310
},
{
"sku": "60210109",
"label": "סימון 8005",
"price": 310
},
{
"sku": "60210101",
"label": "סימון 8007",
"price": 310
},
{
"sku": "60210142",
"label": "סימון 8011",
"price": 310
},
{
"sku": "60210172",
"label": "סימון 8013",
"price": 310
},
{
"sku": "60210170",
"label": "סימון 8016",
"price": 310
},
{
"sku": "60210181",
"label": "סימון 8017",
"price": 310
},
{
"sku": "60210234",
"label": "סימון 8024",
"price": 310
},
{
"sku": "60210246",
"label": "סימון 8026",
"price": 310
},
{
"sku": "60210256",
"label": "סימון 8027",
"price": 310
},
{
"sku": "60210289",
"label": "סימון 8030",
"price": 310
},
{
"sku": "60210150",
"label": "סימון 8101",
"price": 310
},
{
"sku": "60210018",
"label": "סימון 2502",
"price": 370
},
{
"sku": "60210392",
"label": "סימון 3022",
"price": 370
},
{
"sku": "60210180",
"label": "סימון 8020",
"price": 370
},
{
"sku": "60210171",
"label": "סימון 2021",
"price": 440
}
],
"short": "קפיץ חלופי מקורי בגימור צהוב RAL 1021, לפי מספר הסימון שעל הקפיץ המקורי.",
"desc": [
"קפיץ חלופי מקורי בגימור צהוב RAL 1021, לפי מספר הסימון שעל הקפיץ המקורי. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"54 גרסאות לבחירה",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"קפיץ"
],
[
"באריזה",
"יחידה אחת"
],
[
"גרסאות",
"54"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwimpactsocketwrenchwrenchsize22fortopmounts",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwimpactsocketwrenchwrenchsize22fortopmo-1.jpg",
"assets/kw/kwimpactsocketwrenchwrenchsize22fortopmo-2.jpg",
"assets/kw/kwimpactsocketwrenchwrenchsize22fortopmo-3.jpg",
"assets/kw/kwimpactsocketwrenchwrenchsize22fortopmo-4.jpg"
],
"universal": true,
"name": "בוקסה למפתח אימפקט 22 לתושבות עליונות",
"model": "אביזרים וחלפים למתלים",
"sku": "68510179",
"price": 150,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "בוקסה ייעודית להרכבה ופירוק של תושבות יוניבול עליונות.",
"desc": [
"בוקסה ייעודית להרכבה ופירוק של תושבות יוניבול עליונות. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"בוקסה לאימפקט"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwintermediateringpurpleformountingmainandhelper",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwintermediateringpurpleformountingmaina-1.jpg",
"assets/kw/kwintermediateringpurpleformountingmaina-2.jpg",
"assets/kw/kwintermediateringpurpleformountingmaina-3.jpg"
],
"universal": true,
"name": "טבעת ביניים סגולה לקפיץ ראשי ועזר",
"model": "אביזרים וחלפים למתלים",
"sku": "65243418",
"price": 50,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": [
{
"sku": "65243418",
"label": "גובה 17 מ״מ (Clubsport)",
"price": 50
},
{
"sku": "65243000",
"label": "גובה 20 מ״מ (סטנדרט)",
"price": 50
}
],
"short": "טבעת שמחברת בין הקפיץ הראשי לקפיץ העזר. בגובה 20 מ״מ (סטנדרט) או 17 מ״מ (Clubsport).",
"desc": [
"טבעת שמחברת בין הקפיץ הראשי לקפיץ העזר. בגובה 20 מ״מ (סטנדרט) או 17 מ״מ (Clubsport). החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"2 גרסאות לבחירה",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"טבעת ביניים"
],
[
"באריזה",
"יחידה אחת"
],
[
"גרסאות",
"2"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwintermediateringyellowformountingmainandhelper",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwintermediateringyellowformountingmaina-1.jpg",
"assets/kw/kwintermediateringyellowformountingmaina-2.jpg",
"assets/kw/kwintermediateringyellowformountingmaina-3.jpg"
],
"universal": true,
"name": "טבעת ביניים צהובה לקפיץ ראשי ועזר",
"model": "אביזרים וחלפים למתלים",
"sku": "65241153",
"price": 50,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "טבעת שמחברת בין הקפיץ הראשי לקפיץ העזר, בגובה 20 מ״מ.",
"desc": [
"טבעת שמחברת בין הקפיץ הראשי לקפיץ העזר, בגובה 20 מ״מ. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"טבעת ביניים"
],
[
"גרסה",
"גובה 20 מ״מ (סטנדרט)"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwracingbgswaybarbracketm10aluminum",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwracingbgswaybarbracketm10aluminum-1.jpg"
],
"universal": true,
"name": "תושבת מוט מייצב M10 אלומיניום, Racing",
"model": "אביזרים וחלפים למתלים",
"sku": "68525006",
"price": 385,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "תושבת מוט מייצב מאלומיניום לסדרת המירוץ של KW, בורג M10.",
"desc": [
"תושבת מוט מייצב מאלומיניום לסדרת המירוץ של KW, בורג M10. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"תושבת מוט מייצב"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwracingbgswaybarbracketm10steel",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwracingbgswaybarbracketm10steel-1.jpg"
],
"universal": true,
"name": "תושבת מוט מייצב M10 פלדה, Racing",
"model": "אביזרים וחלפים למתלים",
"sku": "68525261",
"price": 540,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "תושבת מוט מייצב מפלדה לסדרת המירוץ של KW, בורג M10.",
"desc": [
"תושבת מוט מייצב מפלדה לסדרת המירוץ של KW, בורג M10. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"תושבת מוט מייצב"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwracingdroplinkkit",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwracingdroplinkkit-1.jpg",
"assets/kw/kwracingdroplinkkit-2.jpg"
],
"universal": true,
"name": "ערכת מוטות חיבור מתכווננים, Racing",
"model": "אביזרים וחלפים למתלים",
"sku": "68510554",
"price": 695,
"fromPrice": true,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": [
{
"sku": "68510554",
"label": "110-135 מ״מ",
"price": 695
},
{
"sku": "68510555",
"label": "135-160 מ״מ",
"price": 695
},
{
"sku": "68510556",
"label": "160-185 מ״מ",
"price": 695
},
{
"sku": "68510557",
"label": "185-210 מ״מ",
"price": 735
},
{
"sku": "68510558",
"label": "210-235 מ״מ",
"price": 735
},
{
"sku": "68510559",
"label": "235-260 מ״מ",
"price": 735
},
{
"sku": "68510560",
"label": "260-285 מ״מ",
"price": 735
},
{
"sku": "68510561",
"label": "285-310 מ״מ",
"price": 775
},
{
"sku": "68510562",
"label": "310-335 מ״מ",
"price": 775
},
{
"sku": "68510563",
"label": "335-360 מ״מ",
"price": 775
}
],
"short": "ערכת Drop Link מתכווננת מסדרת Track Performance, ב-5 טווחי אורך.",
"desc": [
"ערכת Drop Link מתכווננת מסדרת Track Performance, ב-5 טווחי אורך. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"10 גרסאות לבחירה",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"מוט מייצב"
],
[
"באריזה",
"יחידה אחת"
],
[
"גרסאות",
"10"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwracingshimkitwith60mmboltspacing",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwracingshimkitwith60mmboltspacing-1.jpg",
"assets/kw/kwracingshimkitwith60mmboltspacing-2.jpg",
"assets/kw/kwracingshimkitwith60mmboltspacing-3.jpg"
],
"universal": true,
"name": "ערכת שימים למירוץ, מרווח ברגים 60 מ״מ",
"model": "אביזרים וחלפים למתלים",
"sku": "68511522",
"price": 740,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "ערכת שימים לבולמי GT3 של KW לכיוון קמבר מדויק, מסדרת Track Performance.",
"desc": [
"ערכת שימים לבולמי GT3 של KW לכיוון קמבר מדויק, מסדרת Track Performance. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"ערכת שימים"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwspannerwrench",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwspannerwrench-1.jpg"
],
"universal": true,
"name": "מפתח טבעת KW",
"model": "אביזרים וחלפים למתלים",
"sku": "68510039",
"price": 55,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": [
{
"sku": "68510039",
"label": "100 מ״מ",
"price": 55
},
{
"sku": "68510004",
"label": "80 מ״מ, חריצים זוויתיים",
"price": 55
},
{
"sku": "68510435",
"label": "88 מ״מ, חריצים עגולים",
"price": 55
},
{
"sku": "68510033",
"label": "חצי עגול 75 מ״מ, Inox-Line",
"price": 55
}
],
"short": "מפתח C מקורי לכיוון גובה במתלי KW. זמין ב-4 גרסאות לפי סוג צלחת הקפיץ.",
"desc": [
"מפתח C מקורי לכיוון גובה במתלי KW. זמין ב-4 גרסאות לפי סוג צלחת הקפיץ. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"4 גרסאות לבחירה",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"מפתח טבעת"
],
[
"תקינה",
"ללא צורך ברישום"
],
[
"באריזה",
"יחידה אחת"
],
[
"גרסאות",
"4"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwspecialtoolkitforcoilovers",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwspecialtoolkitforcoilovers-1.jpg",
"assets/kw/kwspecialtoolkitforcoilovers-2.jpg",
"assets/kw/kwspecialtoolkitforcoilovers-3.jpg",
"assets/kw/kwspecialtoolkitforcoilovers-4.jpg"
],
"universal": true,
"name": "ערכת כלים מיוחדת למתלים, 30 חלקים",
"model": "אביזרים וחלפים למתלים",
"sku": "68511185",
"price": 580,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "ערכת כלים להרכבת תושבות עליונות ובולמים, ב-30 חלקים.",
"desc": [
"ערכת כלים להרכבת תושבות עליונות ובולמים, ב-30 חלקים. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"כלי מיוחד"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwspiritlevelforwheelcentreedgeofwheelarch",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwspiritlevelforwheelcentreedgeofwheelar-1.jpg",
"assets/kw/kwspiritlevelforwheelcentreedgeofwheelar-2.jpg",
"assets/kw/kwspiritlevelforwheelcentreedgeofwheelar-3.jpg"
],
"universal": true,
"name": "פלס למדידת גובה מרכז גלגל עד קשת",
"model": "אביזרים וחלפים למתלים",
"sku": "68510371",
"price": 185,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "כלי מדידה ממרכז הגלגל עד שפת הקשת, לכיוון גובה מדויק ואחיד.",
"desc": [
"כלי מדידה ממרכז הגלגל עד שפת הקשת, לכיוון גובה מדויק ואחיד. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"פלס"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwspringperchforrearaxleheightadjustment",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwspringperchforrearaxleheightadjustment-1.jpg",
"assets/kw/kwspringperchforrearaxleheightadjustment-2.jpg",
"assets/kw/kwspringperchforrearaxleheightadjustment-3.jpg",
"assets/kw/kwspringperchforrearaxleheightadjustment-4.jpg"
],
"universal": true,
"name": "צלחת קפיץ לכיוון גובה סרן אחורי",
"model": "אביזרים וחלפים למתלים",
"sku": "65030611",
"price": 105,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "צלחת קפיץ עם צווארון גבוה 28 מ״מ והברגה TR53x2 לכיוון גובה הסרן האחורי.",
"desc": [
"צלחת קפיץ עם צווארון גבוה 28 מ״מ והברגה TR53x2 לכיוון גובה הסרן האחורי. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"צלחת קפיץ"
],
[
"גרסה",
"צווארון גבוה 28 מ״מ, הברגה TR53x2, לכיוון גובה אחורי"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwspringperchforsteelcoilover",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwspringperchforsteelcoilover-1.jpg",
"assets/kw/kwspringperchforsteelcoilover-2.jpg",
"assets/kw/kwspringperchforsteelcoilover-3.jpg"
],
"universal": true,
"name": "צלחת קפיץ למתלי פלדה",
"model": "אביזרים וחלפים למתלים",
"sku": "65030035",
"price": 95,
"fromPrice": true,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": [
{
"sku": "65030035",
"label": "טבעת נעילה, הברגה M52",
"price": 95
},
{
"sku": "65030042",
"label": "טבעת נעילה, הברגה M54",
"price": 95
},
{
"sku": "65030036",
"label": "צלחת מתכווננת DMR 80, צווארון 13.5 מ״מ, הברגה M52",
"price": 105
},
{
"sku": "65030043",
"label": "צלחת מתכווננת DMR 80, צווארון 13.5 מ״מ, הברגה M54",
"price": 105
},
{
"sku": "65030059",
"label": "צווארון גבוה 28 מ״מ, הברגה M54, לכיוון גובה אחורי",
"price": 115
},
{
"sku": "65030002",
"label": "צלחת מתכווננת DMR 100, הברגה M52",
"price": 130
}
],
"short": "צלחות קפיץ וטבעות נעילה למתלי הפלדה של KW, בהברגות M52 ו-M54.",
"desc": [
"צלחות קפיץ וטבעות נעילה למתלי הפלדה של KW, בהברגות M52 ו-M54. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"6 גרסאות לבחירה",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"צלחת קפיץ"
],
[
"תקינה",
"ללא צורך ברישום"
],
[
"באריזה",
"יחידה אחת"
],
[
"גרסאות",
"6"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwspringperchpurpletr52x2dmr82forinoxlinecoilove",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwspringperchpurpletr52x2dmr82forinoxlin-1.jpg",
"assets/kw/kwspringperchpurpletr52x2dmr82forinoxlin-2.jpg",
"assets/kw/kwspringperchpurpletr52x2dmr82forinoxlin-3.jpg"
],
"universal": true,
"name": "צלחת קפיץ סגולה TR52x2 DMR82 למתלי Inox-Line",
"model": "אביזרים וחלפים למתלים",
"sku": "65243226",
"price": 105,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "צלחת קפיץ בהברגה TR52x2 וקוטר 82 מ״מ, למפתח חצי עגול 75 מ״מ.",
"desc": [
"צלחת קפיץ בהברגה TR52x2 וקוטר 82 מ״מ, למפתח חצי עגול 75 מ״מ. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"צלחת קפיץ"
],
[
"גרסה",
"TR52x2, קוטר 82 מ״מ, למפתח חצי עגול 75 מ״מ"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwspringperchtr52x2dmr100forinoxlinecoilover",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwspringperchtr52x2dmr100forinoxlinecoil-1.jpg",
"assets/kw/kwspringperchtr52x2dmr100forinoxlinecoil-2.jpg",
"assets/kw/kwspringperchtr52x2dmr100forinoxlinecoil-3.jpg"
],
"universal": true,
"name": "צלחת קפיץ TR52x2 DMR100 למתלי Inox-Line",
"model": "אביזרים וחלפים למתלים",
"sku": "19100998",
"price": 160,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "צלחת קפיץ בהברגה TR52x2 וקוטר 100 מ״מ, למפתח חצי עגול 75 מ״מ.",
"desc": [
"צלחת קפיץ בהברגה TR52x2 וקוטר 100 מ״מ, למפתח חצי עגול 75 מ״מ. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"צלחת קפיץ"
],
[
"גרסה",
"TR52x2, קוטר 100 מ״מ, למפתח חצי עגול 75 מ״מ"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwspringspacermotorsport",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwspringspacermotorsport-1.jpg",
"assets/kw/kwspringspacermotorsport-2.jpg",
"assets/kw/kwspringspacermotorsport-3.jpg"
],
"universal": true,
"name": "מרווח קפיץ למוטורספורט 15 מ״מ",
"model": "אביזרים וחלפים למתלים",
"sku": "65030045",
"price": 105,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "מרווח קפיץ סגול בגובה 15 מ״מ לכיוון עדין של גובה ועומס.",
"desc": [
"מרווח קפיץ סגול בגובה 15 מ״מ לכיוון עדין של גובה ועומס. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"מרווח קפיץ"
],
[
"גרסה",
"15 מ״מ, סגול"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwspringspacermotorsporth30purplealsi1mgmn6082",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwspringspacermotorsporth30purplealsi1mg-1.jpg",
"assets/kw/kwspringspacermotorsporth30purplealsi1mg-2.jpg",
"assets/kw/kwspringspacermotorsporth30purplealsi1mg-3.jpg"
],
"universal": true,
"name": "מרווח קפיץ למוטורספורט 30 מ״מ",
"model": "אביזרים וחלפים למתלים",
"sku": "65030046",
"price": 110,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "מרווח קפיץ סגול בגובה 30 מ״מ, מאלומיניום 6082.",
"desc": [
"מרווח קפיץ סגול בגובה 30 מ״מ, מאלומיניום 6082. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"מרווח קפיץ"
],
[
"גרסה",
"30 מ״מ, סגול"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwtoolkitspannerwrench75mmhalfroundplusadjustmen",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwtoolkitspannerwrench75mmhalfroundplusa-1.jpg"
],
"universal": true,
"name": "ערכת כלים: מפתח חצי עגול 75 מ״מ ומפתח כיוון",
"model": "אביזרים וחלפים למתלים",
"sku": "68510238",
"price": 115,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "מפתח טבעת, פין כיוון, גלגלת כיוון ו-4 מדבקות KW, למתלי Inox-Line.",
"desc": [
"מפתח טבעת, פין כיוון, גלגלת כיוון ו-4 מדבקות KW, למתלי Inox-Line. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"ערכת כלים"
],
[
"גרסה",
"חצי עגול 75 מ״מ, Inox-Line"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwupperspringseat",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwupperspringseat-1.jpg",
"assets/kw/kwupperspringseat-2.jpg",
"assets/kw/kwupperspringseat-3.jpg"
],
"universal": true,
"name": "מושב קפיץ עליון",
"model": "אביזרים וחלפים למתלים",
"sku": "65243194",
"price": 90,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": [
{
"sku": "65243194",
"label": "משופע, קדח 12.1 מ״מ",
"price": 90
},
{
"sku": "65243220",
"label": "משופע, קדח 20 מ״מ",
"price": 90
},
{
"sku": "65243080",
"label": "משופע, קדח 22 מ״מ",
"price": 90
},
{
"sku": "65243033",
"label": "עם מגרעת מיסב, קדח 20 מ״מ",
"price": 90
},
{
"sku": "65243034",
"label": "עם מגרעת מיסב, קדח 22 מ״מ",
"price": 90
},
{
"sku": "65243188",
"label": "קוני, קדח 14 מ״מ",
"price": 90
},
{
"sku": "65243221",
"label": "שטוח, קדח 10.5 מ״מ",
"price": 90
},
{
"sku": "65030007",
"label": "שטוח, קדח 14 מ״מ",
"price": 90
}
],
"short": "מושב קפיץ עליון חלופי, ב-5 גרסאות לפי צורה וקוטר קדח.",
"desc": [
"מושב קפיץ עליון חלופי, ב-5 גרסאות לפי צורה וקוטר קדח. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"8 גרסאות לבחירה",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"צלחת קפיץ"
],
[
"באריזה",
"יחידה אחת"
],
[
"גרסאות",
"8"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwv3racingtoolkit",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwv3racingtoolkit-1.jpg"
],
"universal": true,
"name": "ערכת כלים V3 Racing",
"model": "אביזרים וחלפים למתלים",
"sku": "68511254",
"price": 390,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "ערכת הכלים הייעודית לכיוון מתלי KW V3 Racing.",
"desc": [
"ערכת הכלים הייעודית לכיוון מתלי KW V3 Racing. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"ערכת כלים"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwv4racingtoolkit",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwv4racingtoolkit-1.jpg"
],
"universal": true,
"name": "ערכת כלים V4 Racing",
"model": "אביזרים וחלפים למתלים",
"sku": "68511271",
"price": 385,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "ערכת הכלים הייעודית לכיוון מתלי KW V4 Racing.",
"desc": [
"ערכת הכלים הייעודית לכיוון מתלי KW V4 Racing. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"ערכת כלים"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwv5v6v7racingtoolkit",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwv5v6v7racingtoolkit-1.jpg"
],
"universal": true,
"name": "ערכת כלים V5, V6, V7 Racing",
"model": "אביזרים וחלפים למתלים",
"sku": "68511348",
"price": 700,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "ערכת הכלים הייעודית לכיוון מתלי KW V5, V6 ו-V7 Racing.",
"desc": [
"ערכת הכלים הייעודית לכיוון מתלי KW V5, V6 ו-V7 Racing. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"ערכת כלים"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwventilationdisc",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwventilationdisc-1.jpg",
"assets/kw/kwventilationdisc-2.jpg",
"assets/kw/kwventilationdisc-3.jpg"
],
"universal": true,
"name": "דיסקית אוורור לבולם",
"model": "אביזרים וחלפים למתלים",
"sku": "65210003",
"price": 10,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": [
{
"sku": "65210003",
"label": "למוט בוכנה עד 13 מ״מ",
"price": 10
},
{
"sku": "65210245",
"label": "למוט בוכנה עד 15 מ״מ",
"price": 10
},
{
"sku": "65210031",
"label": "למוט בוכנה עד 18 מ״מ",
"price": 10
},
{
"sku": "65210004",
"label": "למוט בוכנה עד 22 מ״מ",
"price": 10
},
{
"sku": "65210295",
"label": "למוט בוכנה עד 25 מ״מ",
"price": 10
}
],
"short": "דיסקית אוורור חלופית, לפי קוטר מוט הבוכנה (13 עד 25 מ״מ).",
"desc": [
"דיסקית אוורור חלופית, לפי קוטר מוט הבוכנה (13 עד 25 מ״מ). החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"5 גרסאות לבחירה",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"דיסקית אוורור"
],
[
"באריזה",
"יחידה אחת"
],
[
"גרסאות",
"5"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-kwzwischenringrennsportlila",
"cat": "suspension",
"brand": "KW",
"img": [
"assets/kw/kwzwischenringrennsportlila-1.jpg"
],
"universal": true,
"name": "טבעת ביניים סגולה למוטורספורט",
"model": "אביזרים וחלפים למתלים",
"sku": "65030244",
"price": 110,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "טבעת ביניים סגולה לסדרות המירוץ של KW.",
"desc": [
"טבעת ביניים סגולה לסדרות המירוץ של KW. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של KW",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"טבעת ביניים"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-reigerspannerwrench",
"cat": "suspension",
"brand": "Reiger",
"img": [
"assets/kw/reigerspannerwrench-1.jpg"
],
"universal": true,
"name": "מפתח טבעת Reiger 100 מ״מ",
"model": "אביזרים וחלפים למתלים",
"sku": "68510039",
"price": 55,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "מפתח C לכיוון גובה במתלי Reiger.",
"desc": [
"מפתח C לכיוון גובה במתלי Reiger. החלק מגיע ישירות מ-KW automotive, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של Reiger",
"מתאים למתלי Reiger לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"מפתח טבעת"
],
[
"גרסה",
"100 מ״מ"
],
[
"תקינה",
"ללא צורך ברישום"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-stadjustmentwheelforrebound",
"cat": "suspension",
"brand": "ST",
"img": [
"assets/kw/stadjustmentwheelforrebound-1.jpg"
],
"universal": true,
"name": "גלגלת כיוון ריבאונד ST",
"model": "אביזרים וחלפים למתלים",
"sku": "68525101",
"price": 30,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "גלגלת לכיוון שיכוך הריבאונד במתלי ST, חלק חלופי מקורי.",
"desc": [
"גלגלת לכיוון שיכוך הריבאונד במתלי ST, חלק חלופי מקורי. החלק מגיע ישירות מ-ST suspensions, חברת הבת של KW, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של ST",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"גלגלת כיוון"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-stimpactsocketwrenchwrenchsize22fortopmounts",
"cat": "suspension",
"brand": "ST",
"img": [
"assets/kw/stimpactsocketwrenchwrenchsize22fortopmo-1.jpg",
"assets/kw/stimpactsocketwrenchwrenchsize22fortopmo-2.jpg",
"assets/kw/stimpactsocketwrenchwrenchsize22fortopmo-3.jpg",
"assets/kw/stimpactsocketwrenchwrenchsize22fortopmo-4.jpg"
],
"universal": true,
"name": "בוקסה למפתח אימפקט 22 לתושבות עליונות ST",
"model": "אביזרים וחלפים למתלים",
"sku": "68510179",
"price": 150,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "בוקסה ייעודית להרכבה ופירוק של תושבות יוניבול עליונות.",
"desc": [
"בוקסה ייעודית להרכבה ופירוק של תושבות יוניבול עליונות. החלק מגיע ישירות מ-ST suspensions, חברת הבת של KW, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של ST",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"בוקסה לאימפקט"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-stspannerwrench75mmsemicircular",
"cat": "suspension",
"brand": "ST",
"img": [
"assets/kw/stspannerwrench75mmsemicircular-1.jpg"
],
"universal": true,
"name": "מפתח טבעת ST חצי עגול 75 מ״מ",
"model": "אביזרים וחלפים למתלים",
"sku": "68510033",
"price": 55,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "מפתח C חצי עגול לכיוון גובה במתלי ST.",
"desc": [
"מפתח C חצי עגול לכיוון גובה במתלי ST. החלק מגיע ישירות מ-ST suspensions, חברת הבת של KW, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של ST",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"מפתח טבעת"
],
[
"גרסה",
"חצי עגול 75 מ״מ"
],
[
"תקינה",
"ללא צורך ברישום"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-stspannerwrench80mmangulargrooves",
"cat": "suspension",
"brand": "ST",
"img": [
"assets/kw/stspannerwrench80mmangulargrooves-1.jpg"
],
"universal": true,
"name": "מפתח טבעת ST 80 מ״מ, חריצים זוויתיים",
"model": "אביזרים וחלפים למתלים",
"sku": "68510004",
"price": 55,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "מפתח C לכיוון גובה במתלי ST עם צלחת בחריצים זוויתיים.",
"desc": [
"מפתח C לכיוון גובה במתלי ST עם צלחת בחריצים זוויתיים. החלק מגיע ישירות מ-ST suspensions, חברת הבת של KW, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של ST",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"מפתח טבעת"
],
[
"גרסה",
"80 מ״מ, חריצים זוויתיים"
],
[
"תקינה",
"ללא צורך ברישום"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
},
{
"id": "kw-stspringperchtr52x3forcoilovers",
"cat": "suspension",
"brand": "ST",
"img": [
"assets/kw/stspringperchtr52x3forcoilovers-1.jpg"
],
"universal": true,
"name": "צלחת קפיץ ST TR52x3",
"model": "אביזרים וחלפים למתלים",
"sku": "65245082",
"price": 105,
"fromPrice": false,
"installPrice": null,
"install": "התקנה עצמית או במוסך",
"warranty": "אחריות יצרן",
"stock": false,
"fit": [],
"variants": null,
"short": "צלחת קפיץ חלופית בהברגה TR52x3 למתלי ST.",
"desc": [
"צלחת קפיץ חלופית בהברגה TR52x3 למתלי ST. החלק מגיע ישירות מ-ST suspensions, חברת הבת של KW, באותה איכות של חלקי המקור שבמתלים שלכם.",
"לא בטוחים איזו גרסה מתאימה? שלחו לנו את מספר הסדרה של המתלים או צילום של החלק הישן, ונאתר את המק״ט הנכון לפני ההזמנה."
],
"features": [
"חלק מקורי של ST",
"מתאים למתלי KW ו-ST לפי הגרסה",
"נשלח בהזמנה ישירה מ-KW גרמניה"
],
"specs": [
[
"סוג",
"צלחת קפיץ"
],
[
"באריזה",
"יחידה אחת"
],
[
"מקור",
"KW automotive, גרמניה"
]
]
}
]);
// </kw-suspension-accessories>
