# Builds the KW suspension catalogue from the cache made by suspension_fetch.py. Run from the repo root:
#   python3 scripts/kw/suspension_build.py <cache.sqlite>
# Writes: the <kw-suspension-families> block of src/assets/data.js (one product per family),
#         src/assets/kw/fit/<make>.json (exact part numbers, prices and attributes per car id), family photos in src/assets/kw/.
import json,sys,os,re,math,sqlite3,collections,shutil,unicodedata,urllib.request
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from suspension_he import VAL,KIND,note,ref,delivery,clean,family
RATE=4.4; VAT_IL=1.18      # GBP -> ILS assumption, Israeli VAT (same rule as accessories.py)
DATA='src/assets/data.js'; IMG='src/assets/kw'; FIT=IMG+'/fit'
ils=lambda gbp: int(math.ceil(round(gbp*RATE*VAT_IL,4)/5.0)*5)
slug=lambda s: re.sub(r'[^a-z0-9]+','-',''.join(c for c in unicodedata.normalize('NFD',s.lower()) if not unicodedata.combining(c))).strip('-')
db=sqlite3.connect('file:'+sys.argv[1]+'?mode=ro',uri=True); X=db.execute
famraw={k:json.loads(j) for k,j in X('select k,j from fam')}
price={i:json.loads(j) for i,j in X('select id,j from price')}
percar=collections.defaultdict(dict)   # part id -> {car: attribute diff}
for k,j in X('select k,j from percar'):
    for i,d in json.loads(j).items():
        percar[int(i)][k.split('|')[0]]=d
compat={i:json.loads(j) for i,j in X('select id,j from compat')}
USE={'Lowering':'low','Serial replacement':'oe','Lifting':'lift','Racing':'race'}
val=lambda v: VAL.get(v,v)
nice=lambda s: re.sub(r'\s+',' ',str(s)).strip()
untranslated=collections.Counter()
def axle(s): return re.sub(r'(?<![\d])-(\d+)',r'עד \1',s)   # '-1120/926-1090' -> 'עד 1120/926-1090'
def attrs(p,diff={}):
    a={k:v for k,v in {**p['att'],**diff}.items() if v is not None}; g=lambda k: nice(a.get('att_'+k,'')) if not isinstance(a.get('att_'+k),list) else ''
    o={}
    def put(k,v):
        if v and v.strip(' /'): o[k]=v
    put('use','|'.join(USE[u] for u in g('567').split('|') if u in USE)); put('line',val(g('479')))
    put('low',g('394').replace('.',',') if g('394')!='/' else '')
    up=g('193').replace('mm','').strip(); up=up and up+' מ״מ'
    if not up: up=(g('562') or g('553')); up=up and up+' מ״מ'
    put('up',up)
    m=re.match(r'FA (\S+) and (\S+) / RA (\S+) and (\S+)',g('494'))
    if m: put('lvl',f'\u2066{m[1]}…{m[2]} / {m[3]}…{m[4]}\u2069 מ״מ')
    pos=g('167') or g('119'); put('pos',val(pos)); 
    if g('167') and g('119') and p['produktgruppe_id']==163: o['pos']=val(g('167'))+', '+val(g('119'))
    damp=g('8') if g('8')!='no' or not g('164') or g('164')=='no' else g('164'); put('damp',val(damp)); put('mat',val(g('18'))); put('appr',val(g('12')))
    put('ver',g('130') if g('130') not in('ap','height-adjustable springs','Lowering springs') else '')
    put('edc',{'yes':'כן','no':'לא'}.get(g('427'),'')); put('dia',g('426') or re.sub(' ?mm','',g('346'))); put('rear',val(g('428')))
    put('ax',axle(g('395')).replace('/',' / ') if g('395')!='/' else ''); put('yr',g('3')); put('set',val(g('389'))); put('adj',val(g('396'))); put('del',delivery(g('19')))
    for k,s in(('note','429'),('cnote','430')):
        t=note(g(s)) if g(s) else ''; put(k,t)
        if t and t==g(s): untranslated[t]+=1
    refs=[]
    for x in (a.get('att_9') or []):
        t=ref(nice(x['text']))
        if t and t==nice(x['text']): untranslated['REF '+t]+=1
        if t and t not in refs: refs.append(t)
    put('ref','\n'.join(refs))
    return o
_memo={}
def carattrs(p,car):   # attributes of a part number on one car
    d=percar[p['id']].get(car)
    if d is None: miss[p['id'],car]+=1; d={}
    key=(p['id'],json.dumps(d,sort_keys=True))
    if key not in _memo: _memo[key]=attrs(p['p'],d)
    return key,_memo[key]
