#!/usr/bin/env python3
"""Calendario, resultados y clasificación de LALIGA EA SPORTS y HYPERMOTION desde Wikipedia (es).

Escribe src/data/partidos.json. Los datos de Wikipedia son CC BY-SA 4.0: la web los muestra con su atribución
(componente FuenteDatos). Solo se incluyen partidos con fecha y hora confirmadas; los demás no se inventan.

Requisitos (una vez):  pip install requests beautifulsoup4 tzdata
Uso (desde la carpeta proyecto/):
    python scripts/partidos-wikipedia.py                 # descarga las dos páginas y escribe src/data/partidos.json
    python scripts/partidos-wikipedia.py --cache carpeta  # reutiliza páginas ya descargadas (liga1.json, liga2.json)
Después: npm run web  (o npx astro build) y revisar los equipos que el script diga que no reconoce.
"""
import json, re, os, sys, time, unicodedata
from datetime import datetime
from zoneinfo import ZoneInfo
from urllib.parse import quote
from bs4 import BeautifulSoup
RAIZ=os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
UA={'User-Agent':'DesdeElBanquillo/1.0 (proyecto web de fútbol; lectura puntual de dos artículos)'}
API='https://es.wikipedia.org/w/api.php'
PAGINAS=(('liga1','laliga','Primera_División_de_España_2026-27'),('liga2','hypermotion','Segunda_División_de_España_2026-27'))
CACHE=sys.argv[sys.argv.index('--cache')+1] if '--cache' in sys.argv else None

def _get(params,tries=5):
    import requests
    for i in range(tries):
        r=requests.get(API,params=params,headers=UA,timeout=40)
        if r.status_code==429: time.sleep(4*(i+1)); continue
        r.raise_for_status(); return r.json()
    raise RuntimeError('Wikipedia limita las consultas (429); espera unos minutos y repite')
def cargar(clave,titulo):
    """Devuelve {title, revid, ts, html} de la versión actual del artículo (o de la caché)."""
    if CACHE and os.path.exists(os.path.join(CACHE,clave+'.json')):
        return json.load(open(os.path.join(CACHE,clave+'.json'),encoding='utf-8'))
    p=_get({'action':'parse','page':titulo,'prop':'text|revid','redirects':1,'format':'json','formatversion':2})['parse']
    rev=_get({'action':'query','revids':p['revid'],'prop':'revisions','rvprop':'timestamp','format':'json','formatversion':2})
    return {'title':p['title'],'revid':p['revid'],'ts':rev['query']['pages'][0]['revisions'][0]['timestamp'],'html':p['text']}
MES={'enero':1,'febrero':2,'marzo':3,'abril':4,'mayo':5,'junio':6,'julio':7,'agosto':8,'septiembre':9,'setiembre':9,'octubre':10,'noviembre':11,'diciembre':12}
TZ=ZoneInfo('Europe/Madrid')
def limpia(t): return re.sub(r'\s+',' ',re.sub(r'\[[^\]]*\]','',t.replace('\xa0',' ').replace('\u200b',''))).strip()
def grid(table):
    filas=[]; pend={}
    for r,tr in enumerate(table.find_all('tr')):
        fila=[]; c=0
        celdas=tr.find_all(['th','td'],recursive=False)
        it=iter(celdas)
        while True:
            while c in pend and pend[c][0]>0:
                txt,_=pend[c][1],0
                fila.append(pend[c][1]); pend[c][0]-=1; c+=1
            cel=next(it,None)
            if cel is None:
                if any(k>=c and v[0]>0 for k,v in pend.items()): 
                    c_next=min(k for k,v in pend.items() if k>=c and v[0]>0)
                    while c<c_next: fila.append(''); c+=1
                    continue
                break
            txt=limpia(cel.get_text(' ',strip=True))
            cs=int(cel.get('colspan',1)); rs=int(cel.get('rowspan',1))
            for j in range(cs):
                fila.append(txt)
                if rs>1: pend[c]=[rs-1,txt]
                c+=1
        filas.append(fila)
    return filas
