import sys,re,json,collections,base64,io,zlib,random;sys.path.insert(0,'/tmp/px')
import retro
from PIL import Image
pal={k:tuple(v) for k,v in json.load(open('/tmp/faccol2.json')).items()}
H=json.load(open('/tmp/heroes.json'))
D={}
def enc(im):
    q=im.quantize(colors=48,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE)
    b=io.BytesIO();q.save(b,'PNG',optimize=True);return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
for f,c in pal.items():
    for k in ('sw','sp','bw','hv','ld','sg','cl','ch','cL','cb','nv'):D[f'{k}-{f}']=enc(retro.mk(k,c))
def hx(h):return tuple(int(h[i:i+2],16) for i in (0,2,4))
MU=set(range(1,7))|{11,12,13,14}
for n in range(1,19):
    s=open(f'/home/claude/game/assets/units/gm-pc{n}.svg').read()
    cnt=collections.Counter(re.findall(r'fill="#([0-9a-fA-F]{6})"',s));cs=[c for c,_ in cnt.most_common() if c not in {'1b1620','f2d56b'}]
    outfit=hx(cs[0]);accent=hx('c8392f') if 'c8392f' in cnt else hx(cs[min(2,len(cs)-1)]);dark=sorted((hx(c) for c in cs),key=lambda t:sum(t))[0]
    retro.PCN=n if n>=11 else None
    if n>=11:outfit,accent,dark=[tuple(x) for x in retro.PCB[n]]
    D[f'pc{n}']=enc(retro.mk('pcm' if n in MU else 'pcz',(outfit,accent,dark)))
    retro.PCN=None
HELM=[retro.ME,[(120,126,142),(84,90,108),(52,56,72)],[(214,170,80),(170,128,44),(110,80,24)],[(70,70,84),(48,48,62),(30,30,42)],[(180,110,70),(140,80,48),(90,52,30)]]
CL=[(170,40,44),(40,70,150),(40,110,70),(120,50,140),(200,140,40),(60,60,70),(190,190,200),(30,100,120)]
def pl(c):
    f=lambda k:tuple(int(max(0,min(255,v*k))) for v in c);return [f(1.3),f(1),f(.65)]
HATS=['horn','band','crest','cap',None,'band']
WPS=['spear','glaive','sword']
BCS=[(60,44,36),(120,120,124),(30,26,30),(120,76,40)]
cnt=collections.Counter()
for k,h in H.items():
    cls=h['cls'];f=h['fac']
    if cls=='nav' or f not in pal:continue
    kind={'inf':'ld','cav':'cL','arc':'bw','sag':'sg'}.get(cls)
    if not kind:continue
    i=cnt[f];cnt[f]+=1
    r=random.Random(zlib.crc32(k.encode()))
    hat=HATS[(i+r.randrange(2))%len(HATS)]
    if cls=='sag':hat=['gat','gat',None][i%3]
    if h['hw']:hat='band'
    plume=pl(CL[(i*3+1)%len(CL)]) if i%3!=2 else None
    PAL=[(200,50,50),(50,90,190),(50,140,80),(130,70,170),(220,130,40),(40,150,160),(200,70,140),(130,140,50),(130,84,50),(210,214,224),(40,56,120),(140,30,50),(120,180,60),(90,160,220),(70,72,82),(200,170,50)]
    gi=sum(1 for _ in [0])*0+cnt['_all'];cnt['_all']+=1
    col=PAL[(gi*5)%16]
    if k=='gwt':col=(44,40,50)
    if k=='jm':col=(150,30,38)
    if k=='djw':col=(44,62,104)
    if k=='ejm':col=(40,42,54)
    if k=='asj':col=(60,62,84)
    if k=='ykm':col=(34,32,40)
    if k=='gch':col=(108,112,128)
    if k=='sir':col=(232,232,240)
    retro.HX=dict(helm=HELM[(i*2+1)%len(HELM)],plume=plume,beard=(i%2==0) and not h['hw'],bc=BCS[(i//2)%4],
      look='mustache' if i%3==1 else '',cloak=CL[(i+int(f=='gog'))%len(CL)],hat=hat,acc=CL[(i*5+2)%len(CL)],sash=CL[(i*3)%len(CL)] if i%2==1 else None,
      patch=(k=='xhhd'),gwt=(k=='gwt'),jm=(k=='jm'),djw=(k=='djw'),ejm=(k=='ejm'),asj=(k=='asj'),ykm=(k=='ykm'),gch=(k=='gch'),wp=('bow' if h.get('sp') in ('gs','bk') else WPS[(i+r.randrange(3))%3]))
    if k=='jm':retro.HX['cloak']=(60,44,50)
    if k=='djw':retro.HX['cloak']=(44,62,104);retro.HX['wp']='none'
    if k=='gwt':retro.HX['cloak']=(34,30,38);retro.HX['wp']='none'
    if k=='ejm':retro.HX['cloak']=(110,20,28);retro.HX['wp']='sword'
    if k=='asj':retro.HX['cloak']=(52,54,76)
    if k=='ykm':retro.HX['cloak']=(28,26,34);retro.HX['wp']='none'
    if k=='gch':retro.HX['cloak']=(150,30,44);retro.HX['wp']='none'
    if k=='sir':retro.HX['cloak']=(244,244,250);retro.HX['helm']=None if False else retro.HX['helm']
    D['h-'+k]=enc(retro.mk(kind,col))
retro.HX=None
src=open('/home/claude/game/src/px_data.js').read()
i=src.index('const PXD = ')+len('const PXD = ');j=src.index(';\nfor (const k in PXD)')
open('/home/claude/game/src/px_data.js','w').write(src[:i]+json.dumps(D,separators=(',',':')).replace('"data:image/png;base64,','"')+src[j:])
ks=['cL-gog','ld-sil','sp-gog','h-jm','h-ys','h-ejm','pc11','pc15','bw-mal','cl-mal','sw-sil','ch-gog']
sh=Image.new('RGBA',(len(ks)*44,44),(100,128,72,255))
for q,kk in enumerate(ks):
    if kk in D:sh.alpha_composite(Image.open(io.BytesIO(base64.b64decode(D[kk].split(',')[1]))).convert('RGBA'),(q*44+2,2))
sh.resize((sh.width*3,sh.height*3),Image.NEAREST).convert('RGB').save('/tmp/px/new4.png');print(len(D))
