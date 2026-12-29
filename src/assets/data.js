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
// <kw-suspension-families> generated by scripts/kw/suspension_build.py from the KW store (Suspension technology, no accessories). Do not edit by hand.
// Prices: KW UK price excl. VAT x 4.4 GBP->ILS x 1.18 Israeli VAT, rounded up to 5 shekels. Part numbers per car: assets/kw/fit/<make>.json
P.push(...[
{"id":"kw-v1-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v1-coilover-suspension-1.jpg","assets/kw/v1-coilover-suspension-2.jpg","assets/kw/v1-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V1","model":"התאמה מדויקת לפי רכב","sku":"","price":3055,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"גובה מתכוונן ושיכוך שכויל במפעל. הכניסה לעולם ה-KW.","desc":["ה-V1 הוא סט הכניסה של KW: הגובה מתכוונן ברציפות, והשיכוך מכויל מראש במפעל לדגם שלכם. גופי הבולמים מנירוסטה, כך שגם אחרי שנים של חורף הברגת הגובה ממשיכה להסתובב.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: בולמים מתכווננים מלפנים, קפיצים מתכווננים ובולמים מאחור","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","0–95 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–95 מ״מ"],["כיוון שיכוך","ללא כיוון"],["חומר","נירוסטה / פלדה מגולוונת"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE) / ללא אישור TÜV, נדרש אישור פרטני / תעודה (§19.2)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":940,"cars":10815,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","PORSCHE","SEAT","CUPRA","SKODA","MINI","FORD","TOYOTA","HYUNDAI","KIA","HONDA","MAZDA","RENAULT","OPEL","VOLVO","TESLA","VAUXHALL","PEUGEOT","ALFA ROMEO","FIAT","SUBARU"],"att":{"line":["Street Performance"],"damp":["ללא כיוון"],"mat":["נירוסטה","פלדה מגולוונת"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)","ללא אישור TÜV, נדרש אישור פרטני","תעודה (§19.2)","ללא אישור TÜV"]}}},
{"id":"kw-v3-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v3-coilover-suspension-1.jpg","assets/kw/v3-coilover-suspension-2.jpg","assets/kw/v3-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V3","model":"התאמה מדויקת לפי רכב","sku":"","price":5615,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"ריבאונד וקומפרשן בכיוון נפרד. הסט שכל השאר נמדדים מולו.","desc":["ה-V3 הוא הסט המוכר ביותר של KW לנהגים שעוברים בין כביש למסלול. הריבאונד והקומפרשן מתכווננים בנפרד, ומתחילים מכיול בסיס שנבדק על מתקן 7 הבוכנות של KW ועל הנורדשלייפה.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: בולמים מתכווננים מלפנים, קפיצים מתכווננים ובולמים מאחור","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","0–2040 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–1110 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","נירוסטה / פלדה מגולוונת / אלומיניום"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE) / ללא אישור TÜV / ללא אישור TÜV, נדרש אישור פרטני"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":1179,"cars":10567,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","PORSCHE","SEAT","CUPRA","SKODA","MINI","FORD","TOYOTA","HYUNDAI","KIA","HONDA","MAZDA","RENAULT","OPEL","VOLVO","TESLA","FERRARI","LAMBORGHINI","VAUXHALL","SUBARU","ALFA ROMEO"],"att":{"line":["Street Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["נירוסטה","פלדה מגולוונת","אלומיניום"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)","ללא אישור TÜV","ללא אישור TÜV, נדרש אישור פרטני","תעודה (§19.2)"]}}},
{"id":"kw-st-x-coilover-suspension","cat":"suspension","brand":"ST","art":"coilover-st","img":["assets/kw/st-x-coilover-suspension-1.jpg","assets/kw/st-x-coilover-suspension-2.jpg","assets/kw/st-x-coilover-suspension-3.jpg"],"name":"מתלי כיוונון ST X","model":"התאמה מדויקת לפי רכב","sku":"","price":2885,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"גובה מתכוונן ושיכוך קבוע. הנמכה נכונה בלי לקרוע את הכיס.","desc":["ה-ST X הוא קויל-אובר עם שיכוך קבוע שכויל לרכב. בוחרים את הגובה, מהנמכה עדינה ועד נמוך מאוד, והשאר כבר מכויל.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: בולמים מתכווננים מלפנים, קפיצים מתכווננים ובולמים מאחור","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","0–95 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–95 מ״מ"],["כיוון שיכוך","ללא כיוון"],["חומר","פלדה מגולוונת"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE) / תעודה (§19.2) / ללא אישור TÜV"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":424,"cars":8102,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","PORSCHE","SEAT","CUPRA","SKODA","MINI","FORD","TOYOTA","HYUNDAI","KIA","HONDA","MAZDA","RENAULT","OPEL","VOLVO","TESLA","VAUXHALL","PEUGEOT","FIAT","ALFA ROMEO","SUBARU"],"att":{"line":["Street Performance"],"damp":["ללא כיוון"],"mat":["פלדה מגולוונת"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)","תעודה (§19.2)","ללא אישור TÜV","ללא אישור TÜV, לא לכביש ציבורי בגרמניה"]}}},
{"id":"kw-v2-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v2-coilover-suspension-1.jpg","assets/kw/v2-coilover-suspension-2.jpg","assets/kw/v2-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V2","model":"התאמה מדויקת לפי רכב","sku":"","price":5090,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"גובה מתכוונן ו-16 קליקים של ריבאונד.","desc":["ה-V2 מוסיף לגובה המתכוונן גם כיוון ריבאונד ב-16 קליקים. כך בוחרים לבד אם הרכב יהיה רגוע יותר ליומיום או הדוק יותר בסיבובים.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: בולמים מתכווננים מלפנים, קפיצים מתכווננים ובולמים מאחור","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","0–95 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–95 מ״מ"],["כיוון שיכוך","ריבאונד"],["חומר","נירוסטה / אלומיניום"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE) / ללא אישור TÜV, נדרש אישור פרטני / תעודה (§19.2)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":497,"cars":6698,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","SEAT","CUPRA","SKODA","MINI","FORD","TOYOTA","HONDA","MAZDA","RENAULT","OPEL","VOLVO","VAUXHALL","ALFA ROMEO","FIAT","SAAB","MITSUBISHI","CHRYSLER","DODGE","CITROËN","PEUGEOT"],"att":{"line":["Street Performance"],"damp":["ריבאונד"],"mat":["נירוסטה","אלומיניום"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)","ללא אישור TÜV, נדרש אישור פרטני","תעודה (§19.2)","ללא אישור TÜV"]}}},
{"id":"kw-st-xa-coilover-suspension","cat":"suspension","brand":"ST","art":"coilover-st","img":["assets/kw/st-xa-coilover-suspension-1.jpg","assets/kw/st-xa-coilover-suspension-2.jpg","assets/kw/st-xa-coilover-suspension-3.jpg"],"name":"מתלי כיוונון ST XA","model":"התאמה מדויקת לפי רכב","sku":"","price":3915,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"גובה מתכוונן וכיוון ריבאונד, במחיר נגיש.","desc":["ה-XA של ST משתמש בטכנולוגיית השיכוך של KW. כיוון הריבאונד נעשה בקצה העליון של מוט הבולם, כך שאפשר לעבור במהירות בין נוחות לנהיגה ספורטיבית.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: בולמים מתכווננים מלפנים, קפיצים מתכווננים ובולמים מאחור","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","0–95 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–95 מ״מ"],["כיוון שיכוך","ריבאונד / ללא כיוון"],["חומר","פלדה מגולוונת"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE) / ללא אישור TÜV"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":336,"cars":6368,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","PORSCHE","SEAT","CUPRA","SKODA","MINI","FORD","TOYOTA","HYUNDAI","KIA","HONDA","MAZDA","RENAULT","OPEL","VOLVO","TESLA","ALFA ROMEO","SUBARU","FIAT","VAUXHALL","FORD USA"],"att":{"line":["Street Performance"],"damp":["ריבאונד","ללא כיוון"],"mat":["פלדה מגולוונת"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)","ללא אישור TÜV"]}}},
{"id":"kw-ap-ap-coilover-suspension","cat":"suspension","brand":"AP","art":"coilover","img":["assets/kw/ap-ap-coilover-suspension-1.jpg","assets/kw/ap-ap-coilover-suspension-2.jpg","assets/kw/ap-ap-coilover-suspension-3.jpg"],"name":"מתלי כיוונון AP","model":"התאמה מדויקת לפי רכב","sku":"","price":2310,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"סט קויל-אובר ישר לעניין: מראה נמוך ושיכוך מאוזן.","desc":["הסט של AP נותן הנמכה מתכווננת ושיכוך קבוע שמאוזן בין ספורט לנוחות, במחיר הנמוך ביותר בין מותגי הקבוצה.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","0–3560 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–85 מ״מ"],["כיוון שיכוך","ללא כיוון"],["חומר","פלדה מגולוונת"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":246,"cars":6143,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","SEAT","SKODA","MINI","FORD","TOYOTA","HYUNDAI","KIA","HONDA","MAZDA","RENAULT","OPEL","VAUXHALL","PEUGEOT","ALFA ROMEO","FIAT","SUBARU","NISSAN","ABARTH","SUZUKI","CHEVROLET"],"att":{"line":["Street Performance"],"damp":["ללא כיוון"],"mat":["פלדה מגולוונת"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)"]}}},
{"id":"kw-v2-comfort-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v2-comfort-coilover-suspension-1.jpg","assets/kw/v2-comfort-coilover-suspension-2.jpg","assets/kw/v2-comfort-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V2 Comfort","model":"התאמה מדויקת לפי רכב","sku":"","price":5930,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"הנמכה עדינה וכיול שמתחיל מנוחות, עם כיוון ריבאונד.","desc":["ה-V2 Comfort מיועד למי שהמתלה המקורי קשה לו מדי. ההנמכה מתונה, הכיול רך יותר, ואפשר לכוונן את הריבאונד לפי הכביש והעומס.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: בולמים מתכווננים מלפנים, קפיצים מתכווננים ובולמים מאחור","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["הנמכה קדמית (כל הדגמים)","0–70 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–75 מ״מ"],["כיוון שיכוך","ריבאונד"],["חומר","נירוסטה"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":226,"cars":3307,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","PORSCHE","SEAT","SKODA","MINI"],"att":{"line":["Street Comfort"],"damp":["ריבאונד"],"mat":["נירוסטה"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)"]}}},
{"id":"kw-v3-clubsport-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v3-clubsport-coilover-suspension-1.jpg","assets/kw/v3-clubsport-coilover-suspension-2.jpg","assets/kw/v3-clubsport-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V3 Clubsport","model":"התאמה מדויקת לפי רכב","sku":"","price":10355,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"הסט לימי מסלול שנשאר חוקי לכביש: ריבאונד וקומפרשן בנפרד.","desc":["ה-V3 Clubsport מביא טכנולוגיית מירוצים של KW לרכב שמגיע למסלול על הגלגלים. הריבאונד והקומפרשן מתכווננים בנפרד, והכיול פותח על הנורדשלייפה.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: בולמים מתכווננים מלפנים, קפיצים מתכווננים ובולמים מאחור, כולל תושבות עליונות","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Track Performance"],["הנמכה קדמית (כל הדגמים)","0–85 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–85 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","נירוסטה / אלומיניום / פלדה מגולוונת"],["תקינה","אישור TÜV (§19.3) / ללא אישור TÜV, נדרש אישור פרטני / אישור סוג לחלק (ABE) / ללא אישור TÜV"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low","race"],"n":135,"cars":1969,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","PORSCHE","SEAT","SKODA","MINI","FORD","TOYOTA","HYUNDAI","HONDA","MAZDA","RENAULT","OPEL","FORD USA","NISSAN","CHEVROLET","SUBARU","VAUXHALL","MITSUBISHI","DODGE","CHRYSLER","SUZUKI"],"att":{"line":["Track Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["נירוסטה","אלומיניום","פלדה מגולוונת"],"appr":["אישור TÜV (§19.3)","ללא אישור TÜV, נדרש אישור פרטני","אישור סוג לחלק (ABE)","ללא אישור TÜV","תעודה (§19.2)"]}}},
{"id":"kw-st-xta-coilover-suspension","cat":"suspension","brand":"ST","art":"coilover-st","img":["assets/kw/st-xta-coilover-suspension-1.jpg","assets/kw/st-xta-coilover-suspension-2.jpg","assets/kw/st-xta-coilover-suspension-3.jpg"],"name":"מתלי כיוונון ST XTA","model":"התאמה מדויקת לפי רכב","sku":"","price":5560,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"גובה וריבאונד מתכווננים, תושבות עליונות כלולות.","desc":["ה-XTA הוא ה-XA עם תושבות עליונות כלולות. הוא מתאים למי שרוצה לכוון קמבר ולהגיע מוכן ליום מסלול ראשון.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: בולמים מתכווננים מלפנים, קפיצים מתכווננים ובולמים מאחור, כולל תושבות עליונות","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","5–85 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–85 מ״מ"],["כיוון שיכוך","ריבאונד"],["חומר","פלדה מגולוונת"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE) / ללא אישור TÜV"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":85,"cars":1922,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","SEAT","SKODA","MINI","FORD","TOYOTA","HYUNDAI","HONDA","MAZDA","OPEL","SUBARU","FORD USA","VAUXHALL","LEXUS","NISSAN","MITSUBISHI","INFINITI","FIAT","ABARTH","SCION"],"att":{"line":["Street Performance"],"damp":["ריבאונד"],"mat":["פלדה מגולוונת"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)","ללא אישור TÜV"]}}},
{"id":"kw-ddc-plug-play-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/ddc-plug-play-coilover-suspension-1.jpg","assets/kw/ddc-plug-play-coilover-suspension-2.jpg","assets/kw/ddc-plug-play-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW DDC Plug & Play","model":"התאמה מדויקת לפי רכב","sku":"","price":9660,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"מתלה אדפטיבי שמתחבר לכפתורי הרכב המקוריים.","desc":["ה-DDC Plug & Play מחליף מתלה אדפטיבי מקורי ומתחבר לשקעים של היצרן. מצבי הנהיגה נשארים בכפתורים המקוריים, ואתם מקבלים גובה מתכוונן וגוף נירוסטה, בלי לגעת בחיווט.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: בולמים מתכווננים מלפנים, קפיצים מתכווננים ובולמים מאחור","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","0–65 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–70 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","נירוסטה"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":108,"cars":1545,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","PORSCHE","SEAT","CUPRA","SKODA","FORD","TOYOTA","TESLA","ALFA ROMEO"],"att":{"line":["Street Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["נירוסטה"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)"]}}},
{"id":"kw-ddc-ecu-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/ddc-ecu-coilover-suspension-1.jpg","assets/kw/ddc-ecu-coilover-suspension-2.jpg","assets/kw/ddc-ecu-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW DDC ECU","model":"התאמה מדויקת לפי רכב","sku":"","price":13970,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"מתלה אדפטיבי עם יחידת בקרה ואפליקציה, גם לרכב בלי בולמים אלקטרוניים.","desc":["ה-DDC ECU מוסיף שיכוך אדפטיבי גם לרכב שיצא מהמפעל בלעדיו. יחידת בקרה של KW מחליפה בין מצבי שיכוך בלחיצת כפתור, ואפשר לשלוט בה גם מהאפליקציה.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: בולמים מתכווננים מלפנים, קפיצים מתכווננים ובולמים מאחור, כולל יחידת בקרה","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","0–80 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–85 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","נירוסטה"],["תקינה","אישור TÜV (§19.3)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":109,"cars":1477,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","PORSCHE","SEAT","SKODA","TESLA","LAND ROVER","ASTON MARTIN"],"att":{"line":["Street Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["נירוסטה"],"appr":["אישור TÜV (§19.3)"]}}},
{"id":"kw-st-xta-plus-3-coilover-suspension","cat":"suspension","brand":"ST","art":"coilover-st","img":["assets/kw/st-xta-plus-3-coilover-suspension-1.jpg","assets/kw/st-xta-plus-3-coilover-suspension-2.jpg","assets/kw/st-xta-plus-3-coilover-suspension-3.jpg"],"name":"מתלי כיוונון ST XTA plus 3","model":"התאמה מדויקת לפי רכב","sku":"","price":9685,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"תושבות קמבר מתכווננות עם ריבאונד וקומפרשן.","desc":["ה-XTA plus 3 הוא הדגם הבכיר של ST: ריבאונד וקומפרשן מתכווננים, תושבות עליונות כלולות, וגובה מתכוונן לפי הרכב.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: בולמים מתכווננים מלפנים, קפיצים מתכווננים ובולמים מאחור, כולל תושבות עליונות","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","5–80 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–75 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","פלדה מגולוונת"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE) / ללא אישור TÜV"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":53,"cars":1227,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","SEAT","CUPRA","SKODA","MINI","FORD","TOYOTA","HYUNDAI","HONDA","MAZDA","FORD USA","NISSAN","SUBARU","INFINITI","SCION"],"att":{"line":["Street Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["פלדה מגולוונת"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)","ללא אישור TÜV"]}}},
{"id":"kw-v4-clubsport-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v4-clubsport-coilover-suspension-1.jpg","assets/kw/v4-clubsport-coilover-suspension-2.jpg","assets/kw/v4-clubsport-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V4 Clubsport","model":"התאמה מדויקת לפי רכב","sku":"","price":18990,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"שליטה מלאה למסלול, ועדיין חוקי לכביש.","desc":["ה-V4 Clubsport נולד בנורדשלייפה ונבנה לרכב מסלול שנוסע גם בכביש. הקומפרשן מתכוונן בנפרד למהירות נמוכה וגבוהה, לצד הריבאונד.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: בולמים מתכווננים מלפנים, קפיצים מתכווננים ובולמים מאחור, כולל תושבות עליונות","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Track Performance"],["הנמכה קדמית (כל הדגמים)","0–65 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–65 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","נירוסטה / קדמי פלדה מגולוונת, אחורי אלומיניום"],["תקינה","אישור TÜV (§19.3) / ללא אישור TÜV, נדרש אישור פרטני / ללא אישור TÜV"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low","race"],"n":50,"cars":841,"makes":["VW","AUDI","BMW","PORSCHE","SEAT","TOYOTA","MITSUBISHI","FORD USA","SUBARU","NISSAN","SCION"],"att":{"line":["Track Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["נירוסטה","קדמי פלדה מגולוונת, אחורי אלומיניום"],"appr":["אישור TÜV (§19.3)","ללא אישור TÜV, נדרש אישור פרטני","ללא אישור TÜV"]}}},
{"id":"kw-v3-leveling-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v3-leveling-suspension-1.jpg","assets/kw/v3-leveling-suspension-2.jpg","assets/kw/v3-leveling-suspension-3.jpg"],"name":"מתלי כיוונון KW V3 Leveling","model":"התאמה מדויקת לפי רכב","sku":"","price":8865,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"מחליף את מתלה המקור בלי להנמיך, עם שיכוך V3 וכיוון גובה.","desc":["ה-V3 Leveling הוא סט מלא להחלפת מתלה עייף: הרכב נשאר בגובה קרוב למקור, אפשר ליישר אותו בין מלפנים לאחור, והבולמים הם של סדרת V3 עם ריבאונד וקומפרשן נפרדים.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: בולמים מתכווננים מלפנים, קפיצים מתכווננים ובולמים מאחור","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","נירוסטה"],["תקינה","אישור TÜV (§19.3) / ללא אישור TÜV / אישור סוג לחלק (ABE) / ללא אישור TÜV, נדרש אישור פרטני"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low","oe"],"n":140,"cars":791,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","CUPRA","MINI","TOYOTA","TESLA","NIO","BMW (BRILLIANCE)"],"att":{"line":["Street Comfort"],"damp":["ריבאונד וקומפרשן"],"mat":["נירוסטה"],"appr":["אישור TÜV (§19.3)","ללא אישור TÜV","אישור סוג לחלק (ABE)","ללא אישור TÜV, נדרש אישור פרטני"]}}},
{"id":"kw-v3-racing-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v3-racing-coilover-suspension-1.jpg","assets/kw/v3-racing-coilover-suspension-2.jpg","assets/kw/v3-racing-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V3 Racing","model":"התאמה מדויקת לפי רכב","sku":"","price":11770,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"כניסה לקו המירוצים של KW, לימי מסלול ולמירוצים בלבד.","desc":["ה-V3 Racing מפותח לשימוש במסלול בלבד. הריבאונד והקומפרשן במהירות נמוכה מתכווננים בנפרד, והסט מגיע ללא אישור לכביש.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Track Performance"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","קדמי פלדה מגולוונת, אחורי אלומיניום / אלומיניום / קדמי נירוסטה, אחורי אלומיניום"],["תקינה","ללא אישור TÜV, לא לכביש ציבורי בגרמניה / ללא אישור TÜV, נדרש אישור פרטני"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["race"],"n":60,"cars":412,"makes":["VW","BMW","MERCEDES-BENZ","PORSCHE","TOYOTA","RENAULT","OPEL","DE TOMASO","NISSAN","MORGAN"],"att":{"line":["Track Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["קדמי פלדה מגולוונת, אחורי אלומיניום","אלומיניום","קדמי נירוסטה, אחורי אלומיניום"],"appr":["ללא אישור TÜV, לא לכביש ציבורי בגרמניה","ללא אישור TÜV, נדרש אישור פרטני"]}}},
{"id":"kw-hls-2-coilover-kit-v3-w-hls-2-hydraulik-liftsystem","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/hls-2-coilover-kit-v3-w-hls-2-hydraulik-liftsystem-1.jpg","assets/kw/hls-2-coilover-kit-v3-w-hls-2-hydraulik-liftsystem-2.jpg","assets/kw/hls-2-coilover-kit-v3-w-hls-2-hydraulik-liftsystem-3.jpg"],"name":"מתלי כיוונון KW V3 עם HLS 2","model":"התאמה מדויקת לפי רכב","sku":"","price":21910,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"סט קויל-אובר עם מערכת הרמה הידראולית מובנית.","desc":["הסט משלב מתלי כיוונון של KW עם מערכת HLS: נוסעים נמוך, ובלחיצת כפתור הרכב עולה תוך שניות כדי לעבור רמפה או פס האטה.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי, כולל HLS 2","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","0–55 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–55 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","נירוסטה / אלומיניום"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":27,"cars":267,"makes":["AUDI","MERCEDES-BENZ","PORSCHE","FERRARI","LAMBORGHINI","NISSAN"],"att":{"line":["Street Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["נירוסטה","אלומיניום"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)"]}}},
{"id":"kw-hls-4-coilover-kit-v3-w-hls-4-hydraulik-liftsystem","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/hls-4-coilover-kit-v3-w-hls-4-hydraulik-liftsystem-1.jpg","assets/kw/hls-4-coilover-kit-v3-w-hls-4-hydraulik-liftsystem-2.jpg","assets/kw/hls-4-coilover-kit-v3-w-hls-4-hydraulik-liftsystem-3.jpg"],"name":"מתלי כיוונון KW V3 עם HLS 4","model":"התאמה מדויקת לפי רכב","sku":"","price":24375,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"סט קויל-אובר עם מערכת הרמה הידראולית מובנית.","desc":["הסט משלב מתלי כיוונון של KW עם מערכת HLS: נוסעים נמוך, ובלחיצת כפתור הרכב עולה תוך שניות כדי לעבור רמפה או פס האטה.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי, כולל HLS 4","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","0–65 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–65 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","נירוסטה"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE) / ללא אישור TÜV, לא לכביש ציבורי בגרמניה"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":17,"cars":248,"makes":["VW","AUDI","MERCEDES-BENZ","PORSCHE","SEAT","LAMBORGHINI","CHEVROLET","NISSAN","MASERATI","FORD USA"],"att":{"line":["Street Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["נירוסטה"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)","ללא אישור TÜV, לא לכביש ציבורי בגרמניה"]}}},
{"id":"kw-v4-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v4-coilover-suspension-1.jpg","assets/kw/v4-coilover-suspension-2.jpg","assets/kw/v4-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V4","model":"התאמה מדויקת לפי רכב","sku":"","price":20230,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"שלושה כיוונים לרכבי על: קומפרשן איטי ומהיר, וריבאונד.","desc":["ה-V4 מיועד לרכבי על. שלושה כיוונים נפרדים (קומפרשן במהירות נמוכה, קומפרשן במהירות גבוהה וריבאונד) נותנים שליטה מדויקת, על בסיס טכנולוגיית מירוצי הסיבולת של KW.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קויל-אובר קדמי ואחורי, כולל ערכת נטרול לבולמים אלקטרוניים","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","0–55 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–50 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","אלומיניום / נירוסטה / קדמי פלדה מגולוונת, אחורי אלומיניום"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE) / תעודה (§19.2)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":50,"cars":165,"makes":["AUDI","BMW","MERCEDES-BENZ","PORSCHE","LAMBORGHINI","LOTUS","GENESIS","DODGE","FORD USA"],"att":{"line":["Street Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["אלומיניום","נירוסטה","קדמי פלדה מגולוונת, אחורי אלומיניום"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)","תעודה (§19.2)"]}}},
{"id":"kw-ddc-ecu-hls-4-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/ddc-ecu-hls-4-coilover-suspension-1.jpg","assets/kw/ddc-ecu-hls-4-coilover-suspension-2.jpg","assets/kw/ddc-ecu-hls-4-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW DDC ECU + HLS 4","model":"התאמה מדויקת לפי רכב","sku":"","price":32350,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"מרימה את הרכב בלחיצת כפתור, לפני כל רמפה.","desc":["מערכת ההרמה ההידראולית מרימה את הרכב תוך שניות, בסרן הקדמי או בשני הסרנים לפי הגרסה, בעד 45 מ״מ. כך הספוילר ותחתית הרכב נשארים שלמים.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קויל-אובר קדמי ואחורי, כולל יחידת בקרה, כולל HLS 4","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","5–55 מ״מ"],["הנמכה אחורית (כל הדגמים)","5–50 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","נירוסטה"],["תקינה","אישור TÜV (§19.3)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":4,"cars":107,"makes":["AUDI","MERCEDES-BENZ","TESLA"],"att":{"line":["Street Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["נירוסטה"],"appr":["אישור TÜV (§19.3)"]}}},
{"id":"kw-v4-racing-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v4-racing-coilover-suspension-1.jpg","assets/kw/v4-racing-coilover-suspension-2.jpg","assets/kw/v4-racing-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V4 Racing","model":"התאמה מדויקת לפי רכב","sku":"","price":28135,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"סט מירוצים של KW, למסלול בלבד.","desc":["סט מירוצים ממחלקת המוטורספורט של KW, לשימוש במסלול בלבד. אנחנו מלווים את הבחירה בקצב הקפיצים ובכיול ההתחלתי לפי הרכב והצמיגים.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Track Performance"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","קדמי פלדה מגולוונת, אחורי אלומיניום / FA: aluminium / RA: galvanised steel / אלומיניום"],["תקינה","ללא אישור TÜV, לא לכביש ציבורי בגרמניה / ללא אישור TÜV, נדרש אישור פרטני"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["race"],"n":34,"cars":104,"makes":["BMW","MERCEDES-BENZ","PORSCHE","TOYOTA","HYUNDAI","MITSUBISHI","SUBARU"],"att":{"line":["Track Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["קדמי פלדה מגולוונת, אחורי אלומיניום","FA: aluminium / RA: galvanised steel","אלומיניום"],"appr":["ללא אישור TÜV, לא לכביש ציבורי בגרמניה","ללא אישור TÜV, נדרש אישור פרטני"]}}},
{"id":"kw-v3-safari-style-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v3-safari-style-coilover-suspension-1.jpg","assets/kw/v3-safari-style-coilover-suspension-2.jpg","assets/kw/v3-safari-style-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V3 Safari Style","model":"התאמה מדויקת לפי רכב","sku":"","price":16270,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"הגבהה מתונה במקום הנמכה, למי שיורד מהאספלט.","desc":["סט Safari Style הולך הפוך מהרגיל: הוא מגביה את הרכב בעד 30 מ״מ ונותן לו מרווח גחון ומראה שטח, בלי לוותר על כיוון ריבאונד וקומפרשן.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קויל-אובר קדמי ואחורי","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["הגבהה","20-30/20-30 מ״מ / 0-30/5-30 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","נירוסטה"],["תקינה","אישור סוג לחלק (ABE) / אישור TÜV (§19.3)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["lift"],"n":9,"cars":66,"makes":["VW","PORSCHE"],"att":{"damp":["ריבאונד וקומפרשן"],"mat":["נירוסטה"],"appr":["אישור סוג לחלק (ABE)","אישור TÜV (§19.3)"],"up":["20-30/20-30 מ״מ","0-30/5-30 מ״מ"]}}},
{"id":"kw-v5-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v5-coilover-suspension-1.jpg","assets/kw/v5-coilover-suspension-2.jpg","assets/kw/v5-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V5","model":"התאמה מדויקת לפי רכב","sku":"","price":26780,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"טכנולוגיית Solid Piston: שיכוך שמגיב גם לתנועה הקטנה ביותר.","desc":["ה-V5 בנוי על טכנולוגיית Solid Piston של KW עם שסתומים מודולריים. הבולם מגיב בלי השהיה גם לתנועות היגוי קטנות, ולכן הוא מיועד לרכבי ספורט ורכבי על.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קויל-אובר קדמי ואחורי, כולל ערכת נטרול לבולמים אלקטרוניים","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","0–40 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–40 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","אלומיניום"],["תקינה","אישור TÜV (§19.3) / תעודה (§19.2)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":23,"cars":54,"makes":["AUDI","PORSCHE","HONDA","FERRARI","LAMBORGHINI","CHEVROLET","DODGE","LOTUS"],"att":{"line":["Street Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["אלומיניום"],"appr":["אישור TÜV (§19.3)","תעודה (§19.2)"]}}},
{"id":"kw-v5-clubsport-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v5-clubsport-coilover-suspension-1.jpg","assets/kw/v5-clubsport-coilover-suspension-2.jpg","assets/kw/v5-clubsport-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V5 Clubsport","model":"התאמה מדויקת לפי רכב","sku":"","price":32365,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"ארבעה כיוונים ו-Solid Piston לרכב על סמי-סליק.","desc":["ה-V5 Clubsport הוא סט ארבעה כיוונים בטכנולוגיית Solid Piston מה-GT3, עם תושבות יוניבול, לרכב שנוסע על צמיגי סמי-סליק בכביש ובמסלול.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: בולמים מתכווננים מלפנים, קפיצים מתכווננים ובולמים מאחור, כולל תושבות עליונות, כולל ערכת נטרול לבולמים אלקטרוניים","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Track Performance"],["הנמכה קדמית (כל הדגמים)","0–40 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–45 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","קדמי פלדה מגולוונת, אחורי אלומיניום / אלומיניום / נירוסטה"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low","race"],"n":13,"cars":39,"makes":["BMW","MERCEDES-BENZ","PORSCHE","CHEVROLET","LOTUS"],"att":{"line":["Track Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["קדמי פלדה מגולוונת, אחורי אלומיניום","אלומיניום","נירוסטה"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)"]}}},
{"id":"kw-hls-2-coilover-kit-v4-w-hls-2-hydraulic-lift-system","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/hls-2-coilover-kit-v4-w-hls-2-hydraulic-lift-system-1.jpg","assets/kw/hls-2-coilover-kit-v4-w-hls-2-hydraulic-lift-system-2.jpg","assets/kw/hls-2-coilover-kit-v4-w-hls-2-hydraulic-lift-system-3.jpg"],"name":"מתלי כיוונון KW V4 עם HLS 2","model":"התאמה מדויקת לפי רכב","sku":"","price":39790,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"סט קויל-אובר עם מערכת הרמה הידראולית מובנית.","desc":["הסט משלב מתלי כיוונון של KW עם מערכת HLS: נוסעים נמוך, ובלחיצת כפתור הרכב עולה תוך שניות כדי לעבור רמפה או פס האטה.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי, כולל HLS 2","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","5–40 מ״מ"],["הנמכה אחורית (כל הדגמים)","5–45 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","אלומיניום"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":6,"cars":34,"makes":["AUDI","MERCEDES-BENZ","PORSCHE"],"att":{"line":["Street Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["אלומיניום"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)"]}}},
{"id":"kw-v1-racing-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v1-racing-coilover-suspension-1.jpg","assets/kw/v1-racing-coilover-suspension-2.jpg","assets/kw/v1-racing-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V1 Racing","model":"התאמה מדויקת לפי רכב","sku":"","price":10690,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"סט מירוצים של KW, למסלול בלבד.","desc":["סט מירוצים ממחלקת המוטורספורט של KW, לשימוש במסלול בלבד. אנחנו מלווים את הבחירה בקצב הקפיצים ובכיול ההתחלתי לפי הרכב והצמיגים.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קויל-אובר קדמי ואחורי, כולל תושבות עליונות","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Track Performance"],["חומר","פלדה מגולוונת"],["תקינה","ללא אישור TÜV, לא לכביש ציבורי בגרמניה"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["race"],"n":4,"cars":31,"makes":["BMW"],"att":{"line":["Track Performance"],"mat":["פלדה מגולוונת"],"appr":["ללא אישור TÜV, לא לכביש ציבורי בגרמניה"]}}},
{"id":"kw-v6-racing-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v6-racing-coilover-suspension-1.jpg","assets/kw/v6-racing-coilover-suspension-2.jpg","assets/kw/v6-racing-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V6 Racing","model":"התאמה מדויקת לפי רכב","sku":"","price":44315,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"סט מירוצים של KW, למסלול בלבד.","desc":["סט מירוצים ממחלקת המוטורספורט של KW, לשימוש במסלול בלבד. אנחנו מלווים את הבחירה בקצב הקפיצים ובכיול ההתחלתי לפי הרכב והצמיגים.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: בולמים מתכווננים מלפנים, קפיצים מתכווננים ובולמים מאחור, כולל תושבות עליונות","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Track Performance"],["כיוון שיכוך","ריבאונד וקומפרשן"],["תקינה","ללא אישור TÜV, לא לכביש ציבורי בגרמניה / ללא אישור TÜV, נדרש אישור פרטני"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["race"],"n":4,"cars":19,"makes":["BMW"],"att":{"line":["Track Performance"],"damp":["ריבאונד וקומפרשן"],"appr":["ללא אישור TÜV, לא לכביש ציבורי בגרמניה","ללא אישור TÜV, נדרש אישור פרטני"]}}},
{"id":"kw-v3-racing-damper-kit","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v3-racing-damper-kit-1.jpg","assets/kw/v3-racing-damper-kit-2.jpg","assets/kw/v3-racing-damper-kit-3.jpg"],"name":"ערכת בולמים KW V3 Racing","model":"התאמה מדויקת לפי רכב","sku":"","price":11770,"fromPrice":false,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"כניסה לקו המירוצים של KW, לימי מסלול ולמירוצים בלבד.","desc":["ה-V3 Racing מפותח לשימוש במסלול בלבד. הריבאונד והקומפרשן במהירות נמוכה מתכווננים בנפרד, והסט מגיע ללא אישור לכביש.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Track Performance"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","אלומיניום"],["תקינה","ללא אישור TÜV, נדרש אישור פרטני"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["race"],"n":1,"cars":14,"makes":["OPEL"],"att":{"line":["Track Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["אלומיניום"],"appr":["ללא אישור TÜV, נדרש אישור פרטני"]}}},
{"id":"kw-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/coilover-suspension-1.jpg","assets/kw/coilover-suspension-2.jpg","assets/kw/coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW","model":"התאמה מדויקת לפי רכב","sku":"","price":4665,"fromPrice":false,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"גובה מתכוונן ושיכוך שכויל במפעל. הכניסה לעולם ה-KW.","desc":["ה-V1 הוא סט הכניסה של KW: הגובה מתכוונן ברציפות, והשיכוך מכויל מראש במפעל לדגם שלכם. גופי הבולמים מנירוסטה, כך שגם אחרי שנים של חורף הברגת הגובה ממשיכה להסתובב.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: בולמים מתכווננים מלפנים, בולמים מאחור, בהסבת הבולמים המקוריים","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","35–70 מ״מ"],["הנמכה אחורית (כל הדגמים)","30–60 מ״מ"],["כיוון שיכוך","ללא כיוון"],["חומר","פלדה מגולוונת"],["תקינה","אישור TÜV (§19.3)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":1,"cars":11,"makes":["PEUGEOT"],"att":{"line":["Street Performance"],"damp":["ללא כיוון"],"mat":["פלדה מגולוונת"],"appr":["אישור TÜV (§19.3)"]}}},
{"id":"kw-st-xta-plus-3-baggsy-edition-coilover-suspension","cat":"suspension","brand":"ST","art":"coilover-st","img":["assets/kw/st-xta-plus-3-baggsy-edition-coilover-suspension-1.jpg","assets/kw/st-xta-plus-3-baggsy-edition-coilover-suspension-2.jpg","assets/kw/st-xta-plus-3-baggsy-edition-coilover-suspension-3.jpg"],"name":"מתלי כיוונון ST XTA plus 3 Baggsy-Edition","model":"התאמה מדויקת לפי רכב","sku":"","price":10300,"fromPrice":false,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"תושבות קמבר מתכווננות עם ריבאונד וקומפרשן.","desc":["ה-XTA plus 3 הוא הדגם הבכיר של ST: ריבאונד וקומפרשן מתכווננים, תושבות עליונות כלולות, וגובה מתכוונן לפי הרכב.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קויל-אובר קדמי ואחורי, כולל תושבות עליונות","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","20–50 מ״מ"],["הנמכה אחורית (כל הדגמים)","20–55 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","פלדה מגולוונת"],["תקינה","אישור סוג לחלק (ABE)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":1,"cars":10,"makes":["TOYOTA","SUBARU","SCION"],"att":{"line":["Street Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["פלדה מגולוונת"],"appr":["אישור סוג לחלק (ABE)"]}}},
{"id":"kw-hls-4-coilover-kit-v2-w-hls-4-hydraulik-liftsystem","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/hls-4-coilover-kit-v2-w-hls-4-hydraulik-liftsystem-1.jpg","assets/kw/hls-4-coilover-kit-v2-w-hls-4-hydraulik-liftsystem-2.jpg","assets/kw/hls-4-coilover-kit-v2-w-hls-4-hydraulik-liftsystem-3.jpg"],"name":"מתלי כיוונון KW V2 עם HLS 4","model":"התאמה מדויקת לפי רכב","sku":"","price":33225,"fromPrice":false,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"סט קויל-אובר עם מערכת הרמה הידראולית מובנית.","desc":["הסט משלב מתלי כיוונון של KW עם מערכת HLS: נוסעים נמוך, ובלחיצת כפתור הרכב עולה תוך שניות כדי לעבור רמפה או פס האטה.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי, כולל HLS 4","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","35–55 מ״מ"],["הנמכה אחורית (כל הדגמים)","15–45 מ״מ"],["כיוון שיכוך","ריבאונד"],["חומר","נירוסטה"],["תקינה","אישור TÜV (§19.3)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":1,"cars":7,"makes":["DODGE"],"att":{"line":["Street Performance"],"damp":["ריבאונד"],"mat":["נירוסטה"],"appr":["אישור TÜV (§19.3)"]}}},
{"id":"kw-v5-racing-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v5-racing-coilover-suspension-1.jpg","assets/kw/v5-racing-coilover-suspension-2.jpg","assets/kw/v5-racing-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V5 Racing","model":"התאמה מדויקת לפי רכב","sku":"","price":38535,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"טכנולוגיית Solid Piston: שיכוך שמגיב גם לתנועה הקטנה ביותר.","desc":["ה-V5 בנוי על טכנולוגיית Solid Piston של KW עם שסתומים מודולריים. הבולם מגיב בלי השהיה גם לתנועות היגוי קטנות, ולכן הוא מיועד לרכבי ספורט ורכבי על.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Track Performance"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","FA: aluminium / RA: galvanised steel"],["תקינה","ללא אישור TÜV, לא לכביש ציבורי בגרמניה / ללא אישור TÜV, נדרש אישור פרטני"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["race"],"n":2,"cars":7,"makes":["MERCEDES-BENZ","PORSCHE"],"att":{"line":["Track Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["FA: aluminium / RA: galvanised steel"],"appr":["ללא אישור TÜV, לא לכביש ציבורי בגרמניה","ללא אישור TÜV, נדרש אישור פרטני"]}}},
{"id":"kw-v4-v5-racing-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v4-v5-racing-coilover-suspension-1.jpg","assets/kw/v4-v5-racing-coilover-suspension-2.jpg","assets/kw/v4-v5-racing-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V4/V5 Racing","model":"התאמה מדויקת לפי רכב","sku":"","price":42870,"fromPrice":false,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"סט מירוצים של KW, למסלול בלבד.","desc":["סט מירוצים ממחלקת המוטורספורט של KW, לשימוש במסלול בלבד. אנחנו מלווים את הבחירה בקצב הקפיצים ובכיול ההתחלתי לפי הרכב והצמיגים.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קויל-אובר קדמי ואחורי, כולל תושבות עליונות","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Track Performance"],["תקינה","ללא אישור TÜV, נדרש אישור פרטני"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["race"],"n":1,"cars":6,"makes":["PORSCHE"],"att":{"line":["Track Performance"],"appr":["ללא אישור TÜV, נדרש אישור פרטני"]}}},
{"id":"kw-hls-2-coilover-kit-v5-w-hls-2-hydraulic-lift-system","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/hls-2-coilover-kit-v5-w-hls-2-hydraulic-lift-system-1.jpg","assets/kw/hls-2-coilover-kit-v5-w-hls-2-hydraulic-lift-system-2.jpg","assets/kw/hls-2-coilover-kit-v5-w-hls-2-hydraulic-lift-system-3.jpg"],"name":"מתלי כיוונון KW V5 עם HLS 2","model":"התאמה מדויקת לפי רכב","sku":"","price":52600,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"סט קויל-אובר עם מערכת הרמה הידראולית מובנית.","desc":["הסט משלב מתלי כיוונון של KW עם מערכת HLS: נוסעים נמוך, ובלחיצת כפתור הרכב עולה תוך שניות כדי לעבור רמפה או פס האטה.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי, כולל HLS 2, כולל ערכת נטרול לבולמים אלקטרוניים","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","10–35 מ״מ"],["הנמכה אחורית (כל הדגמים)","5–35 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","אלומיניום"],["תקינה","אישור TÜV (§19.3)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":3,"cars":4,"makes":["FERRARI","DODGE"],"att":{"line":["Street Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["אלומיניום"],"appr":["אישור TÜV (§19.3)"]}}},
{"id":"kw-v4-v5-clubsport-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v4-v5-clubsport-coilover-suspension-1.jpg","assets/kw/v4-v5-clubsport-coilover-suspension-2.jpg","assets/kw/v4-v5-clubsport-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V4/V5 Clubsport","model":"התאמה מדויקת לפי רכב","sku":"","price":52195,"fromPrice":false,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"ארבעה כיוונים ו-Solid Piston לרכב על סמי-סליק.","desc":["ה-V5 Clubsport הוא סט ארבעה כיוונים בטכנולוגיית Solid Piston מה-GT3, עם תושבות יוניבול, לרכב שנוסע על צמיגי סמי-סליק בכביש ובמסלול.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קויל-אובר קדמי ואחורי, כולל תושבות עליונות, כולל ערכת נטרול לבולמים אלקטרוניים","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Track Performance"],["הנמכה קדמית (כל הדגמים)","10–10 מ״מ"],["הנמכה אחורית (כל הדגמים)","10–10 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","נירוסטה"],["תקינה","אישור TÜV (§19.3)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low","race"],"n":4,"cars":2,"makes":["PORSCHE"],"att":{"line":["Track Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["נירוסטה"],"appr":["אישור TÜV (§19.3)"]}}},
{"id":"kw-hls-4-coilover-kit-v5-w-hls-4-hydraulik-liftsystem","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/hls-4-coilover-kit-v5-w-hls-4-hydraulik-liftsystem-1.jpg","assets/kw/hls-4-coilover-kit-v5-w-hls-4-hydraulik-liftsystem-2.jpg","assets/kw/hls-4-coilover-kit-v5-w-hls-4-hydraulik-liftsystem-3.jpg"],"name":"מתלי כיוונון KW V5 עם HLS 4","model":"התאמה מדויקת לפי רכב","sku":"","price":79655,"fromPrice":false,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"סט קויל-אובר עם מערכת הרמה הידראולית מובנית.","desc":["הסט משלב מתלי כיוונון של KW עם מערכת HLS: נוסעים נמוך, ובלחיצת כפתור הרכב עולה תוך שניות כדי לעבור רמפה או פס האטה.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי, כולל HLS 4","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","0–10 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–10 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","אלומיניום"],["תקינה","אישור TÜV (§19.3)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":1,"cars":1,"makes":["PORSCHE"],"att":{"line":["Street Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["אלומיניום"],"appr":["אישור TÜV (§19.3)"]}}},
{"id":"kw-v5-porsche-carrera-gt-edition-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v5-porsche-carrera-gt-edition-coilover-suspension-1.jpg","assets/kw/v5-porsche-carrera-gt-edition-coilover-suspension-2.jpg","assets/kw/v5-porsche-carrera-gt-edition-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V5 (Porsche Carrera GT Edition)","model":"התאמה מדויקת לפי רכב","sku":"","price":62605,"fromPrice":false,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"טכנולוגיית Solid Piston: שיכוך שמגיב גם לתנועה הקטנה ביותר.","desc":["ה-V5 בנוי על טכנולוגיית Solid Piston של KW עם שסתומים מודולריים. הבולם מגיב בלי השהיה גם לתנועות היגוי קטנות, ולכן הוא מיועד לרכבי ספורט ורכבי על.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קויל-אובר קדמי ואחורי","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","0–10 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–10 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["תקינה","אישור TÜV (§19.3)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":1,"cars":1,"makes":["PORSCHE"],"att":{"line":["Street Performance"],"damp":["ריבאונד וקומפרשן"],"appr":["אישור TÜV (§19.3)"]}}},
{"id":"kw-hls-4-coilover-kit-v5-porsche-carrera-gt-edition-w-hls-4-hydraulic-liftsystem","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/hls-4-coilover-kit-v5-porsche-carrera-gt-edition-w-hls-4-hydraulic-liftsystem-1.jpg","assets/kw/hls-4-coilover-kit-v5-porsche-carrera-gt-edition-w-hls-4-hydraulic-liftsystem-2.jpg","assets/kw/hls-4-coilover-kit-v5-porsche-carrera-gt-edition-w-hls-4-hydraulic-liftsystem-3.jpg"],"name":"מתלי כיוונון KW V5 (Porsche Carrera GT Edition) עם HLS 4","model":"התאמה מדויקת לפי רכב","sku":"","price":79655,"fromPrice":false,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"סט קויל-אובר עם מערכת הרמה הידראולית מובנית.","desc":["הסט משלב מתלי כיוונון של KW עם מערכת HLS: נוסעים נמוך, ובלחיצת כפתור הרכב עולה תוך שניות כדי לעבור רמפה או פס האטה.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי, כולל HLS 4","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","0–10 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–10 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","אלומיניום"],["תקינה","אישור TÜV (§19.3)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":1,"cars":1,"makes":["PORSCHE"],"att":{"line":["Street Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["אלומיניום"],"appr":["אישור TÜV (§19.3)"]}}},
{"id":"kw-v5-classic-line-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v5-classic-line-coilover-suspension-1.jpg","assets/kw/v5-classic-line-coilover-suspension-2.jpg","assets/kw/v5-classic-line-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V5 classic line","model":"התאמה מדויקת לפי רכב","sku":"","price":62605,"fromPrice":false,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"טכנולוגיית Solid Piston: שיכוך שמגיב גם לתנועה הקטנה ביותר.","desc":["ה-V5 בנוי על טכנולוגיית Solid Piston של KW עם שסתומים מודולריים. הבולם מגיב בלי השהיה גם לתנועות היגוי קטנות, ולכן הוא מיועד לרכבי ספורט ורכבי על.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קויל-אובר קדמי ואחורי","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","0–10 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–10 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["תקינה","אישור TÜV (§19.3)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":1,"cars":1,"makes":["PORSCHE"],"att":{"line":["Street Performance"],"damp":["ריבאונד וקומפרשן"],"appr":["אישור TÜV (§19.3)"]}}},
{"id":"kw-hls-4-coilover-kit-v5-classic-line-w-hls-4-hydraulik-liftsystem","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/hls-4-coilover-kit-v5-classic-line-w-hls-4-hydraulik-liftsystem-1.jpg","assets/kw/hls-4-coilover-kit-v5-classic-line-w-hls-4-hydraulik-liftsystem-2.jpg","assets/kw/hls-4-coilover-kit-v5-classic-line-w-hls-4-hydraulik-liftsystem-3.jpg"],"name":"מתלי כיוונון KW V5 classic line עם HLS 4","model":"התאמה מדויקת לפי רכב","sku":"","price":79655,"fromPrice":false,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"סט קויל-אובר עם מערכת הרמה הידראולית מובנית.","desc":["הסט משלב מתלי כיוונון של KW עם מערכת HLS: נוסעים נמוך, ובלחיצת כפתור הרכב עולה תוך שניות כדי לעבור רמפה או פס האטה.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי, כולל HLS 4","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","0–10 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–10 מ״מ"],["כיוון שיכוך","ריבאונד וקומפרשן"],["תקינה","אישור TÜV (§19.3)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["low"],"n":1,"cars":1,"makes":["PORSCHE"],"att":{"line":["Street Performance"],"damp":["ריבאונד וקומפרשן"],"appr":["אישור TÜV (§19.3)"]}}},
{"id":"kw-v7-racing-coilover-suspension","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v7-racing-coilover-suspension-1.jpg","assets/kw/v7-racing-coilover-suspension-2.jpg","assets/kw/v7-racing-coilover-suspension-3.jpg"],"name":"מתלי כיוונון KW V7 Racing","model":"התאמה מדויקת לפי רכב","sku":"","price":58835,"fromPrice":false,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"סט מירוצים של KW, למסלול בלבד.","desc":["סט מירוצים ממחלקת המוטורספורט של KW, לשימוש במסלול בלבד. אנחנו מלווים את הבחירה בקצב הקפיצים ובכיול ההתחלתי לפי הרכב והצמיגים.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קויל-אובר קדמי ואחורי, כולל תושבות עליונות","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Track Performance"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","אלומיניום"],["תקינה","ללא אישור TÜV, נדרש אישור פרטני"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":160,"use":["race"],"n":2,"cars":1,"makes":["PORSCHE"],"att":{"line":["Track Performance"],"damp":["ריבאונד וקומפרשן"],"mat":["אלומיניום"],"appr":["ללא אישור TÜV, נדרש אישור פרטני"]}}},
{"id":"kw-st-springs","cat":"suspension","brand":"ST","art":"coilover-st","img":["assets/kw/st-springs-1.jpg","assets/kw/st-springs-2.jpg","assets/kw/st-springs-3.jpg"],"name":"קפיצי הנמכה ST","model":"התאמה מדויקת לפי רכב","sku":"","price":495,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"הנמכה מתואמת לבולמי המקור.","desc":["קפיצי הנמכה שתוכננו לדגם שלכם: מרכז הכובד יורד, ההיגוי מתחדד והרכב נראה כמו שהוא צריך. ברוב הדגמים הם עובדים עם הבולמים המקוריים.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי (4 יחידות)","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["הנמכה קדמית (כל הדגמים)","10–60 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–60 מ״מ"],["תקינה","אישור TÜV (§19.3) / תעודה (§19.2)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":162,"use":["low"],"n":781,"cars":6256,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","PORSCHE","SEAT","SKODA","MINI","FORD","TOYOTA","HYUNDAI","KIA","HONDA","MAZDA","RENAULT","OPEL","VOLVO","TESLA","ALFA ROMEO","PEUGEOT","CITROËN","FIAT","FORD USA","DACIA"],"att":{"line":["Street Comfort"],"appr":["אישור TÜV (§19.3)","תעודה (§19.2)"]}}},
{"id":"kw-ap-springs","cat":"suspension","brand":"AP","art":"coilover","img":["assets/kw/ap-springs-1.jpg","assets/kw/ap-springs-2.jpg","assets/kw/ap-springs-3.jpg"],"name":"קפיצי הנמכה AP","model":"התאמה מדויקת לפי רכב","sku":"","price":415,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"הנמכה מתואמת לבולמי המקור.","desc":["קפיצי הנמכה שתוכננו לדגם שלכם: מרכז הכובד יורד, ההיגוי מתחדד והרכב נראה כמו שהוא צריך. ברוב הדגמים הם עובדים עם הבולמים המקוריים.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי (4 יחידות)","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["הנמכה קדמית (כל הדגמים)","0–60 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–60 מ״מ"],["תקינה","אישור TÜV (§19.3)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":162,"use":["low"],"n":628,"cars":4638,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","SEAT","SKODA","MINI","FORD","TOYOTA","HYUNDAI","KIA","HONDA","MAZDA","RENAULT","OPEL","VOLVO","PEUGEOT","ALFA ROMEO","CITROËN","FIAT","SMART","SUZUKI","DACIA","CHEVROLET"],"att":{"line":["Street Comfort"],"appr":["אישור TÜV (§19.3)"]}}},
{"id":"kw-st-sport-suspension","cat":"suspension","brand":"ST","art":"coilover-st","img":["assets/kw/st-sport-suspension-1.jpg","assets/kw/st-sport-suspension-2.jpg","assets/kw/st-sport-suspension-3.jpg"],"name":"מתלה ספורטיבי ST","model":"התאמה מדויקת לפי רכב","sku":"","price":1850,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"קפיצים ובולמים שכוילו יחד, עם הנמכה קבועה.","desc":["מתלה ספורטיבי מלא: בולמים בשיכוך קבוע עם קפיצי הנמכה שכוילו בשבילם. מתאים למי שרוצה להחליף הכול פעם אחת, בלי להתעסק בכיוונים.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","10–60 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–60 מ״מ"],["כיוון שיכוך","ללא כיוון"],["תקינה","אישור TÜV (§19.3)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":162,"use":["low"],"n":436,"cars":2617,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","SEAT","SKODA","HONDA","OPEL","ALFA ROMEO","PEUGEOT","CITROËN","CHRYSLER","FIAT"],"att":{"line":["Street Performance"],"damp":["ללא כיוון"],"appr":["אישור TÜV (§19.3)"]}}},
{"id":"kw-ap-sport-suspension","cat":"suspension","brand":"AP","art":"coilover","img":["assets/kw/ap-sport-suspension-1.jpg","assets/kw/ap-sport-suspension-2.jpg","assets/kw/ap-sport-suspension-3.jpg"],"name":"מתלה ספורטיבי AP","model":"התאמה מדויקת לפי רכב","sku":"","price":1155,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"קפיצים ובולמים שכוילו יחד, עם הנמכה קבועה.","desc":["מתלה ספורטיבי מלא: בולמים בשיכוך קבוע עם קפיצי הנמכה שכוילו בשבילם. מתאים למי שרוצה להחליף הכול פעם אחת, בלי להתעסק בכיוונים.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["הנמכה קדמית (כל הדגמים)","20–60 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–60 מ״מ"],["כיוון שיכוך","ללא כיוון"],["תקינה","אישור TÜV (§19.3)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":162,"use":["low"],"n":360,"cars":2175,"makes":["VW","AUDI","BMW","SEAT","SKODA","OPEL","ALFA ROMEO","CITROËN","PEUGEOT","FIAT"],"att":{"line":["Street Performance"],"damp":["ללא כיוון"],"appr":["אישור TÜV (§19.3)"]}}},
{"id":"kw-st-height-adjustable-springs","cat":"suspension","brand":"ST","art":"coilover-st","img":["assets/kw/st-height-adjustable-springs-1.jpg","assets/kw/st-height-adjustable-springs-2.jpg","assets/kw/st-height-adjustable-springs-3.jpg"],"name":"קפיצים מתכווננים ST","model":"התאמה מדויקת לפי רכב","sku":"","price":2365,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"כיוון גובה מלא, עם הבולמים המקוריים.","desc":["קפיצים מתכווננים נותנים כיוון גובה כמו בקויל-אובר, אבל הבולמים המקוריים נשארים, כולל מערכת שיכוך אלקטרונית אם יש. כל ערכה כוללת תושבות קפיץ מתאימות לדגם.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["הנמכה קדמית (כל הדגמים)","0–65 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–70 מ״מ"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":162,"use":["low"],"n":126,"cars":1432,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","SEAT","CUPRA","SKODA","TOYOTA","HYUNDAI","HONDA","TESLA","FORD USA","PEUGEOT","DODGE","JEEP"],"att":{"line":["Street Comfort"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)"]}}},
{"id":"kw-height-adjustable-springs","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/height-adjustable-springs-1.jpg","assets/kw/height-adjustable-springs-2.jpg","assets/kw/height-adjustable-springs-3.jpg"],"name":"קפיצים מתכווננים KW","model":"התאמה מדויקת לפי רכב","sku":"","price":2390,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"כיוון גובה מלא, עם הבולמים המקוריים.","desc":["קפיצים מתכווננים נותנים כיוון גובה כמו בקויל-אובר, אבל הבולמים המקוריים נשארים, כולל מערכת שיכוך אלקטרונית אם יש. כל ערכה כוללת תושבות קפיץ מתאימות לדגם.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["הנמכה קדמית (כל הדגמים)","0–65 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–70 מ״מ"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":162,"use":["low"],"n":135,"cars":1184,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","PORSCHE","SEAT","CUPRA","SKODA","HONDA","TESLA","JAGUAR","DODGE","NISSAN","ASTON MARTIN","MCLAREN","CHEVROLET","MASERATI","JEEP","ALFA ROMEO"],"att":{"line":["Street Comfort"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)"]}}},
{"id":"kw-st-spring-distance-kit","cat":"suspension","brand":"ST","art":"coilover-st","img":["assets/kw/st-spring-distance-kit-1.jpg","assets/kw/st-spring-distance-kit-2.jpg","assets/kw/st-spring-distance-kit-3.jpg"],"name":"ערכת הגבהה לקפיצים ST","model":"התאמה מדויקת לפי רכב","sku":"","price":240,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"מחזירה גובה לרכב עמוס או גורר.","desc":["ערכת ההגבהה יושבת על הקפיצים המקוריים ומרימה את הסרן הקדמי או האחורי. פתרון טוב לעומס קבוע, לגרירה או למי שצריך עוד מרווח גחון.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט אחורי","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["הגבהה","20 מ״מ / 30 מ״מ / 15 מ״מ / 25 מ״מ"],["תקינה","אישור TÜV (§19.3) / ללא אישור TÜV, נדרש אישור פרטני / אישור סוג לחלק (ABE)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":161,"use":["lift"],"n":121,"cars":7211,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","SEAT","CUPRA","SKODA","MINI","FORD","HYUNDAI","RENAULT","OPEL","VOLVO","PEUGEOT","SUZUKI","FIAT","SAAB","CITROËN","MITSUBISHI","LANCIA","NISSAN","DAEWOO","DACIA"],"att":{"appr":["אישור TÜV (§19.3)","ללא אישור TÜV, נדרש אישור פרטני","אישור סוג לחלק (ABE)"],"pos":["סרן אחורי","סרן קדמי"],"up":["20 מ״מ","30 מ״מ","15 מ״מ","25 מ״מ","10 מ״מ"]}}},
{"id":"kw-hls-4-f-kw-damper-hls-4-height-lift","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/hls-4-f-kw-damper-hls-4-height-lift-1.jpg","assets/kw/hls-4-f-kw-damper-hls-4-height-lift-2.jpg","assets/kw/hls-4-f-kw-damper-hls-4-height-lift-3.jpg"],"name":"מערכת הרמה KW HLS 4 לבולמי KW","model":"התאמה מדויקת לפי רכב","sku":"","price":18025,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"מרימה את הרכב בלחיצת כפתור, לפני כל רמפה.","desc":["מערכת ההרמה ההידראולית מרימה את הרכב תוך שניות, בסרן הקדמי או בשני הסרנים לפי הגרסה, בעד 45 מ״מ. כך הספוילר ותחתית הרכב נשארים שלמים.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי, כולל קפיצים לסט KW","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["הנמכה קדמית (כל הדגמים)","0–65 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–65 מ״מ"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":293,"use":["low","oe","lift"],"n":9,"cars":118,"makes":["VW","AUDI","PORSCHE","SEAT","CHEVROLET"],"att":{"line":["Street Comfort"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)"],"pos":["קדמי ואחורי, סט"]}}},
{"id":"kw-hls-2-f-oem-damper-hls-2-height-lift","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/hls-2-f-oem-damper-hls-2-height-lift-1.jpg","assets/kw/hls-2-f-oem-damper-hls-2-height-lift-2.jpg","assets/kw/hls-2-f-oem-damper-hls-2-height-lift-3.jpg"],"name":"מערכת הרמה KW HLS 2 לבולמי מקור","model":"התאמה מדויקת לפי רכב","sku":"","price":18025,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"מרימה את הרכב בלחיצת כפתור, לפני כל רמפה.","desc":["מערכת ההרמה ההידראולית מרימה את הרכב תוך שניות, בסרן הקדמי או בשני הסרנים לפי הגרסה, בעד 45 מ״מ. כך הספוילר ותחתית הרכב נשארים שלמים.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי, כולל קפיצי הנמכה","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["הנמכה קדמית (כל הדגמים)","0–45 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–40 מ״מ"],["תקינה","אישור TÜV (§19.3) / ללא אישור TÜV, לא לכביש ציבורי בגרמניה"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":293,"use":["low","oe","lift"],"n":22,"cars":115,"makes":["AUDI","MERCEDES-BENZ","PORSCHE","FERRARI"],"att":{"line":["Street Comfort"],"appr":["אישור TÜV (§19.3)","ללא אישור TÜV, לא לכביש ציבורי בגרמניה"],"pos":["סרן קדמי"]}}},
{"id":"kw-hls-2-f-kw-damper-hls-2-height-lift","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/hls-2-f-kw-damper-hls-2-height-lift-1.jpg","assets/kw/hls-2-f-kw-damper-hls-2-height-lift-2.jpg","assets/kw/hls-2-f-kw-damper-hls-2-height-lift-3.jpg"],"name":"מערכת הרמה KW HLS 2 לבולמי KW","model":"התאמה מדויקת לפי רכב","sku":"","price":16590,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"מרימה את הרכב בלחיצת כפתור, לפני כל רמפה.","desc":["מערכת ההרמה ההידראולית מרימה את הרכב תוך שניות, בסרן הקדמי או בשני הסרנים לפי הגרסה, בעד 45 מ״מ. כך הספוילר ותחתית הרכב נשארים שלמים.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי, כולל קפיצים לסט KW","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["הנמכה קדמית (כל הדגמים)","0–50 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–50 מ״מ"],["תקינה","אישור TÜV (§19.3) / אישור סוג לחלק (ABE)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":293,"use":["low","oe","lift"],"n":8,"cars":98,"makes":["PORSCHE"],"att":{"line":["Street Comfort"],"appr":["אישור TÜV (§19.3)","אישור סוג לחלק (ABE)"],"pos":["סרן קדמי"]}}},
{"id":"kw-hls-4-f-oem-damper-hls-4-height-lift","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/hls-4-f-oem-damper-hls-4-height-lift-1.jpg","assets/kw/hls-4-f-oem-damper-hls-4-height-lift-2.jpg","assets/kw/hls-4-f-oem-damper-hls-4-height-lift-3.jpg"],"name":"מערכת הרמה KW HLS 4 לבולמי מקור","model":"התאמה מדויקת לפי רכב","sku":"","price":23460,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"מרימה את הרכב בלחיצת כפתור, לפני כל רמפה.","desc":["מערכת ההרמה ההידראולית מרימה את הרכב תוך שניות, בסרן הקדמי או בשני הסרנים לפי הגרסה, בעד 45 מ״מ. כך הספוילר ותחתית הרכב נשארים שלמים.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי ואחורי, כולל קפיצי הנמכה","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["הנמכה קדמית (כל הדגמים)","0–25 מ״מ"],["הנמכה אחורית (כל הדגמים)","0–25 מ״מ"],["תקינה","אישור TÜV (§19.3)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":293,"use":["low","oe","lift"],"n":6,"cars":16,"makes":["AUDI","MERCEDES-BENZ","PORSCHE"],"att":{"line":["Street Comfort"],"appr":["אישור TÜV (§19.3)"],"pos":["קדמי ואחורי, סט"]}}},
{"id":"kw-hls-2-f-kw-and-oem-damper-hls-2-height-lift","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/hls-2-f-kw-and-oem-damper-hls-2-height-lift-1.jpg","assets/kw/hls-2-f-kw-and-oem-damper-hls-2-height-lift-2.jpg","assets/kw/hls-2-f-kw-and-oem-damper-hls-2-height-lift-3.jpg"],"name":"מערכת הרמה KW HLS 2 לבולמי KW ולבולמי מקור","model":"התאמה מדויקת לפי רכב","sku":"","price":18210,"fromPrice":false,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"מרימה את הרכב בלחיצת כפתור, לפני כל רמפה.","desc":["מערכת ההרמה ההידראולית מרימה את הרכב תוך שניות, בסרן הקדמי או בשני הסרנים לפי הגרסה, בעד 45 מ״מ. כך הספוילר ותחתית הרכב נשארים שלמים.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט קדמי","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["תקינה","אישור TÜV (§19.3)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":293,"use":["low","oe","lift"],"n":1,"cars":13,"makes":["PORSCHE"],"att":{"line":["Street Comfort"],"appr":["אישור TÜV (§19.3)"]}}},
{"id":"kw-st-sport-damper-front-axle","cat":"suspension","brand":"ST","art":"coilover-st","img":["assets/kw/st-sport-damper-front-axle-1.jpg","assets/kw/st-sport-damper-front-axle-2.jpg"],"name":"בולם ספורט ST לסרן קדמי","model":"התאמה מדויקת לפי רכב","sku":"","price":495,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"בולם ספורטיבי בשיכוך קבוע, מתאים לקפיצי הנמכה.","desc":["בולם דו-צינורי עם מוט מקוצר ושיכוך קבוע. החלפה טבעית לבולמי המקור אחרי שהותקנו קפיצי הנמכה. הבולם נמכר ביחידה, מחליפים תמיד בזוג.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: יחידה אחת","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","נמכר ביחידה, מחליפים בזוג","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["תקינה","ללא צורך ברישום"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":163,"use":["low"],"n":48,"cars":3307,"makes":["VW","AUDI","BMW","SEAT","SKODA","RENAULT","OPEL","PEUGEOT","ALFA ROMEO","CITROËN","FIAT","CHRYSLER"],"att":{"line":["Street Performance"],"appr":["ללא צורך ברישום"],"pos":["סרן קדמי, שמאל או ימין","סרן קדמי, שמאל","סרן קדמי, ימין"]}}},
{"id":"kw-st-sport-damper-rear-axle","cat":"suspension","brand":"ST","art":"coilover-st","img":["assets/kw/st-sport-damper-rear-axle-1.jpg","assets/kw/st-sport-damper-rear-axle-2.jpg","assets/kw/st-sport-damper-rear-axle-3.jpg"],"name":"בולם ספורט ST לסרן אחורי","model":"התאמה מדויקת לפי רכב","sku":"","price":450,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"בולם ספורטיבי בשיכוך קבוע, מתאים לקפיצי הנמכה.","desc":["בולם דו-צינורי עם מוט מקוצר ושיכוך קבוע. החלפה טבעית לבולמי המקור אחרי שהותקנו קפיצי הנמכה. הבולם נמכר ביחידה, מחליפים תמיד בזוג.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: יחידה אחת","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","נמכר ביחידה, מחליפים בזוג","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["תקינה","ללא צורך ברישום"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":163,"use":["low"],"n":47,"cars":3164,"makes":["VW","AUDI","BMW","SEAT","SKODA","FORD","RENAULT","OPEL","PEUGEOT","ALFA ROMEO","CITROËN","CHRYSLER","FIAT"],"att":{"line":["Street Performance"],"appr":["ללא צורך ברישום"],"pos":["סרן אחורי, שמאל או ימין"]}}},
{"id":"kw-v1-daily-drive-shock-absorber-rear-axle","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v1-daily-drive-shock-absorber-rear-axle-1.jpg","assets/kw/v1-daily-drive-shock-absorber-rear-axle-2.jpg","assets/kw/v1-daily-drive-shock-absorber-rear-axle-3.jpg"],"name":"בולם KW V1 Daily Drive לסרן אחורי","model":"התאמה מדויקת לפי רכב","sku":"","price":290,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"בולם תחליפי למקור עם טכנולוגיית השסתומים של KW.","desc":["ה-Daily Drive V1 הוא בולם חליפי לרכב, לא קויל-אובר: הוא נכנס במקום המקורי, עובד עם הקפיצים הקיימים ומחזיר לרכב יציבות ונסיעה מאוזנת.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: יחידה אחת","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","נמכר ביחידה, מחליפים בזוג","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["תקינה","ללא צורך ברישום"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":163,"use":["oe"],"n":23,"cars":3004,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","SEAT","CUPRA","SKODA","MINI","TESLA"],"att":{"line":["Street Comfort"],"appr":["ללא צורך ברישום"],"pos":["סרן אחורי, שמאל או ימין"]}}},
{"id":"kw-v1-daily-drive-shock-absorber-front-axle","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v1-daily-drive-shock-absorber-front-axle-1.jpg","assets/kw/v1-daily-drive-shock-absorber-front-axle-2.jpg","assets/kw/v1-daily-drive-shock-absorber-front-axle-3.jpg"],"name":"בולם KW V1 Daily Drive לסרן קדמי","model":"התאמה מדויקת לפי רכב","sku":"","price":320,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"בולם תחליפי למקור עם טכנולוגיית השסתומים של KW.","desc":["ה-Daily Drive V1 הוא בולם חליפי לרכב, לא קויל-אובר: הוא נכנס במקום המקורי, עובד עם הקפיצים הקיימים ומחזיר לרכב יציבות ונסיעה מאוזנת.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: יחידה אחת","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","נמכר ביחידה, מחליפים בזוג","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["תקינה","ללא צורך ברישום"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":163,"use":["oe"],"n":31,"cars":2974,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","SEAT","CUPRA","SKODA","MINI","FORD","TESLA"],"att":{"line":["Street Comfort"],"appr":["ללא צורך ברישום"],"pos":["סרן קדמי, שמאל או ימין","סרן קדמי, שמאל","סרן קדמי, ימין"]}}},
{"id":"kw-v1-daily-drive-shock-absorber-set","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v1-daily-drive-shock-absorber-set-1.jpg","assets/kw/v1-daily-drive-shock-absorber-set-2.jpg","assets/kw/v1-daily-drive-shock-absorber-set-3.jpg"],"name":"סט בולמים KW V1 Daily Drive","model":"התאמה מדויקת לפי רכב","sku":"","price":1215,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"בולם תחליפי למקור עם טכנולוגיית השסתומים של KW.","desc":["ה-Daily Drive V1 הוא בולם חליפי לרכב, לא קויל-אובר: הוא נכנס במקום המקורי, עובד עם הקפיצים הקיימים ומחזיר לרכב יציבות ונסיעה מאוזנת.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט, 4 יחידות","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["תקינה","ללא צורך ברישום"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":391,"use":["oe"],"n":31,"cars":2824,"makes":["VW","AUDI","BMW","MERCEDES-BENZ","SEAT","CUPRA","SKODA","MINI","TESLA"],"att":{"line":["Street Comfort"],"appr":["ללא צורך ברישום"],"pos":["קדמי ואחורי"]}}},
{"id":"kw-ap-sport-damper-front-axle","cat":"suspension","brand":"AP","art":"coilover","img":["assets/kw/ap-sport-damper-front-axle-1.jpg","assets/kw/ap-sport-damper-front-axle-2.jpg"],"name":"בולם ספורט AP לסרן קדמי","model":"התאמה מדויקת לפי רכב","sku":"","price":450,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"בולם ספורטיבי בשיכוך קבוע, מתאים לקפיצי הנמכה.","desc":["בולם דו-צינורי עם מוט מקוצר ושיכוך קבוע. החלפה טבעית לבולמי המקור אחרי שהותקנו קפיצי הנמכה. הבולם נמכר ביחידה, מחליפים תמיד בזוג.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: יחידה אחת","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","נמכר ביחידה, מחליפים בזוג","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["תקינה","ללא צורך ברישום"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":163,"use":["low"],"n":34,"cars":2557,"makes":["VW","AUDI","BMW","SEAT","SKODA","OPEL","ALFA ROMEO","CITROËN","FIAT","PEUGEOT"],"att":{"line":["Street Performance"],"appr":["ללא צורך ברישום"],"pos":["סרן קדמי, שמאל או ימין","סרן קדמי, שמאל","סרן קדמי, ימין"]}}},
{"id":"kw-ap-sport-damper-rear-axle","cat":"suspension","brand":"AP","art":"coilover","img":["assets/kw/ap-sport-damper-rear-axle-1.jpg","assets/kw/ap-sport-damper-rear-axle-2.jpg"],"name":"בולם ספורט AP לסרן אחורי","model":"התאמה מדויקת לפי רכב","sku":"","price":450,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"בולם ספורטיבי בשיכוך קבוע, מתאים לקפיצי הנמכה.","desc":["בולם דו-צינורי עם מוט מקוצר ושיכוך קבוע. החלפה טבעית לבולמי המקור אחרי שהותקנו קפיצי הנמכה. הבולם נמכר ביחידה, מחליפים תמיד בזוג.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: יחידה אחת","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","נמכר ביחידה, מחליפים בזוג","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Performance"],["תקינה","ללא צורך ברישום"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":163,"use":["low"],"n":27,"cars":2122,"makes":["VW","AUDI","BMW","SEAT","SKODA","OPEL","ALFA ROMEO","CITROËN","FIAT","PEUGEOT"],"att":{"line":["Street Performance"],"appr":["ללא צורך ברישום"],"pos":["סרן אחורי, שמאל או ימין","סרן אחורי, ימין"]}}},
{"id":"kw-ddc-daily-drive-shock-absorber-front-axle","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/ddc-daily-drive-shock-absorber-front-axle-1.jpg","assets/kw/ddc-daily-drive-shock-absorber-front-axle-2.jpg","assets/kw/ddc-daily-drive-shock-absorber-front-axle-3.jpg"],"name":"בולם KW DDC Daily Drive לסרן קדמי","model":"התאמה מדויקת לפי רכב","sku":"","price":1205,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"תחליף לבולמים אלקטרוניים מקוריים, מתחבר לשקעים של היצרן.","desc":["בולם DDC שמחליף בולם אלקטרוני מקורי. הוא מתחבר לשקעים של היצרן, מצבי הנהיגה ממשיכים לעבוד מהכפתורים המקוריים, ואין הודעות תקלה.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: יחידה אחת","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","נמכר ביחידה, מחליפים בזוג","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["תקינה","ללא צורך ברישום"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":163,"use":["oe"],"n":4,"cars":706,"makes":["VW","AUDI","SEAT","SKODA"],"att":{"line":["Street Comfort"],"appr":["ללא צורך ברישום"],"pos":["סרן קדמי, שמאל או ימין"]}}},
{"id":"kw-ddc-daily-drive-shock-absorber-rear-axle","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/ddc-daily-drive-shock-absorber-rear-axle-1.jpg","assets/kw/ddc-daily-drive-shock-absorber-rear-axle-2.jpg","assets/kw/ddc-daily-drive-shock-absorber-rear-axle-3.jpg"],"name":"בולם KW DDC Daily Drive לסרן אחורי","model":"התאמה מדויקת לפי רכב","sku":"","price":1220,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"תחליף לבולמים אלקטרוניים מקוריים, מתחבר לשקעים של היצרן.","desc":["בולם DDC שמחליף בולם אלקטרוני מקורי. הוא מתחבר לשקעים של היצרן, מצבי הנהיגה ממשיכים לעבוד מהכפתורים המקוריים, ואין הודעות תקלה.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: יחידה אחת","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","נמכר ביחידה, מחליפים בזוג","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["תקינה","ללא צורך ברישום"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":163,"use":["oe"],"n":12,"cars":696,"makes":["VW","AUDI","SEAT","SKODA"],"att":{"line":["Street Comfort"],"appr":["ללא צורך ברישום"],"pos":["סרן אחורי, שמאל או ימין","סרן אחורי, ימין","סרן אחורי, שמאל"]}}},
{"id":"kw-ddc-daily-drive-shock-absorber-set","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/ddc-daily-drive-shock-absorber-set-1.jpg","assets/kw/ddc-daily-drive-shock-absorber-set-2.jpg","assets/kw/ddc-daily-drive-shock-absorber-set-3.jpg"],"name":"סט בולמים KW DDC Daily Drive","model":"התאמה מדויקת לפי רכב","sku":"","price":4885,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"תחליף לבולמים אלקטרוניים מקוריים, מתחבר לשקעים של היצרן.","desc":["בולם DDC שמחליף בולם אלקטרוני מקורי. הוא מתחבר לשקעים של היצרן, מצבי הנהיגה ממשיכים לעבוד מהכפתורים המקוריים, ואין הודעות תקלה.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט, 4 יחידות","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["תקינה","ללא צורך ברישום"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":391,"use":["oe"],"n":9,"cars":610,"makes":["VW","AUDI","SEAT","SKODA"],"att":{"line":["Street Comfort"],"appr":["ללא צורך ברישום"],"pos":["קדמי ואחורי"]}}},
{"id":"kw-v3-daily-drive-shock-absorber-set","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v3-daily-drive-shock-absorber-set-1.jpg","assets/kw/v3-daily-drive-shock-absorber-set-2.jpg","assets/kw/v3-daily-drive-shock-absorber-set-3.jpg"],"name":"סט בולמים KW V3 Daily Drive","model":"התאמה מדויקת לפי רכב","sku":"","price":8305,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"סט בולמים חליפי עם ריבאונד וקומפרשן מתכווננים.","desc":["סט בולמים שנכנס במקום המקור, עם כיוון נפרד לריבאונד ולקומפרשן. הרכב נעשה ישיר ורגוע יותר, והנוחות נשארת.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט, 4 יחידות","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","נירוסטה / פלדה מגולוונת"],["תקינה","ללא צורך ברישום"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":391,"use":["low","oe"],"n":9,"cars":109,"makes":["MERCEDES-BENZ","PORSCHE","CHEVROLET"],"att":{"line":["Street Comfort"],"damp":["ריבאונד וקומפרשן"],"mat":["נירוסטה","פלדה מגולוונת"],"appr":["ללא צורך ברישום"],"pos":["קדמי ואחורי"]}}},
{"id":"kw-v2-daily-drive-shock-absorber-set","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/v2-daily-drive-shock-absorber-set-1.jpg","assets/kw/v2-daily-drive-shock-absorber-set-2.jpg","assets/kw/v2-daily-drive-shock-absorber-set-3.jpg"],"name":"סט בולמים KW V2 Daily Drive","model":"התאמה מדויקת לפי רכב","sku":"","price":4385,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"סט בולמים חליפי עם 16 קליקים של ריבאונד.","desc":["סט בולמים שנכנס במקום המקור ומוסיף כיוון ריבאונד ב-16 קליקים, בלי לשנות את גובה הרכב.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט, 4 יחידות","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["כיוון שיכוך","ריבאונד"],["חומר","נירוסטה / פלדה מגולוונת"],["תקינה","ללא צורך ברישום"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":391,"use":["low","oe"],"n":2,"cars":33,"makes":["VW","PORSCHE"],"att":{"line":["Street Comfort"],"damp":["ריבאונד"],"mat":["נירוסטה","פלדה מגולוונת"],"appr":["ללא צורך ברישום"],"pos":["קדמי ואחורי"]}}},
{"id":"kw-ddc-ecu-daily-drive-shock-absorber-set","cat":"suspension","brand":"KW","art":"coilover","img":["assets/kw/ddc-ecu-daily-drive-shock-absorber-set-1.jpg","assets/kw/ddc-ecu-daily-drive-shock-absorber-set-2.jpg","assets/kw/ddc-ecu-daily-drive-shock-absorber-set-3.jpg"],"name":"סט בולמים KW DDC ECU Daily Drive","model":"התאמה מדויקת לפי רכב","sku":"","price":29890,"fromPrice":false,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"שיכוך אדפטיבי לרכב שיצא מהמפעל בלעדיו, בגובה המקורי.","desc":["סט בולמים אדפטיביים עם יחידת בקרה, צמת חיווט וכפתור. שלושה מצבים (Comfort, Sport ו-Sport+) נבחרים מתוך הרכב.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["בקופסה: סט, 4 יחידות","מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","Street Comfort"],["כיוון שיכוך","ריבאונד וקומפרשן"],["חומר","נירוסטה"],["תקינה","אישור TÜV (§19.3)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":391,"use":["low","oe"],"n":2,"cars":22,"makes":["MERCEDES-BENZ"],"att":{"line":["Street Comfort"],"damp":["ריבאונד וקומפרשן"],"mat":["נירוסטה"],"appr":["אישור TÜV (§19.3)"],"pos":["קדמי ואחורי"]}}},
{"id":"kw-reiger-sp-rc-3-0-offroad-suspension","cat":"suspension","brand":"Reiger","art":"coilover","img":["assets/kw/reiger-sp-rc-3-0-offroad-suspension-1.jpg","assets/kw/reiger-sp-rc-3-0-offroad-suspension-2.jpg","assets/kw/reiger-sp-rc-3-0-offroad-suspension-3.jpg"],"name":"מתלי שטח Reiger SP-RC 3.0","model":"התאמה מדויקת לפי רכב","sku":"","price":28840,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"בולמי שטח בארבעה כיוונים, מה-DTM ומהדקאר.","desc":["ה-SP-RC 3.0 של Reiger הוא בולם שטח בארבעה כיוונים על בסיס Solid Piston. מיועד לרכבי שטח ומסעות ארוכים, עם שליטה גם על הכביש.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","On/Offroad"],["הגבהה","70/70 מ״מ / 60/40 מ״מ / 60/30 מ״מ / 50/50 מ״מ"],["כיוון שיכוך","4 כיוונים: קומפרשן ×2, ריבאונד ×2"],["חומר","אלומיניום"],["תקינה","אישור TÜV (§19.3) / ללא אישור TÜV"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":383,"use":["lift"],"n":7,"cars":39,"makes":["VW","MERCEDES-BENZ","FORD","JEEP","NISSAN","INEOS","FORD USA","ISUZU"],"att":{"line":["On/Offroad"],"damp":["4 כיוונים: קומפרשן ×2, ריבאונד ×2"],"mat":["אלומיניום"],"appr":["אישור TÜV (§19.3)","ללא אישור TÜV"],"up":["70/70 מ״מ","60/40 מ״מ","60/30 מ״מ","50/50 מ״מ","40/40 מ״מ"]}}},
{"id":"kw-reiger-mt-rc-2-5-offroad-suspension","cat":"suspension","brand":"Reiger","art":"coilover","img":["assets/kw/reiger-mt-rc-2-5-offroad-suspension-1.jpg","assets/kw/reiger-mt-rc-2-5-offroad-suspension-2.jpg","assets/kw/reiger-mt-rc-2-5-offroad-suspension-3.jpg"],"name":"מתלי שטח Reiger MT-RC 2.5","model":"התאמה מדויקת לפי רכב","sku":"","price":18375,"fromPrice":true,"installPrice":null,"install":"לפי הרכב, במוסך שלכם","warranty":"אחריות יצרן","stock":false,"fit":[],"variants":null,"short":"בולמי שטח בשלושה כיוונים עם מיכל חיצוני.","desc":["ה-MT-RC 2.5 של Reiger הוא בולם חד-צינורי בשלושה כיוונים עם מיכל חיצוני, שנבנה לשבילים מהירים ולנסיעה ארוכה ועמוסה.","לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן."],"features":["מק״ט מדויק לפי הרכב, מתוך נתוני היצרן","הוראות התקנה של היצרן","מומלץ כיוון גיאומטריה אחרי ההתקנה","מגיע בהזמנה ישירה מ-KW גרמניה"],"specs":[["סדרה","On/Offroad"],["הגבהה","50/40 מ״מ / 60/40 מ״מ / 50/50 מ״מ / 60/60 מ״מ"],["כיוון שיכוך","3 כיוונים: קומפרשן ×2, ריבאונד"],["חומר","אלומיניום"],["תקינה","אישור סוג לחלק (ABE)"],["מקור","KW automotive, גרמניה"]],"kw":{"pg":383,"use":["lift"],"n":5,"cars":34,"makes":["VW","FORD","TOYOTA","FORD USA","JEEP","LEXUS"],"att":{"line":["On/Offroad"],"damp":["3 כיוונים: קומפרשן ×2, ריבאונד"],"mat":["אלומיניום"],"appr":["אישור סוג לחלק (ABE)"],"up":["50/40 מ״מ","60/40 מ״מ","50/50 מ״מ","60/60 מ״מ"]}}}
]);
// </kw-suspension-families>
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
