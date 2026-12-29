# Hebrew for the KW suspension import: family names/copy (family()) and attribute/notes translation (tr()).
import re
KIND={160:'coil',162:'spring',161:'spacer',163:'shock',391:'shock',293:'hls',383:'offroad'}
VAL={'Street Performance':'Street Performance','Street Comfort':'Street Comfort','Track Performance':'Track Performance','On- Offroad':'On/Offroad',
 'no':'ללא כיוון','Rebound adjustment':'ריבאונד','Rebound and compression adjustment':'ריבאונד וקומפרשן','2-way Compression, 2-way Rebound':'4 כיוונים: קומפרשן ×2, ריבאונד ×2','2-way Compression, 1-way Rebound':'3 כיוונים: קומפרשן ×2, ריבאונד',
 'electronic':'אלקטרוני','Stainless steel':'נירוסטה','Galvanised steel':'פלדה מגולוונת','Aluminium':'אלומיניום','FA: galvanized steel / RA: aluminium':'קדמי פלדה מגולוונת, אחורי אלומיניום','FR: stainless steel / RA: aluminum':'קדמי נירוסטה, אחורי אלומיניום',
 'part approval (§19.3)':'אישור TÜV (§19.3)','Parts type approval':'אישור סוג לחלק (ABE)','registration free':'ללא צורך ברישום','no (individual acceptance according to §21 needed)':'ללא אישור TÜV, נדרש אישור פרטני','without':'ללא אישור TÜV','without (according to German law not permissible)':'ללא אישור TÜV, לא לכביש ציבורי בגרמניה','Certificate (§19.2)':'תעודה (§19.2)','without parts certificate':'ללא אישור TÜV',
 'Front axle':'סרן קדמי','Rear axle':'סרן אחורי','Front axle & rear axle':'קדמי ואחורי','Left + Right':'שמאל או ימין','Left':'שמאל','Right':'ימין','rechts':'ימין','FA':'סרן קדמי','RA':'סרן אחורי','FA+RA (set)':'קדמי ואחורי, סט',
 'Multi-link rear axle (independent wheel suspension)':'מולטילינק (מתלה נפרד)','Multi-link':'מולטילינק','Twist-beam rear axle (rigid axle)':'קורת פיתול (סרן קשיח)','Strut':'מקפרסון','Damper spring separated':'קפיץ ובולם נפרדים','Fork-mounting':'חיבור מזלג','Eye mounting':'חיבור עין','Swing axle':'סרן מתנדנד',
 'yes':'כן','Piece':'יחידה אחת',
 'Sport':'ספורט','Comfort':'נוחות','Sport|Clubsport':'ספורט, קלאבספורט','Sport|Clubsport|Racetrack':'ספורט, קלאבספורט, מסלול','Comfort|Sport':'נוחות, ספורט','Trackday':'ימי מסלול','Circuit':'מסלול מירוצים','Street':'כביש','Youngtimer Trophy Group A':'Youngtimer Trophy Group A',
 'Thread/Thread':'הברגה / הברגה','Thread/no':'הברגה / ללא','no/no':'ללא','Thread/OEM air spring':'הברגה / כרית אוויר מקורית','/Grooves':'ללא / חריצים','Grooves/':'חריצים / ללא','Thread/Adapter for OEM leaf spring':'הברגה / מתאם לקפיץ עלים','Depends on the situation/Depends on the situation':'לפי הרכב'}