def norm(t):
    t=unicodedata.normalize('NFD',t).encode('ascii','ignore').decode().lower()
    t=t.replace('"','').replace("'",'')
    t=re.sub(r'\s+',' ',t.replace('.',' '))
    t=re.sub(r'\b(c a|c f|f c|u d|c d|s d|r c d|r c|a d|c e|a b p|b p|s a d|cf|fc|ud|cd|sd|rcd|rc|ad|ce|sad|ca|club|de|la|el|del|deportivo|balompie|futbol|real)\b','',t)
    return re.sub(r'[^a-z0-9]+',' ',t).strip()
def _equipos():
    ts=open(os.path.join(RAIZ,'src','data','equipos.ts'),encoding='utf-8').read()
    return [dict(slug=m[0],nombre=m[1],corto=m[2]) for m in re.findall(r"e\('([^']+)', '([^']+)', '([^']+)'",ts)]
EQ=_equipos()
OVR={'real sociedad b':'real-sociedad-b','real sociedad':'real-sociedad','celta':'celta','celta fortuna':'celta-fortuna','celta b':'celta-fortuna','atletico madrid':'atletico','atletico':'atletico','athletic':'athletic','athletic club':'athletic',
     'rayo vallecano':'rayo','rayo vallecano madrid':'rayo','espanyol':'espanyol','espanyol barcelona':'espanyol','r c d espanyol':'espanyol','racing santander':'racing','racing':'racing','alaves':'alaves','betis':'betis'}
MAPA={}
for e in EQ:
    MAPA[norm(e['nombre'])]=e['slug']; MAPA[norm(e['corto'])]=e['slug']
MAPA.update({norm(k):v for k,v in OVR.items()}); MAPA[norm('Deportivo de A Coruña')]='deportivo'; MAPA[norm('Real Sociedad B')]='real-sociedad-b'; MAPA[norm('Real Sociedad')]='real-sociedad'; MAPA[norm('Albacete Balompié')]='albacete'; MAPA[norm('Sporting de Gijón')]='sporting'
SIN=set()
def slug(nombre):
    n=norm(nombre)
    if n in MAPA: return MAPA[n]
    SIN.add(nombre); return None
def fecha(texto, hora, base_year):
    m=re.match(r'^(\d{1,2}) de ([a-záéíóú]+)(?: de (\d{4}))?$', texto.lower())
    h=re.match(r'^(\d{1,2}):(\d{2})$', hora or '')
    if not (m and h) or m.group(2) not in MES: return None
    mes=MES[m.group(2)]; anio=int(m.group(3)) if m.group(3) else (base_year if mes>=7 else base_year+1)
    return datetime(anio,mes,int(m.group(1)),int(h.group(1)),int(h.group(2)),tzinfo=TZ).isoformat()
