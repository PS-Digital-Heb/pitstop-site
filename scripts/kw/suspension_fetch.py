# Pulls every KW "Suspension technology" product (no accessories) plus its exact car fitment into a sqlite cache.
# Usage: python3 scripts/kw/suspension_fetch.py <cache.sqlite>   (resumable; then run suspension_build.py)
# 1. groups:  getGroups per car -> how many products each car should have (count = 2 x products)
# 2. products: getProducts for one car per model, then for any car whose count is not explained yet
# 3. compat:  getCompatibleCars per product -> all car ids
# 5. percar:  getProducts for every car+group: lowering, axle loads and fitting notes differ per car for the same part number
# 4. prices:  GetProductsPriceAndAvailability in batches
import json,sys,time,gzip,sqlite3,urllib.request,urllib.parse,collections
from concurrent.futures import ThreadPoolExecutor
PGS=[160,161,162,163,293,294,361,383,384,391]
BASE='https://store.kwautomotive.de/uk/'; API=BASE+'fwd_php/couch_adapter/get.php/'
UA={'User-Agent':'Mozilla/5.0','X-Requested-With':'XMLHttpRequest','Accept-Encoding':'gzip'}; WORKERS=12
def get(path,data=None,**q):
    url=path+('?'+urllib.parse.urlencode(q) if q else '')
    for i in range(6):
        try:
            with urllib.request.urlopen(urllib.request.Request(url,data=data,headers=UA),timeout=60) as r: b=r.read(); return json.loads(gzip.decompress(b) if r.headers.get('Content-Encoding')=='gzip' else b)
        except Exception as e: err=e; time.sleep(2*(i+1))
    print('FAIL',url[-90:],err,flush=True); return None
db=sqlite3.connect(sys.argv[1]); X=db.execute
for t in ('groups(car primary key,j)','fetched(k primary key)','fam(k primary key,j)','prod(id integer primary key,fam,pg,j)','compat(id integer primary key,j)','price(id integer primary key,j)','percar(k primary key,j)'): X('create table if not exists '+t)
V=json.load(open('src/assets/vehicles.json'))
models=[[c[0] for c in cars] for mk,ms in V['makes'] for _,cars in ms]; allcars=[c for m in models for c in m]
def pmap(fn,items,label,save):
    items=list(items); t=time.time()
    with ThreadPoolExecutor(WORKERS) as ex:
        for off in range(0,len(items),600):
            part=items[off:off+600]
            for it,r in zip(part,ex.map(fn,part)):
                if r is not None: save(it,r)
            db.commit(); print(label,min(off+600,len(items)),'/',len(items),int(time.time()-t),'s',flush=True)
# 1
have={r[0] for r in X('select car from groups')}
def sg(c,r): X('insert or replace into groups values(?,?)',(c,json.dumps({str(p['id']):p['count'] for g in r for p in g['productgroups'] if p['id'] in PGS})))
pmap(lambda c:get(API+'getGroups',car_id=c,brand_filter=''),[c for c in allcars if c not in have],'groups',sg)
want={c:json.loads(j) for c,j in X('select car,j from groups')}
KEEP=lambda p:{k:p[k] for k in ('id','artikelnr','marken_name','produktgruppe_id','subgruppe_id','subgruppe_name','status')}|{'pics':[[q['id'],q['picture_type']] for q in p['pictorama']],'docs':[[d['bezeichnung'],d['link']] for d in p.get('documents') or []],'desc':p.get('description'),'att':{k:a['wert'] for k,a in p['attribute'].items() if a['wert'] not in ('',None,[]) and k not in('att_556','att_576')}}
known=collections.defaultdict(set)   # (car,pg) -> product ids
def load_compat():
    known.clear(); pg=dict(X('select id,pg from prod'))
    for i,j in X('select id,j from compat'):
        for c in json.loads(j): known[(c,str(pg[i]))].add(i)
def fetch_products(jobs):
    def save(job,r):
        c,g=job; X('insert or replace into fetched values(?)',(f'{c}|{g}',))
        for f in r:
            X('insert or ignore into fam values(?,?)',(f['group_key'],json.dumps({'name':f['group_name'],'pg':g,'pics':[q['id'] for q in f['pictorama'] or []]})))
            for p in f['products']: X('insert or ignore into prod values(?,?,?,?)',(p['id'],f['group_key'],int(g),json.dumps(KEEP(p),ensure_ascii=False)))
    pmap(lambda j:get(API+'getProducts',car_id=j[0],group_id=j[1],brand_filter=''),jobs,'products',save)
def compat(i):
    out=[];pg=1
    while True:
        r=get(API+'getCompatibleCars',product_id=i,page=pg,page_size=3000)
        if r is None: return None
        out+=[str(x['car_id']) for x in r if not x.get('problem')]
        if len(r)<3000: return out
        pg+=1
def fetch_compat():
    ids=[r[0] for r in X('select id from prod where id not in (select id from compat)')]
    pmap(compat,ids,'compat',lambda i,r:X('insert or replace into compat values(?,?)',(i,json.dumps(r))))
done=lambda:{r[0] for r in X('select k from fetched')}
rnd=0
while rnd<40:
    load_compat(); d=done(); jobs=[]
    for m in models:
        picked=set()
        for c in m:
            for g,n in want.get(c,{}).items():
                if g in picked or f'{c}|{g}' in d or len(known[(c,g)])*2>=n: continue
                picked.add(g); jobs.append((c,g))
    print('round',rnd,'jobs',len(jobs),'products',X('select count(*) from prod').fetchone()[0],flush=True)
    if not jobs: break
    fetch_products(jobs); fetch_compat(); rnd+=1
ids=[r[0] for r in X('select id from prod where id not in (select id from price)')]
def prices(b):
    r=get(BASE+'productfinder/ajax/GetProductsPriceAndAvailability',data=urllib.parse.urlencode([('idarr[]',i) for i in b]).encode()); 
    return None if r is None else {k:v for e in r for k,v in e.items()}
pmap(prices,[tuple(ids[i:i+50]) for i in range(0,len(ids),50)],'prices',lambda b,r:[X('insert or replace into price values(?,?)',(int(k),json.dumps(v))) for k,v in r.items()])
# per-car attributes, stored as the difference from the part number's base record (None = absent for this car)
base={i:json.loads(j)['att'] for i,j in X('select id,j from prod')}; d={r[0] for r in X('select k from percar')}
jobs=[(c,g) for c in allcars for g in want.get(c,{}) if f'{c}|{g}' not in d]
def percar(job):
    r=get(API+'getProducts',car_id=job[0],group_id=job[1],brand_filter='')
    if r is None: return None
    o={}
    for f in r:
        for p in f['products']:
            a=KEEP(p)['att']; b=base.get(p['id'],{}); o[p['id']]={k:a.get(k) for k in {*a,*b} if a.get(k)!=b.get(k)}
    return o
pmap(percar,jobs,'percar',lambda job,o:X('insert or replace into percar values(?,?)',('|'.join(job),json.dumps(o,ensure_ascii=False))))
print('DONE',{t:X('select count(*) from '+t).fetchone()[0] for t in('groups','fam','prod','compat','price','percar')})