# general notes (KW "References") -> Hebrew; first match wins, '' = drop (catalogue trivia)
REF=[(r'^Height adjustable front and rear axles',''),(r'^Height adjustable on the front and rear',''),(r'^Front and rear height-adjustable',''),
 (r'^Dampers are adjusted by easily','כיוון הריבאונד אפשרי רק כשיש גישה לקצה העליון של מוט הבולם, תלוי במבנה הרכב'),
 (r'Deactivation kit is included','יש לנטרל את הבולמים האלקטרוניים; ערכת הנטרול כלולה'),
 (r'(shut downs? are available|shut-downs are available|electronic(al)? damper.*accessories list)','ברכב עם בולמים אלקטרוניים צריך ערכת נטרול (נמכרת בנפרד)'),
 (r'(deactivated|deactivate).*?Part-?no\.? ?(\d[\d ]+\d)',r'ברכב עם בולמים אלקטרוניים צריך ערכת נטרול, מק״ט KW \2'),(r'electronic damping control needs to be deactivated\.?$','ברכב עם בולמים אלקטרוניים יש לנטרל אותם'),
 (r'^Only for cars with a clamp diameter of (\d+) ?mm on the front',r'רק לרכב עם קוטר הידוק \1 מ״מ בסרן הקדמי'),
 (r'wheel ?spacers? (might|may) be|spacers may be','עם גלגלי המקור ייתכן שיידרשו ספייסרים'),
 (r'^(Not for|Excluding).*(electronic damp)','לא לרכב עם בולמים אלקטרוניים'),(r'^Excluding four wheel','לא לרכב עם הנעה כפולה'),(r'^Only for 4 wheel drive','רק לרכב עם הנעה כפולה'),
 (r'automatic level control, or automatic','לא לרכב עם מתלה מפלס אוטומטי, אלא אם מכוונים אותו בהתאם'),(r'^Not for vehicles with automatic self level','לא לרכב עם מתלה מפלס או מתלה אוויר'),
 (r'^(Not for vehicles with air susp|Excluding models with pneumatic|Only for vehicles without air)','לא לרכב עם מתלה אוויר'),(r'self-leveling suspension system must be deactivated','יש לנטרל את המתלה המפלס'),
 (r'only available while stocks last','חלק מהגרסאות זמינות עד גמר המלאי'),(r'^Only for vehicles which have electronic','רק לרכב עם בולמים אלקטרוניים'),(r'^Production on demand','מיוצר לפי הזמנה, זמן אספקה בתיאום'),
 (r'strut housings are being modified are only avail','בהסבת הבולמים המקוריים הגימור הוא מגולוון בלבד'),(r'parts certificate|Teilegutachten|individual approval',''),
 (r'Variant 2, hardness adjustment for front axle','ב-V2 כיוון השיכוך הקדמי אפשרי רק לפני ההתקנה'),(r'^Aluminium suspension','בולמי אלומיניום'),(r'(struts need to be sent|must be delivered) in advance','יש לשלוח מראש את הבולמים המקוריים להסבה'),
 (r'only with front axle top mount','מגיע עם תושבת עליונה קדמית בלבד'),(r'with front- and rear axle top mount','זמין עם תושבות עליונות קדמיות ואחוריות'),(r'^Only height adjustable on the front','כיוון גובה בסרן הקדמי בלבד'),
 (r'only be used in combination with shortened','מתאים רק עם בולמים מקוצרים'),(r'(consists of 2 front springs|only 2 front-axle springs)','הסט כולל שני קפיצים קדמיים בלבד'),(r'no installation manual',''),
 (r'lowering rate.*original sports? suspension','ברכב עם מתלה ספורט מקורי ההנמכה בפועל קטנה יותר'),(r'camber adjustment we recommend','לכיוון קמבר אחורי מומלץ סט זרועות מתכוונן של KW'),
 (r'^Only for cars with independent axle|^Only vehicles with IRS','רק לרכב עם מתלה אחורי נפרד'),(r'^Only .*(torsion|twist)[- ]beam (rear )?axle','רק לרכב עם קורת פיתול אחורית'),(r'variant 3: rear axle shock absorber are only','ב-V3 הבולם האחורי זמין בגרסת V2 בלבד'),
 (r'factory air spring will maintain','מאחור בולמי ספורט, וכרית האוויר המקורית נשארת'),(r'measure the diameter of the strut mounting screw','לזיהוי הבולם מודדים את קוטר בורג הבולם במפרק ההיגוי: M12 או M14'),
 (r'^Not for .*original lift system','לא לרכב עם מערכת הרמה מקורית'),(r'8- digit strut housing number','לזיהוי הבולם צריך את מספר גוף הבולם בן 8 הספרות, ולדעת אם יש ABS'),(r'rubber springseats|lowering is not like that quoted','ההנמכה בפועל משתנה לפי הרכב וגומיות הקפיץ'),
 (r'swaybar conversion|anti-sway bar must be retrofitted','בהנמכה של 40 מ״מ ומעלה ייתכן שתידרש ערכת הסבה למוט המייצב'),(r'^incl\. Top mount rear','כולל תושבת עליונה אחורית'),(r'^Not .*gas-powered','לא לרכב עם הנעת גז'),
 (r'torr?sion bar tuning','מאחור הגובה מתכוונן במוט הפיתול המקורי'),(r'right drive shaft diameter','בציר הינע ימני מעל 42 מ״מ ההנמכה המרבית קטנה ב-15 מ״מ'),(r'slight vibrations','בהנמכה עמוקה ייתכנו רעידות קלות ב-70–110 קמ״ש; במקרה כזה מקטינים את ההנמכה'),
 (r'two-part leaf spring','ברכב עם קפיץ עלים דו-חלקי צריך להחליף לקפיץ עלים חד-חלקי'),(r'^Excluding automatic gear','לא לרכב עם גיר אוטומטי'),(r'^Rear shock absorbers with fork','בולמים אחוריים עם חיבור מזלג'),(r'battery has to be modified','ברכב עם מצבר ארוך מ-278 מ״מ צריך מצבר קצר יותר'),
 (r'Camper or Westfalia','לא לגרסאות קמפר או Westfalia'),(r'^Separate Height adjuster for rear','כיוון גובה נפרד בסרן האחורי'),(r'Racing strut mounts FA \+ RA','כולל תושבות KW Racing קדמיות ואחוריות'),(r'minimum clearance of the FA indicator',''),(r'front dome bearing caps','בכיפות תושבת קדמיות בקוטר 80 מ״מ צריך חלקים חדשים')]
