import json,re,sys
raw=json.load(open(sys.argv[2] if len(sys.argv)>2 else 'raw.json'))
RULES=[
 ('VW', r'^GOLF VIII( Estate)? ', r'TSI R 4motion', 'vw-golfr'),
 ('VW', r'^GOLF VIII( Estate)? ', r'^2\.0 GTI - (180|195)kW', 'vw-gti'),
 ('VW', r'^GOLF VIII( Estate)? ', r'GTI Clubsport', 'vw-gti-cs'),
 ('VW', r'^GOLF VII( Estate)? ', r'^2\.0 R 4motion - (213|221|228)kW', 'vw-golfr-mk75'),
 ('AUDI', r'^A3 (Sportback|Saloon) \(GY\)', r'^S3 ', 'audi-s3'),
 ('AUDI', r'^A3 (Sportback|Saloon) \(GY\)', r'^RS3 ', 'audi-rs3'),
 ('CUPRA', r'^FORMENTOR', r'2\.0 TSI 4Drive - 228kW', 'cupra-vz'),
 ('CUPRA', r'^FORMENTOR', r'VZ5', 'cupra-vz5'),
 ('SKODA', r'^OCTAVIA IV( Combi)? ', r'^2\.0 TSI RS - (180|195)kW', 'skoda-rs'),
 ('SKODA', r'^OCTAVIA IV( Combi)? ', r'^2\.0 TDI RS', 'skoda-rs-tdi'),
]
clean=lambda s: re.sub(r'\s+',' ',s.replace('\xa0',' ')).strip()
makes=[];hits={};nm=ne=0
for mk in sorted(raw,key=lambda m:m['name']):
    models=[]
    for md in sorted(mk['models'],key=lambda m:clean(m['name'])):
        cars=[]
        for c in sorted(md['cars'],key=lambda c:clean(c['name'])):
            e=clean(c['name']); row=[c['id'],e]
            for a,b,d,k in RULES:
                if mk['name']==a and re.search(b,clean(md['name'])) and re.search(d,e):
                    row.append(k); hits.setdefault(k,[]).append(f"{clean(md['name'])} | {e}"); break
            cars.append(row)
        if cars: models.append([clean(md['name']),cars]); ne+=len(cars)
    if models: makes.append([clean(mk['name']),models]); nm+=len(models)
out={'source':'KW vehicle selector, store.kwautomotive.de','updated':'2026-12-02','makes':makes}
s=json.dumps(out,ensure_ascii=False,separators=(',',':'))
open(sys.argv[1],'w').write(s)
print(len(makes),'makes',nm,'models',ne,'engines',len(s.encode())//1024,'KB')
for k,v in hits.items(): print(k,len(v)); [print('   ',x) for x in v]
