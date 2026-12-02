# Pulls the KW vehicle selector into raw.json; then: python3 convert.py src/assets/vehicles.json raw.json
import json, urllib.request, urllib.parse, time, sys
from concurrent.futures import ThreadPoolExecutor
B="https://store.kwautomotive.de/uk/fwd_php/couch_adapter/get.php/"
def get(path, **q):
    url=B+path+"?"+urllib.parse.urlencode(q)
    for i in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":"Mozilla/5.0"}),timeout=40) as r:
                return json.loads(r.read())
        except Exception as e:
            time.sleep(2*(i+1))
    print("FAIL",url,file=sys.stderr); return []
makes=get("getMakes")
with ThreadPoolExecutor(4) as ex:
    models=list(ex.map(lambda m: get("getModels",year="",id=m["id"]), makes))
jobs=[(mk,md) for mk,mds in zip(makes,models) for md in mds]
print("models",len(jobs),file=sys.stderr)
with ThreadPoolExecutor(4) as ex:
    cars=list(ex.map(lambda j: get("getCars",year="",make_id=j[0]["id"],model_id=j[1]["id"]), jobs))
out={}
for (mk,md),cs in zip(jobs,cars):
    out.setdefault(mk["id"],{"name":mk["name"],"models":[]})["models"].append({"id":md["id"],"name":md["name"],"cars":[{"id":c["id"],"name":c["name"]} for c in cs]})
json.dump(list(out.values()),open("raw.json","w"),ensure_ascii=False)
print("done",sum(len(c) for c in cars),file=sys.stderr)