REF+=[(r'^only for cars with damper diameter 48,5mm','רק לרכב עם קוטר בולם 48.5 מ״מ (לא 50) בסרן הקדמי'),(r'^only for cars with damper diameter 50mm','רק לרכב עם קוטר בולם 50 מ״מ (לא 48.5) או קוטר הידוק 53 מ״מ בסרן הקדמי'),(r'^Upside down solution','בולם קדמי הפוך (Upside Down) עם מסב 40 מ״מ'),
 (r'^(Variant 4 / Variant 5 struts|V4 / V5 suspension)','בולמי V4/V5 מאלומיניום, או בשילוב עם פלדה לפי הסרן'),(r'^RA top mount for eye-eye','תושבת עליונה אחורית לבולם עם שני חיבורי עין'),(r'^Rear axle will be delivered as a strut','מאחור הקפיץ יושב על הבולם (סטרט)'),
 (r'^These spring sets can be used only with shortened','מתאים רק עם בולמים מקוצרים'),(r'damping adjustment can only made when the damper is not mounted','כיוון השיכוך אפשרי רק כשהבולם מפורק, אלא אם מתאימים את ריפוד הפנים'),(r'coilovers incl\. Knuckle','בולמים קדמיים כולל מפרק היגוי, בפלדה מגולוונת'),
 (r'^Not for vehicles with automatic trans','לא לרכב עם גיר אוטומטי'),(r'^Rear axle shock absorbers are not at?justalbe|Rear axle shocks? does not offer','לבולמים האחוריים אין כיוון שיכוך'),(r'^Only for vehicles with a strut diamter of (\d+) mm',r'רק לרכב עם קוטר בולם \1 מ״מ בסרן הקדמי'),
 (r'^Only for cars with a clamp diameter of (\d+),(\d)mm',r'רק לרכב עם קוטר הידוק \1.\2 מ״מ בסרן הקדמי'),(r'^Only for vehicles with ESP','רק לרכב עם ESP'),(r'^Rear axle height adjustment is achieved by adjusting the torsion','הגובה מאחור מתכוונן במוטות הפיתול'),(r'^Only for models with (\d+) mm strut diameter outside',r'רק לדגמים עם קוטר בולם חיצוני \1 מ״מ (אפשר למדוד על הרכב)'),
 (r'^V2 and V3 for vehicles with Xenon','ברכב עם קסנון, V2 ו-V3 מתאימים רק אם חיישן הגובה לא מקובע לכיסוי האבק האחורי'),(r'standard leaf spring has to be dismantled','יש לפרק את קפיץ העלים המקורי'),(r'^Front axle height adjustable, rear axle consists','מלפנים גובה מתכוונן, מאחור קפיצים ובולמי ספורט בהנמכה קבועה'),
 (r'^ExcludingV-Tec','לא לדגמי VTEC'),(r'^Excluding turbo charged petrol','לא למנועי טורבו בנזין'),(r'^Excluding G ?40','לא לדגמי G40'),(r'^including front axle top mounts','כולל תושבות עליונות קדמיות'),(r'^Just for vehicles with air suspension','רק לרכב עם מתלה אוויר; את הגובה מכוונים במוסך מורשה'),(r'^Rear shock absorbers with eye','בולמים אחוריים עם חיבור עין'),
 (r'^(Please replace the anti-sway|For sport suspensions kits with a lowering from 45|We recommend a special anti roll bar)','בהנמכה עמוקה מומלצת ערכת מוט מייצב, כדי לשמור מרווח מציר ההינע הימני'),(r'PASM needs to be disabled','ברכב עם PASM יש לנטרל אותו'),(r'^There is no need to install spacers','אין צורך בספייסרים מלפנים עם צמיגי המקור'),(r'^Measure the outer diameter of strut housing','יש למדוד את קוטר הבולם החיצוני: 45 או 51 מ״מ'),
 (r'^Not avlailable for','לא לגרסאות Allroad, All Terrain, Cross או חבילת דרכים משובשות'),(r'^(For vehicles with series sports suspensions please)','ברכב עם מתלה ספורט מקורי מתאים רק סט מתלים מלא'),(r'^Not for vehicles with OEM sport','לא לרכב עם מתלה ספורט מקורי'),(r'cancellation kit has to be ordered additionally','ערכת נטרול לבולמים אלקטרוניים נמכרת בנפרד'),(r'^Original FA struts are needed','נדרשים הבולמים הקדמיים המקוריים לזרוע ההיגוי'),
 (r'^Listed lowering can vary up to','ההנמכה בפועל עשויה להשתנות בעד 25 מ״מ לפי משקל הדגם'),(r'^Including quick connectors','כולל מחברים מהירים בסרן הקדמי או האחורי')]