def procesa(f, comp, titulo):
    p=cargar(f,titulo)
    soup=BeautifulSoup(p['html'],'html.parser'); tabs=soup.find_all('table')
    clas=[];partidos=[];anom=[]
    for t in tabs:
        g=grid(t)
        if not g: continue
        if g[0][:4]==['Pos.','Equipo','Pts.','PJ'] and not clas:
            for r in g[1:]:
                if len(r)>=10 and r[0].isdigit():
                    s=slug(r[1])
                    num=lambda x:int(x.replace('+','').replace('−','-').replace('–','-'))
                    clas.append(dict(pos=int(r[0]),slug=s,pj=num(r[3]),g=num(r[4]),e=num(r[5]),p=num(r[6]),gf=num(r[7]),gc=num(r[8]),pts=num(r[2]),zona=(r[10] if len(r)>10 else '')))
            continue
        m=re.match(r'^Jornada (\d+)$', g[0][0]) if g and g[0] else None
        if m and len(g)>=10 and g[1][:3]==['Local','Resultado','Visitante']:
            j=int(m.group(1))
            for r in g[2:]:
                if len(r)<6 or not r[0]: continue
                loc,res,vis,est,fe,ho=r[0],r[1],r[2],r[3],r[4],r[5]
                sl,sv=slug(loc),slug(vis)
                if not (sl and sv): anom.append((j,loc,vis)); continue
                mr=re.match(r'^(\d+)\s*[–-]\s*(\d+)$',res)
                iso=fecha(fe,ho,2026)
                if mr: estado='finalizado'
                elif iso and res.lower().rstrip('.') in ('vs','v','-',''): estado='programado'
                else:
                    anom.append((j,loc,res,vis,fe,ho)); continue
                if not iso: anom.append(('sin-fecha',j,loc,vis,fe,ho,res)); continue
                partidos.append(dict(id=f'{comp}-j{j:02d}-{sl}-{sv}',competicion=comp,jornada=f'Jornada {j}',fecha=iso,estadio=est or None,local=sl,visitante=sv,
                    golesLocal=int(mr.group(1)) if mr else None,golesVisitante=int(mr.group(2)) if mr else None,estado=estado))
    return dict(titulo=p['title'],revid=p['revid'],ts=p['ts']),clas,partidos,anom

def genera(salida):
    ahora=datetime.now(TZ)
    out={'partidos':[], 'clasificaciones':{}}; paginas=[]; omitidos={}
    for f,c,url in PAGINAS:
        meta,clas,par,anom=procesa(f,c,url)
        # un partido «programado» que ya debería haber empezado se omite (la fuente aún no tiene el resultado o la fecha es dudosa)
        buenos=[]; raros=0
        ult=max(p['fecha'] for p in par if p['estado']=='finalizado')
        for p in par:
            if p['estado']=='programado' and (datetime.fromisoformat(p['fecha'])<ahora or p['fecha']<ult): raros+=1; continue
            buenos.append(p)
        omitidos[c]={'sin_fecha_confirmada':len(anom),'programados_dudosos':raros}
        out['partidos']+=buenos; out['clasificaciones'][c]=clas
        paginas.append({'competicion':c,'titulo':meta['titulo'],'url':'https://es.wikipedia.org/wiki/'+quote(url),'revision':meta['revid'],'ts':meta['ts']})
    fin=[p for p in out['partidos'] if p['estado']=='finalizado' and p['competicion']=='laliga']
    if fin: max(fin,key=lambda p:p['fecha'])['destacado']=True
    datos={'_nota':'Generado a partir de Wikipedia (es), licencia CC BY-SA 4.0. No editar a mano. Los partidos sin fecha y hora confirmadas no figuran.',
           'actualizado':ahora.isoformat(timespec='seconds'),
           'fuente':{'nombre':'Wikipedia (es)','licencia':'CC BY-SA 4.0','licenciaUrl':'https://creativecommons.org/licenses/by-sa/4.0/deed.es','paginas':paginas},
           'competiciones':[{'slug':'laliga','nombre':'LALIGA EA SPORTS'},{'slug':'hypermotion','nombre':'LALIGA HYPERMOTION'}],
           'partidos':sorted(out['partidos'],key=lambda p:p['fecha']),'clasificaciones':out['clasificaciones']}
    for p in datos['partidos']:
        if not p.get('estadio'): p.pop('estadio',None)
    with open(salida,'w',encoding='utf-8',newline='\n') as f: json.dump(datos,f,ensure_ascii=False,indent=1)
    return datos,omitidos
if __name__=='__main__':
    salida=os.path.join(RAIZ,'src','data','partidos.json')
    d,om=genera(salida)
    print('Escrito',salida)
    print('Partidos:',len(d['partidos']),'(jugados',sum(p['estado']=='finalizado' for p in d['partidos'])+0,') | sin fecha confirmada u omitidos:',om)
    if SIN: print('AVISO: equipos de Wikipedia sin emparejar con equipos.ts:',sorted(SIN))
    for c,t in d['clasificaciones'].items(): print(c,'clasificación:',len(t),'filas')
