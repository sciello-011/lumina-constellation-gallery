# Rebuilds star data from d3-celestial. Usage: python3 scripts/stars.py <d3-celestial>/data
import json,sys,math
load=lambda f:json.load(open(f'{sys.argv[1]}/{f}.json'))
S={f['id']:(f['geometry']['coordinates'],f['properties']['mag']) for f in load('stars.6')['features']}
names={int(k):v for k,v in load('starnames').items()}
at={tuple(round(x,2) for x in p):i for i,(p,m) in S.items()}
def find(p):
    i=at.get(tuple(round(x,2) for x in p))
    if i: return i
    j=min(S,key=lambda i:math.dist(S[i][0],p))
    return j if math.dist(S[j][0],p)<0.2 else None
def label(i,c):
    n=names.get(i,{}); 
    return n.get('name') or (f"{n['desig']} {c}" if n.get('desig') else f'HIP {i}')
lines={}
for f in load('constellations.lines')['features']:
    lines.setdefault(f['id'][:3],[]).extend(f['geometry']['coordinates'])
cons=json.load(open('src/data/constellations.json'))
stars=[];conns=[]
for c in cons:
    a=c['abbreviation'];ids={};pairs=[]
    for path in lines[a]:
        seq=[find(p) for p in path]
        for i in seq:
            if i: ids[i]=1
        pairs+=[[f'hip{x}',f'hip{y}'] for x,y in zip(seq,seq[1:]) if x and y]
    mine=sorted((i for i in ids if names.get(i,{}).get('c')==a),key=lambda i:S[i][1])
    for i in mine:
        (lon,dec),m=S[i];h=(lon%360)/15;t=round(h*60)%1440
        stars.append(dict(id=f'hip{i}',constellation_id=c['id'],name=label(i,a),ra=f'{t//60}h {t%60:02}m',dec=f'{dec:+.2f}°',magnitude=m))
    conns.append(dict(constellation_id=c['id'],connections=pairs))
    if not c['featured']: c['hemisphere']=c['season']=None;c['main_stars']=[]
    pts=[S[i][0] for i in mine]
    d=sum(p[1] for p in pts)/len(pts)
    ra=math.degrees(math.atan2(*[sum(fn(math.radians(p[0])) for p in pts) for fn in (math.sin,math.cos)]))%360/15
    c['hemisphere']=c['hemisphere'] or ('Northern' if d>10 else 'Southern' if d<-10 else 'Both')
    c['season']=c['season'] or ('Winter' if 3<=ra<9 else 'Spring' if 9<=ra<15 else 'Summer' if 15<=ra<21 else 'Autumn')
    c['main_stars']=c['main_stars'] or [label(i,a) for i in mine[:3]]
for n,v in (('constellations',cons),('stars',stars),('connections',conns)):
    json.dump(v,open(f'src/data/{n}.json','w'),ensure_ascii=False,separators=(',',':') if n!='constellations' else None,indent=1 if n=='constellations' else None)
print(len(stars),len(conns))
for c in cons:
    if c['id'] in ('ori','leo','sco','cas','cyg','cru','umi'): print(c['name'],c['hemisphere'],c['season'],c['main_stars'])