# "For vehicles with X" style notes, applied part by part
T=[(r'electronic (damper|damping|dampening) ?control|electronic damping|elektronische Dämpferregelung|adaptive dampers','בולמים אלקטרוניים'),(r'(RA )?air suspension( on the rear axle)?( \((self-levelling|level)\))?','מתלה אוויר אחורי'),
 (r'standard sport suspension|sport suspension','מתלה ספורט מקורי'),(r'standard suspension','מתלה רגיל'),(r'(original|standard|OE|factory) lift[- ]?system( on the front axle)?|lift sytem','מערכת הרמה מקורית'),(r'(level control|self-level+ing( suspension)?)','מתלה מפלס'),
 (r'automatic or DSG gearbox|automatic or dsg gearbox','גיר אוטומטי או DSG'),(r'automatic gearbox|automatic$','גיר אוטומטי'),(r'manual gearbox','גיר ידני'),(r'DRC gear box','DRC'),(r'DSG( gearbox)?','DSG'),(r'tiptronic','Tiptronic'),(r'magnetic ride','Magnetic Ride'),
 (r'multi-link rear axle \(independent wheel suspension\)','מתלה אחורי מולטילינק'),(r'twist-beam rear axle \(rigid axle\)','קורת פיתול אחורית'),(r'(M\d+) screw at (the )?FA ?\+ RA strut','בורג \\1 בבולם הקדמי והאחורי'),(r'(M\d+) (screw|bolt) at the bottom of FA strut','בורג \\1 בתחתית הבולם הקדמי'),(r'FA (cylindrical )?clamp fitting','חיבור קדמי מהודק'),(r'FA axle bracket fitting','חיבור קדמי בתושבת'),
 (r'fork[- ]mounting( at the rear axle)?','חיבור מזלג'),(r'eye[- ]mounting( (at|on) the (rear|front) axle)?','חיבור עין'),(r'(an? )?(FA )?(outer )?(strut|damper)( outer)? diameter of (\d+) ?mm( on the front axle)?','קוטר בולם \\6 מ״מ'),(r'(\d+) mm FA strut diameter','קוטר בולם \\1 מ״מ'),
 (r'(\d)-(hole|point) mounting (at|on) the FA','חיבור קדמי \\1 נקודות'),(r'IDS ?\+ suspension','IDS+'),(r'(flexride) suspension','FlexRide'),(r'(ABC|ADS|Skyhook) suspension','\\1'),(r'short wheelbase','בסיס גלגלים קצר'),(r'double cabins?','תא כפול')]
def side(s):   # "with A and without B" remainder
    for a,b in T: s=re.sub(a,b,s,flags=re.I)
    return re.sub(r'\s+and\s+',' ו-',s).strip(' .')
FULL=[(r'^not for facelift$','לא לדגמי מתיחת פנים'),(r'^(only |only for )facelift(-?models)?$','רק לדגמי מתיחת פנים'),(r'^except facelift$','לא לדגמי מתיחת פנים'),(r'^Only for left-hand drive$','רק להגה שמאלי'),(r'^Only for right-hand drive$','רק להגה ימני'),
 (r'^(Only for )?3.?doors?( vehicles)?$','3 דלתות'),(r'^5.?doors?$','5 דלתות'),(r'^Scope of delivery includes springs for the front axle only$','הסט כולל קפיצים קדמיים בלבד'),(r'^Scope of delivery includes springs for the rear axle only$','הסט כולל קפיצים אחוריים בלבד'),
 (r'^(RA height|Height at the HA) is adjusted via standard torsion bar adjustment$','הגובה מאחור מתכוונן במוט הפיתול המקורי'),(r'^Raab coilover made by KW$','Raab, מתוצרת KW'),(r'^NOVITEC TORADO made by KW$','NOVITEC TORADO, מתוצרת KW'),(r'^Top mounts are not adjustable$','תושבות עליונות לא מתכווננות'),
 (r'^incl\. facelift$','כולל דגמי מתיחת פנים'),(r'^pre-facelift$','לפני מתיחת פנים'),(r'^with one-piece FA(-main)? spring( \(progressive spring\))?$','קפיץ קדמי מקשה אחת (פרוגרסיבי)'),(r'^with two-piece FA-spring \(racing spring\)$','קפיץ קדמי דו-חלקי (מירוץ)'),(r'^Not for (.+)$',r'לא ל-\1'),(r'^except (.+)$',r'לא ל-\1'),(r'^Not suitable for (Superb Scout)$',r'לא ל-\1'),
 (r'^Lowering rear axle (\d+)mm$',r'הנמכה אחורית \1 מ״מ'),(r'^piston rod thread size (\d+)mm$',r'הברגת מוט בולם \1 מ״מ'),(r'^brake caliper thread-distance (\d+)mm$',r'מרחק ברגי קליפר \1 מ״מ'),(r'^Strut No\. (.+?)( with ABS| without ABS)?$',r'מספר בולם \1\2'),(r'^(M\d+) (screw|bolt) at the bottom of FA strut$',r'בורג \1 בתחתית הבולם הקדמי'),
 (r'^(.*)chassis (no\.|number) (up to )?.*?(\*[\w* ]+|8D\*X ?\d+|\d{3} ?\d{3})$',None),(r'^Only for models built between (\S+) and (\S+)$',r'רק לייצור \1–\2'),(r'^Mod\. (\d+)$',r'דגם \1'),(r'^without parts certificate$',''),(r'^(without|with) cancellation kit for electronic damper control$',None),(r'^Race tuning$','כיול מירוץ'),(r'^Street tuning$','כיול כביש'),
 (r'^(EU Model)$','דגם אירופי'),(r'^China version$','גרסת סין'),(r'^Only for long version (.+)$',r'רק לגרסה הארוכה \1'),(r'^only Caddy Maxi$','רק ל-Caddy Maxi'),(r'^Only for 7-seater$|^For 7-seater vehicles$','7 מקומות'),(r'^Inox-Line struts$','בולמי נירוסטה'),(r'^(only|only for) (GT-R|GT-T|EVO models|F Model|G Model)$',r'רק ל-\2')]