miss=collections.Counter()
prods=[];skipped=collections.Counter()
for i,f,pg,j in X('select id,fam,pg,j from prod order by id').fetchall():
    p=json.loads(j); pr=price.get(i); pr=pr if isinstance(pr,dict) else {}
    try: ex=float(pr.get('price_excl_tax') or 0)
    except ValueError: ex=0
    if ex<=0: skipped['no price']+=1; continue
    if not compat.get(i): skipped['no cars']+=1; continue
    P=({'id':i,'fam':clean(famraw[f]['name']),'pg':pg,'sku':p['artikelnr'],'price':ils(ex),'cars':compat[i],'pics':[q for q in famraw[f]['pics']],'p':p})
    prods.append(P); P['by']={c:carattrs(P,c) for c in P['cars']}; P['alls']=list({k:a for k,a in P['by'].values()}.values()); P['a']=P['alls'][0]
print(len(prods),'part numbers; skipped',dict(skipped))
fams=collections.OrderedDict()
for p in prods: fams.setdefault((p['pg'],p['fam']),[]).append(p)
V=json.load(open('src/assets/vehicles.json')); car2make={c[0]:mk for mk,ms in V['makes'] for _,cars in ms for c in cars}
POP=['VW','AUDI','BMW','MERCEDES-BENZ','PORSCHE','SEAT','CUPRA','SKODA','MINI','FORD','TOYOTA','HYUNDAI','KIA','HONDA','MAZDA','RENAULT','OPEL','VOLVO','TESLA','FERRARI','LAMBORGHINI']
def trim(b,f):
    from PIL import Image, ImageChops
    import io
    im=Image.open(io.BytesIO(b)).convert('RGB'); d=ImageChops.difference(im,Image.new('RGB',im.size,(255,255,255))).convert('L').point(lambda x:255 if x>18 else 0); box=d.getbbox()
    if box:
        c=im.crop(box); w,h=c.size; W=int(max(w,h*4/3)*1.06); H=int(W*3/4); im=Image.new('RGB',(W,H),(255,255,255)); im.paste(c,((W-w)//2,(H-h)//2))
    im.thumbnail((640,640),Image.LANCZOS); im.save(f,quality=84,optimize=True)
def fetch(job):
    pid,f=job
    if os.path.exists(f): return True
    try: trim(urllib.request.urlopen('https://pictorama-resized.s3.eu-central-1.amazonaws.com/560/'+urllib.request.quote(pid),timeout=60).read(),f); return True
    except Exception as e: print('IMG FAIL',pid,e); return False
out=[];fid={};jobs=[];pop={}
for (pg,n),ps in fams.items():
    brand,name,short,para=family(n,pg); fs='kw-'+re.sub('^kw-','',slug(n)); assert fs not in fid.values(),fs; fid[(pg,n)]=fs
    c=collections.Counter(q[0] for p in ps for q in p['p']['pics'] if q[1]==1); best=max(ps,key=lambda p:(sum(1 for q in p['p']['pics'] if q[1]==1),len(p['cars'])))
    pics=[q[0] for q in best['p']['pics'] if q[1]==1][:3] or [q[0] for q in best['p']['pics']][:1]
    imgs=[(x,f'{IMG}/{fs[3:]}-{k+1}.jpg') for k,x in enumerate(pics)]; jobs+=imgs
    cars={x for p in ps for x in p['cars'] if x in car2make}; mk=collections.Counter(car2make[x] for x in cars); pop[fs]=len(cars)
    att={}
    for k in('line','damp','mat','appr','pos','up'):
        v=[x for x,_ in collections.Counter(p['a'][k] for p in ps if k in p['a']).most_common()]
        if v: att[k]=v
    use=[u for u in('low','oe','lift','race') if any(u in p['a'].get('use','').split('|') for p in ps)]
    rng=lambda k,i:[int(y) for p in ps for a in p['alls'] for y in re.findall(r'\d+',(a.get(k,'').split('/')+[''])[i])]
    f1,r1=rng('low',0),rng('low',1)
    specs=[['סדרה',', '.join(att['line'])]] if 'line' in att else []
    if f1: specs.append(['הנמכה קדמית (כל הדגמים)',f'{min(f1)}–{max(f1)} מ״מ'])
    if r1: specs.append(['הנמכה אחורית (כל הדגמים)',f'{min(r1)}–{max(r1)} מ״מ'])
    for k,t in(('up','הגבהה'),('damp','כיוון שיכוך'),('mat','חומר'),('appr','תקינה')):
        if k in att: specs.append([t,' / '.join(att[k][:4])])
    specs.append(['מקור','KW automotive, גרמניה'])
    dels=[x for x,_ in collections.Counter(p['a'].get('del','') for p in ps).most_common(1)]
    pair=KIND[pg]=='shock' and not n.endswith('set')
    feats=[x for x in[dels[0] and 'בקופסה: '+dels[0],'מק״ט מדויק לפי הרכב, מתוך נתוני היצרן','הוראות התקנה של היצרן','נמכר ביחידה, מחליפים בזוג' if pair else 'מומלץ כיוון גיאומטריה אחרי ההתקנה','מגיע בהזמנה ישירה מ-KW גרמניה'] if x]
    out.append({'id':fs,'cat':'suspension','brand':brand,'art':'coilover-st' if brand=='ST' else 'coilover','img':[f[len('src/'):] for _,f in imgs],'name':name,'model':'התאמה מדויקת לפי רכב','sku':'','price':min(p['price'] for p in ps),'fromPrice':min(p['price'] for p in ps)!=max(p['price'] for p in ps),
      'installPrice':None,'install':'לפי הרכב, במוסך שלכם','warranty':'אחריות יצרן','stock':False,'fit':[],'variants':None,'short':short,
      'desc':[para,'לכל רכב יש מק״ט משלו. בחרו רכב, והעמוד יציג את הגרסאות שמתאימות לו עם המחיר, ההנמכה והערות ההתקנה של היצרן.'],'features':feats,'specs':specs,
      'kw':{'pg':pg,'use':use,'n':len(ps),'cars':len(cars),'makes':sorted(mk,key=lambda m:(POP.index(m) if m in POP else 99,-mk[m]))[:24],'att':att}})
RANK={'coil':0,'spring':1,'hls':3,'shock':4,'spacer':2,'offroad':5}
out.sort(key=lambda p:(RANK[KIND[p['kw']['pg']]],-pop[p['id']]))
os.makedirs(IMG,exist_ok=True)
with ThreadPoolExecutor(8) as ex: ok=dict(zip([f for _,f in jobs],ex.map(fetch,jobs)))
for p in out: p['img']=[f for f in p['img'] if ok['src/'+f]]
# ---- fitment shards
shutil.rmtree(FIT,ignore_errors=True); os.makedirs(FIT)
order={p['id']:i for i,p in enumerate(out)}
bymake=collections.defaultdict(lambda: collections.defaultdict(list)); lost=0
for p in sorted(prods,key=lambda p:(order[fid[(p['pg'],p['fam'])]],p['price'])):
    for c in p['cars']:
        if c in car2make: bymake[car2make[c]][c].append(p)
        else: lost+=1
tot=0
for mk,cars in bymake.items():
    t=[];ti={};f=[];s=[];si={};cc={}
    def T(x):
        if x not in ti: ti[x]=len(t); t.append(x)
        return ti[x]
    for c,ps in cars.items():
        l=[]
        for p in ps:
            key,a=p['by'][c]
            if key not in si:
                fk=fid[(p['pg'],p['fam'])]
                if fk not in f: f.append(fk)
                si[key]=len(s); s.append([p['sku'],f.index(fk),p['price'],{k:T(v) for k,v in a.items()}])
            l.append(si[key])
        cc[c]=l
    fn=f'{FIT}/{slug(mk)}.json'; assert not os.path.exists(fn),fn
    b=json.dumps({'t':t,'f':f,'s':s,'c':cc},ensure_ascii=False,separators=(',',':')); open(fn,'w').write(b); tot+=len(b.encode())
js='// <kw-suspension-families> generated by scripts/kw/suspension_build.py from the KW store (Suspension technology, no accessories). Do not edit by hand.\n'
js+=f'// Prices: KW UK price excl. VAT x {RATE} GBP->ILS x 1.18 Israeli VAT, rounded up to 5 shekels. Part numbers per car: assets/kw/fit/<make>.json\n'
js+='P.push(...[\n'+',\n'.join(json.dumps(p,ensure_ascii=False,separators=(',',':')) for p in out)+'\n]);\n// </kw-suspension-families>\n'
s=open(DATA).read(); a=s.find('// <kw-suspension-families>'); e='// </kw-suspension-families>\n'
acc=s.find('// <kw-suspension-accessories>')
s=s[:a]+js+s[s.find(e)+len(e):] if a>=0 else s[:acc]+js+s[acc:]
open(DATA,'w').write(s)
print(len(out),'families',len(js.encode())//1024,'KB in data.js;',len(bymake),'makes',tot//1024,'KB fit;',sum(len(c) for c in bymake.values()),'cars;',lost,'links to cars missing from vehicles.json;',sum(ok.values()),'images')
print('car links without per-car record:',len(miss))
print('untranslated notes:',len(untranslated),sum(untranslated.values()))
if '-v' in sys.argv: [print('  ',n,x[:200]) for x,n in untranslated.most_common(90)]