def note(s):
    s=re.sub(r'\s+',' ',s.replace('""','"')).strip()
    parts=[p for p in re.split(r'\s*\|\s*',s) if p]
    if len(parts)>1: return ', '.join(x for x in map(note,parts) if x)
    m=re.match(r'^(\d) ?doors - (.+)$',s,re.I)
    if m: return f'{m[1]} דלתות, '+note(m[2])
    if re.match(r'^not? .*AMG models$',s,re.I): return 'לא לדגמי AMG'
    m=re.search(r'chassis (?:no\.|number) ?(up to|from)? ?(\S.*)$',s)
    if m and not re.search('and up to',s):
        frm='from' in s.lower(); return ('ממספר שלדה ' if frm else 'עד מספר שלדה ')+re.sub('^(up to|from) ','',m[2])
    if s.endswith('with cancellation kit for electronic damper control') or s.startswith('without cancellation kit'): return ('כולל' if s.startswith('with ') else 'ללא')+' ערכת נטרול לבולמים אלקטרוניים'
    m=re.match(r'^(?P<o>only )?(?:incl\. )?(?:for )?(?:(?:the )?(?:vehicles?|cars|models)(?: (?=with))?)?\s*(?P<w>with and without|without and with|with|without|incl\.) (?P<x>.+)$',s,re.I)
    if m:
        w={'with':'עם','without':'בלי','incl.':'כולל'}.get(m['w'].lower(),'עם או בלי'); x=m['x']; mm=re.match(r'^(.+?) and without (.+)$',x)
        body=(side(mm[1])+' ובלי '+side(mm[2])) if mm else side(x)
        he=('רק ' if m['o'] else '')+f'לרכב {w} {body}'
        if not re.search(r'\b(?!DSG|PASM|DCC|PDCC|IDS|AIRMATIC|ABS|ABC|ADS|Tiptronic|Magnetic|Ride|FlexRide|Drive|Select|Plus|Pro|Skyhook|SEMI|ARS|Technics|DRC|EDC|PCCB)[A-Za-z]{3,}',he): return he
        return s
    m=re.match(r'^Not for vehicles with (.+)$',s,re.I)
    if m: return 'לא לרכב עם '+side(m[1])
    for a,b in FULL:
        if b is not None and re.search(a,s,re.I): return re.sub(a,b,s,flags=re.I).replace(' with ABS',', עם ABS').replace(' without ABS',', ללא ABS')
    return s
def ref(s):
    for a,b in REF:
        m=re.search(a,s,re.I)
        if m: return m.expand(b) if b else ''
    return s
DEL=[(r'^set front axle\+rear axle','Set FA+RA'),(r'^Set - ','Set '),(r'\b(with|w\.) height adjustment|springs w\. height adjustment','with height adjustment')]
def delivery(s):
    if s in VAL: return VAL[s]
    if re.match(r'^Front and rear height',s): return 'קפיצים מתכווננים ובולמים, קדמי ואחורי'
    if 'Variant 1 inox' in s: return 'סט V1 נירוסטה, כולל ערכת נטרול לבולמים אלקטרוניים'
    k=re.search(r'(cancellation kit|deactivation kit|decommissioning)',s,re.I); no='w/out cancel' in s
    for a,b in DEL: s=re.sub(a,b,s,flags=re.I)
    o=[]
    if re.search(r'FA ?\+ ?RA\)? coilover struts|FA \+ RA coilover',s) or re.search(r'FA coilover struts( incl\. top mounts)? \+ RA coilover',s): o.append('סט קויל-אובר קדמי ואחורי')
    elif 'FA coilover struts' in s:
        o.append('בולמים מתכווננים מלפנים')
        if 'RA springs with height' in s: o.append('קפיצים מתכווננים ובולמים מאחור')
        elif 'RA springs' in s: o.append('קפיצים ובולמים מאחור')
        elif re.search('RA (sport )?dampers',s): o.append('בולמים מאחור')
        elif 'RA=OEM' in s: o.append('מאחור נשאר המקור')
    elif re.search(r'FR \+ RR dampers',s): o.append('בולמים וקפיצים מתכווננים, קדמי ואחורי')
    elif re.search(r'FA ?\+ ?RA',s): o.append('סט קדמי ואחורי'+(' (4 יחידות)' if re.search(r'4 ?pcs',s) else ''))
    elif re.search(r'\(4 Pieces\)',s): o.append('סט, 4 יחידות')
    elif re.search(r'\bFA\b',s): o.append('סט קדמי'+(' (2 יחידות)' if '2' in s and 'pcs' in s else ''))
    elif re.search(r'\bRA\b',s): o.append('סט אחורי'+(' (2 יחידות)' if 'pcs' in s else ''))
    else: return s
    if 'conversion' in s and 'strut' in s: o.append('בהסבת הבולמים המקוריים')
    if re.search('KW spindles',s): o.append('כולל מפרקי היגוי של KW')
    if re.search('top mounts',s): o.append('כולל תושבות עליונות')
    if 'control unit' in s: o.append('כולל יחידת בקרה')
    m=re.search(r'HLS (\d)',s)
    if m: o.append(f'כולל HLS {m[1]}')
    if re.search('lowering springs',s): o.append('כולל קפיצי הנמכה')
    if 'springs for KW coilover' in s: o.append('כולל קפיצים לסט KW')
    if k: o.append('ללא ערכת נטרול לבולמים אלקטרוניים' if no else 'כולל ערכת נטרול לבולמים אלקטרוניים')
    return ', '.join(o)
# ---- families ----
S={ # series key (regex on the English name) -> (short, paragraph)
 r'V1 Coilover|^KW Coilover':('גובה מתכוונן ושיכוך שכויל במפעל. הכניסה לעולם ה-KW.','ה-V1 הוא סט הכניסה של KW: הגובה מתכוונן ברציפות, והשיכוך מכויל מראש במפעל לדגם שלכם. גופי הבולמים מנירוסטה, כך שגם אחרי שנים של חורף הברגת הגובה ממשיכה להסתובב.'),
 r'V2 Comfort':('הנמכה עדינה וכיול שמתחיל מנוחות, עם כיוון ריבאונד.','ה-V2 Comfort מיועד למי שהמתלה המקורי קשה לו מדי. ההנמכה מתונה, הכיול רך יותר, ואפשר לכוונן את הריבאונד לפי הכביש והעומס.'),
 r'V2 Coilover':('גובה מתכוונן ו-16 קליקים של ריבאונד.','ה-V2 מוסיף לגובה המתכוונן גם כיוון ריבאונד ב-16 קליקים. כך בוחרים לבד אם הרכב יהיה רגוע יותר ליומיום או הדוק יותר בסיבובים.'),
 r'V3 Clubsport':('הסט לימי מסלול שנשאר חוקי לכביש: ריבאונד וקומפרשן בנפרד.','ה-V3 Clubsport מביא טכנולוגיית מירוצים של KW לרכב שמגיע למסלול על הגלגלים. הריבאונד והקומפרשן מתכווננים בנפרד, והכיול פותח על הנורדשלייפה.'),
 r'V3 Racing':('כניסה לקו המירוצים של KW, לימי מסלול ולמירוצים בלבד.','ה-V3 Racing מפותח לשימוש במסלול בלבד. הריבאונד והקומפרשן במהירות נמוכה מתכווננים בנפרד, והסט מגיע ללא אישור לכביש.'),
 r'V3 Leveling':('מחליף את מתלה המקור בלי להנמיך, עם שיכוך V3 וכיוון גובה.','ה-V3 Leveling הוא סט מלא להחלפת מתלה עייף: הרכב נשאר בגובה קרוב למקור, אפשר ליישר אותו בין מלפנים לאחור, והבולמים הם של סדרת V3 עם ריבאונד וקומפרשן נפרדים.'),
 r'V3 Safari':('הגבהה מתונה במקום הנמכה, למי שיורד מהאספלט.','סט Safari Style הולך הפוך מהרגיל: הוא מגביה את הרכב בעד 30 מ״מ ונותן לו מרווח גחון ומראה שטח, בלי לוותר על כיוון ריבאונד וקומפרשן.'),
 r'^KW V3 Coilover':('ריבאונד וקומפרשן בכיוון נפרד. הסט שכל השאר נמדדים מולו.','ה-V3 הוא הסט המוכר ביותר של KW לנהגים שעוברים בין כביש למסלול. הריבאונד והקומפרשן מתכווננים בנפרד, ומתחילים מכיול בסיס שנבדק על מתקן 7 הבוכנות של KW ועל הנורדשלייפה.'),
 r'V4 Clubsport':('שליטה מלאה למסלול, ועדיין חוקי לכביש.','ה-V4 Clubsport נולד בנורדשלייפה ונבנה לרכב מסלול שנוסע גם בכביש. הקומפרשן מתכוונן בנפרד למהירות נמוכה וגבוהה, לצד הריבאונד.'),
 r'^KW V4 Coilover':('שלושה כיוונים לרכבי על: קומפרשן איטי ומהיר, וריבאונד.','ה-V4 מיועד לרכבי על. שלושה כיוונים נפרדים (קומפרשן במהירות נמוכה, קומפרשן במהירות גבוהה וריבאונד) נותנים שליטה מדויקת, על בסיס טכנולוגיית מירוצי הסיבולת של KW.'),
 r'V5 Clubsport':('ארבעה כיוונים ו-Solid Piston לרכב על סמי-סליק.','ה-V5 Clubsport הוא סט ארבעה כיוונים בטכנולוגיית Solid Piston מה-GT3, עם תושבות יוניבול, לרכב שנוסע על צמיגי סמי-סליק בכביש ובמסלול.'),
 r'^KW V5 .*Coilover':('טכנולוגיית Solid Piston: שיכוך שמגיב גם לתנועה הקטנה ביותר.','ה-V5 בנוי על טכנולוגיית Solid Piston של KW עם שסתומים מודולריים. הבולם מגיב בלי השהיה גם לתנועות היגוי קטנות, ולכן הוא מיועד לרכבי ספורט ורכבי על.'),
 r'Racing':('סט מירוצים של KW, למסלול בלבד.','סט מירוצים ממחלקת המוטורספורט של KW, לשימוש במסלול בלבד. אנחנו מלווים את הבחירה בקצב הקפיצים ובכיול ההתחלתי לפי הרכב והצמיגים.'),
 r'DDC - Plug':('מתלה אדפטיבי שמתחבר לכפתורי הרכב המקוריים.','ה-DDC Plug & Play מחליף מתלה אדפטיבי מקורי ומתחבר לשקעים של היצרן. מצבי הנהיגה נשארים בכפתורים המקוריים, ואתם מקבלים גובה מתכוונן וגוף נירוסטה, בלי לגעת בחיווט.'),
 r'DDC - ECU':('מתלה אדפטיבי עם יחידת בקרה ואפליקציה, גם לרכב בלי בולמים אלקטרוניים.','ה-DDC ECU מוסיף שיכוך אדפטיבי גם לרכב שיצא מהמפעל בלעדיו. יחידת בקרה של KW מחליפה בין מצבי שיכוך בלחיצת כפתור, ואפשר לשלוט בה גם מהאפליקציה.'),
 r'^ST XTA plus 3':('תושבות קמבר מתכווננות עם ריבאונד וקומפרשן.','ה-XTA plus 3 הוא הדגם הבכיר של ST: ריבאונד וקומפרשן מתכווננים, תושבות עליונות כלולות, וגובה מתכוונן לפי הרכב.'),
 r'^ST XTA':('גובה וריבאונד מתכווננים, תושבות עליונות כלולות.','ה-XTA הוא ה-XA עם תושבות עליונות כלולות. הוא מתאים למי שרוצה לכוון קמבר ולהגיע מוכן ליום מסלול ראשון.'),
 r'^ST XA':('גובה מתכוונן וכיוון ריבאונד, במחיר נגיש.','ה-XA של ST משתמש בטכנולוגיית השיכוך של KW. כיוון הריבאונד נעשה בקצה העליון של מוט הבולם, כך שאפשר לעבור במהירות בין נוחות לנהיגה ספורטיבית.'),
 r'^ST X ':('גובה מתכוונן ושיכוך קבוע. הנמכה נכונה בלי לקרוע את הכיס.','ה-ST X הוא קויל-אובר עם שיכוך קבוע שכויל לרכב. בוחרים את הגובה, מהנמכה עדינה ועד נמוך מאוד, והשאר כבר מכויל.'),
 r'^ap ap Coil':('סט קויל-אובר ישר לעניין: מראה נמוך ושיכוך מאוזן.','הסט של AP נותן הנמכה מתכווננת ושיכוך קבוע שמאוזן בין ספורט לנוחות, במחיר הנמוך ביותר בין מותגי הקבוצה.'),
 r'height-adjustable':('כיוון גובה מלא, עם הבולמים המקוריים.','קפיצים מתכווננים נותנים כיוון גובה כמו בקויל-אובר, אבל הבולמים המקוריים נשארים, כולל מערכת שיכוך אלקטרונית אם יש. כל ערכה כוללת תושבות קפיץ מתאימות לדגם.'),
 r'Springs$':('הנמכה מתואמת לבולמי המקור.','קפיצי הנמכה שתוכננו לדגם שלכם: מרכז הכובד יורד, ההיגוי מתחדד והרכב נראה כמו שהוא צריך. ברוב הדגמים הם עובדים עם הבולמים המקוריים.'),
 r'Sport suspension$':('קפיצים ובולמים שכוילו יחד, עם הנמכה קבועה.','מתלה ספורטיבי מלא: בולמים בשיכוך קבוע עם קפיצי הנמכה שכוילו בשבילם. מתאים למי שרוצה להחליף הכול פעם אחת, בלי להתעסק בכיוונים.'),
 r'Spring distance':('מחזירה גובה לרכב עמוס או גורר.','ערכת ההגבהה יושבת על הקפיצים המקוריים ומרימה את הסרן הקדמי או האחורי. פתרון טוב לעומס קבוע, לגרירה או למי שצריך עוד מרווח גחון.'),
 r'Sport damper':('בולם ספורטיבי בשיכוך קבוע, מתאים לקפיצי הנמכה.','בולם דו-צינורי עם מוט מקוצר ושיכוך קבוע. החלפה טבעית לבולמי המקור אחרי שהותקנו קפיצי הנמכה. הבולם נמכר ביחידה, מחליפים תמיד בזוג.'),
 r'V1 Daily Drive':('בולם תחליפי למקור עם טכנולוגיית השסתומים של KW.','ה-Daily Drive V1 הוא בולם חליפי לרכב, לא קויל-אובר: הוא נכנס במקום המקורי, עובד עם הקפיצים הקיימים ומחזיר לרכב יציבות ונסיעה מאוזנת.'),
 r'V2 Daily Drive':('סט בולמים חליפי עם 16 קליקים של ריבאונד.','סט בולמים שנכנס במקום המקור ומוסיף כיוון ריבאונד ב-16 קליקים, בלי לשנות את גובה הרכב.'),
 r'V3 Daily Drive':('סט בולמים חליפי עם ריבאונד וקומפרשן מתכווננים.','סט בולמים שנכנס במקום המקור, עם כיוון נפרד לריבאונד ולקומפרשן. הרכב נעשה ישיר ורגוע יותר, והנוחות נשארת.'),
 r'DDC ECU Daily Drive':('שיכוך אדפטיבי לרכב שיצא מהמפעל בלעדיו, בגובה המקורי.','סט בולמים אדפטיביים עם יחידת בקרה, צמת חיווט וכפתור. שלושה מצבים (Comfort, Sport ו-Sport+) נבחרים מתוך הרכב.'),
 r'DDC Daily Drive':('תחליף לבולמים אלקטרוניים מקוריים, מתחבר לשקעים של היצרן.','בולם DDC שמחליף בולם אלקטרוני מקורי. הוא מתחבר לשקעים של היצרן, מצבי הנהיגה ממשיכים לעבוד מהכפתורים המקוריים, ואין הודעות תקלה.'),
 r'Coilover kit':('סט קויל-אובר עם מערכת הרמה הידראולית מובנית.','הסט משלב מתלי כיוונון של KW עם מערכת HLS: נוסעים נמוך, ובלחיצת כפתור הרכב עולה תוך שניות כדי לעבור רמפה או פס האטה.'),
 r'HLS':('מרימה את הרכב בלחיצת כפתור, לפני כל רמפה.','מערכת ההרמה ההידראולית מרימה את הרכב תוך שניות, בסרן הקדמי או בשני הסרנים לפי הגרסה, בעד 45 מ״מ. כך הספוילר ותחתית הרכב נשארים שלמים.'),
 r'Reiger SP-RC':('בולמי שטח בארבעה כיוונים, מה-DTM ומהדקאר.','ה-SP-RC 3.0 של Reiger הוא בולם שטח בארבעה כיוונים על בסיס Solid Piston. מיועד לרכבי שטח ומסעות ארוכים, עם שליטה גם על הכביש.'),
 r'Reiger MT-RC':('בולמי שטח בשלושה כיוונים עם מיכל חיצוני.','ה-MT-RC 2.5 של Reiger הוא בולם חד-צינורי בשלושה כיוונים עם מיכל חיצוני, שנבנה לשבילים מהירים ולנסיעה ארוכה ועמוסה.')}
ORDER=['V2 Comfort','V3 Clubsport','V3 Racing','V3 Leveling','V3 Safari','V4 Clubsport','V5 Clubsport','DDC ECU Daily','DDC Daily','Daily Drive','Coilover kit','HLS']
def clean(name):  # "ST Springs 30/30" -> "ST Springs"
    return re.sub(r'\s+((FA|RA)\s*)?(ca\.? ?)?[-\d.][-\d./, ca]*( ?mm)?$','',re.sub(r'\s+',' ',name)).strip()
def family(n,pg):
    ax=' לסרן קדמי' if n.endswith('Front axle') else ' לסרן אחורי' if n.endswith('Rear axle') else ''
    b='AP' if n.startswith('ap ') else n.split()[0]
    m=re.match(r'^KW HLS (\d) Coilover kit (.+?) w\. HLS',n)
    if m: name=f'מתלי כיוונון KW {m[2]} עם HLS {m[1]}'
    elif re.match(r'^KW HLS (\d) f\.',n):
        name=f"מערכת הרמה KW HLS {n[7]} "+('לבולמי KW ולבולמי מקור' if 'KW and OEM' in n else 'לבולמי KW' if 'KW damper' in n else 'לבולמי מקור')
    elif 'height-adjustable' in n: name=f'קפיצים מתכווננים {b}'
    elif n.endswith('Springs'): name=f'קפיצי הנמכה {b}'
    elif n.endswith('Sport suspension'): name=f'מתלה ספורטיבי {b}'
    elif 'Spring distance' in n: name=f'ערכת הגבהה לקפיצים {b}'
    elif 'Sport damper' in n: name=f'בולם ספורט {b}'+ax
    elif 'Daily Drive' in n: name=('סט בולמים ' if n.endswith('set') else 'בולם ')+re.sub(r' Shock absorber.*','',n)+ax
    elif 'Offroad' in n: name='מתלי שטח '+n.replace(' Offroad suspension','')
    elif 'Damper kit' in n: name='ערכת בולמים KW V3 Racing'
    elif n=='ap ap Coilover suspension': name='מתלי כיוונון AP'
    else: name='מתלי כיוונון '+re.sub(r' (Coilover s|S)uspension$','',n).replace('DDC - ','DDC ')
    keys=sorted(S,key=lambda k:0 if any(o in k for o in ORDER) else 1)
    if 'Coilover kit' in n: keys=[r'Coilover kit']
    for k in keys:
        if re.search(k,n): return b,name,*S[k]
    raise SystemExit('no copy for family '+n)
