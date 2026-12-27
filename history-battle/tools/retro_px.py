from PIL import Image, ImageDraw, ImageFilter
import json,os
OUT=(26,18,24)
def T(c):
    f=lambda k:tuple(int(max(0,min(255,v*k))) for v in c)
    return [f(1.3),f(1.0),f(.68)]
SK=[(250,214,170),(224,170,126),(170,118,86)]
ME=[(232,236,242),(170,176,190),(104,110,128)]
GO=[(255,230,130),(224,176,60),(150,104,32)]
LE=[(150,104,66),(104,72,46),(66,46,32)]
HO=[(150,102,66),(112,74,48),(76,50,34)]
class C:
    OY=4
    def __init__(s,w=32,h=36):
        s.im=Image.new('RGBA',(w,h+4),(0,0,0,0));s.d=ImageDraw.Draw(s.im)
    def r(s,x0,y0,x1,y1,c):s.d.rectangle((x0,y0+s.OY,x1,y1+s.OY),fill=c+(255,))
    def p(s,x,y,c):s.d.point((x,y+s.OY),fill=c+(255,))
    def poly(s,pts,c):s.d.polygon([(a,b+s.OY) for a,b in pts],fill=c+(255,))
    def e(s,b,c):s.d.ellipse((b[0],b[1]+s.OY,b[2],b[3]+s.OY),fill=c+(255,))
    def out(s):
        import numpy as np
        a=np.array(s.im).astype(float);h,w=a.shape[:2]
        al=a[...,3]>0
        # 은은한 빛 번짐: 왼쪽 위가 밝고 오른쪽 아래가 어둡게(단계 양자화)
        yy,xx=np.mgrid[0:h,0:w]
        f=1.10-0.20*(yy/h)-0.07*(xx/w);f=np.round(f/0.035)*0.035
        a[...,:3]=np.clip(a[...,:3]*f[...,None],0,255)
        sd=np.clip(1.0-f,0,.3)/.3;hl=np.clip(f-1.0,0,.12)/.12
        a[...,0]+=-9*sd+10*hl;a[...,1]+=-4*sd+4*hl;a[...,2]+=14*sd-8*hl
        g=a[...,:3].mean(axis=2,keepdims=True);a[...,:3]=np.clip(g+(a[...,:3]-g)*1.12,0,255)
        # 안쪽 가장자리를 한 단계 어둡게(둥근 느낌)
        pad=np.pad(al,1);edge=al&~(pad[:-2,1:-1]&pad[2:,1:-1]&pad[1:-1,:-2]&pad[1:-1,2:])
        a[edge,:3]=a[edge,:3]*0.82
        # 윤곽: 검정 대신 이웃 색을 어둡게
        pad4=np.pad(al,1);dil=np.zeros_like(al)
        for dy in (-1,0,1):
            for dx in (-1,0,1):dil|=pad4[1+dy:1+dy+h,1+dx:1+dx+w]
        ring=dil&~al
        o=np.zeros_like(a);o[...,:3]=a[...,:3];o[...,3]=a[...,3]
        pc=np.pad(a[...,:3],((1,1),(1,1),(0,0)));pa=np.pad(al,1)
        ys,xs=np.nonzero(ring)
        for y,x in zip(ys,xs):
            cols=[pc[y+1+dy,x+1+dx] for dy in (-1,0,1) for dx in (-1,0,1) if pa[y+1+dy,x+1+dx]]
            m=np.mean(cols,axis=0)*0.32+np.array([10,6,16])*0.6
            o[y,x,:3]=m;o[y,x,3]=255
        return Image.fromarray(o.clip(0,255).astype('uint8'),'RGBA')
HX=None
def foot(c,cx,t,helm=ME,plume=None,beard=False,robe=False,hat=None):
    if HX:
        helm=HX['helm'];plume=HX['plume'];beard=HX['beard']
    # legs/boots
    c.r(cx-4,26,cx-1,30,(70,56,60));c.r(cx+1,26,cx+4,30,(54,44,50));c.r(cx-5,30,cx-1,31,LE[2]);c.r(cx+1,30,cx+5,31,LE[2])
    # body
    top=13
    c.r(cx-5,top,cx+5,top+12,t[1]);c.r(cx-5,top,cx-4,top+12,t[0]);c.r(cx+4,top,cx+5,top+12,t[2])
    for yy in (top+3,top+6):c.r(cx-4,yy,cx+3,yy,t[2])
    c.r(cx-5,top+8,cx+5,top+8,LE[1]);c.p(cx,top+8,GO[1])
    # skirt fringe
    for i,x in enumerate(range(cx-5,cx+6,2)):c.r(x,top+12,x+1,top+13,t[1] if i%2 else t[2])
    # arms
    c.r(cx-7,top+1,cx-6,top+8,t[2]);c.r(cx+6,top+1,cx+7,top+8,t[2]);c.r(cx-7,top,cx-6,top+1,ME[1]);c.r(cx+6,top,cx+7,top+1,ME[2])
    c.p(cx-7,top+9,SK[1]);c.p(cx+6,top+9,SK[1])
    # head
    c.r(cx-3,8,cx+3,12,SK[1]);c.r(cx-3,8,cx-3,12,SK[0]);c.p(cx-1,10,OUT);c.p(cx+1,10,OUT)
    if beard:c.r(cx-3,11,cx+3,13,HX['bc'] if HX else (60,44,36))
    if HX and HX['look']=='mustache':c.r(cx-2,11,cx+2,11,HX['bc'])
    # helmet
    c.e((cx-4,2,cx+4,8),helm[1]);c.r(cx-4,6,cx+4,7,helm[2]);c.r(cx-3,3,cx-1,4,helm[0]);c.r(cx-1,1,cx+1,2,GO[1])
    c.r(cx-4,8,cx-4,11,helm[2]);c.r(cx+4,8,cx+4,11,helm[2])
    if plume:
        c.poly([(cx,3),(cx-2,0),(cx+1,-1),(cx+3,1),(cx+2,3)],plume[1]);c.p(cx-1,1,plume[0]);c.p(cx,0,plume[0])
def decor(c,cx,top=2):
    if not HX:return
    h=HX['hat']
    if h=='horn':
        c.poly([(cx-4,4),(cx-7,0),(cx-5,5)],GO[0]);c.poly([(cx+4,4),(cx+7,0),(cx+5,5)],GO[0])
    elif h=='band':
        c.r(cx-4,5,cx+4,6,HX['acc']);c.r(cx+4,6,cx+6,9,HX['acc'])
    elif h=='gat':
        c.r(cx-6,5,cx+6,5,(26,26,34));c.e((cx-3,0,cx+3,6),(34,34,44));c.r(cx-2,1,cx+2,2,(60,60,76))
    elif h=='crest':
        c.r(cx-1,-1,cx+1,3,HX['acc']);c.r(cx-2,-2,cx+2,-1,HX['acc'])
    elif h=='cap':
        c.r(cx-4,4,cx+4,6,HX['acc']);c.p(cx,3,GO[0])
    if HX['sash']:c.poly([(cx-5,14),(cx-3,14),(cx+5,26),(cx+3,26)],HX['sash'])
def spear(c,x,t):
    c.r(x,5,x,31,LE[1]);c.p(x,3,ME[0]);c.p(x,4,ME[0]);c.r(x-1,5,x+1,5,ME[1])

def shield(c,x,y,t):
    c.e((x-4,y-4,x+4,y+4),t[2]);c.e((x-3,y-3,x+3,y+3),t[1]);c.p(x-2,y-2,t[0]);c.p(x,y,GO[1]);c.p(x+1,y,GO[1]);c.p(x,y+1,GO[2])
PCN=None
PCB={11:((190,52,42),(230,180,60),(30,26,30)),12:((112,132,172),(200,60,54),(30,26,30)),13:((150,172,218),(230,190,80),(30,26,30)),14:((168,108,52),(210,60,54),(40,30,34)),
     15:((240,230,204),(196,160,80),(26,22,26)),16:((30,50,112),(230,180,60),(28,24,30)),17:((226,238,236),(60,160,170),(30,26,34)),18:((112,72,172),(230,180,60),(30,26,34))}
def pchead(c,cx,f,n):
    K=(0,0,0,0)
    c.d.rectangle((cx-9,f-8+c.OY,cx+9,f+7+c.OY),fill=K)
    sk=lambda:(c.r(cx-4,f,cx+4,f+7,SK[1]),c.r(cx-4,f,cx-3,f+7,SK[0]),c.p(cx-1,f+5,OUT),c.p(cx+1,f+5,OUT))
    dk=(30,26,30)
    def dome(col,top=-4):
        t=T(col);c.e((cx-5,f+top,cx+5,f+2),t[1]);c.r(cx-5,f,cx-4,f+6,t[2]);c.r(cx+4,f,cx+5,f+6,t[2]);c.r(cx-3,f+top+1,cx-1,f+top+2,t[0]);return t
    if n in(11,12,13):
        sk()
        col={11:(200,50,40),12:(130,150,182),13:(196,206,230)}[n];t=dome(col)
        c.r(cx-5,f+1,cx+5,f+1,GO[1] if n!=12 else t[2])
        if n==11:
            c.r(cx-1,f-6,cx+1,f-4,GO[1]);c.poly([(cx+1,f-6),(cx+6,f-8),(cx+5,f-4)],(244,240,230));c.r(cx-3,f+6,cx+3,f+7,dk)
        if n==12:
            c.p(cx,f-2,(214,60,54));c.r(cx-2,f+6,cx+2,f+6,(70,50,40))
        if n==13:
            c.poly([(cx-4,f-3),(cx-8,f-8),(cx-6,f-2)],(214,60,54));c.poly([(cx+4,f-3),(cx+8,f-8),(cx+6,f-2)],(214,60,54));c.p(cx,f-1,(214,60,54))
    if n==14:
        sk();h=T((50,36,40));c.e((cx-5,f-3,cx+5,f+3),h[1]);c.r(cx-5,f,cx-4,f+7,h[2]);c.r(cx+4,f,cx+5,f+6,h[2]);c.r(cx-3,f-2,cx-1,f-1,h[0])
        c.r(cx-5,f+1,cx+5,f+2,(210,56,50));c.p(cx+5,f+1,(230,200,80));c.r(cx+5,f+3,cx+7,f+10,h[1]);c.p(cx+6,f+4,(210,56,50))
    if n==15:
        sk();h=T((26,22,26));c.e((cx-5,f-3,cx+5,f+3),h[1]);c.r(cx-5,f,cx-4,f+5,h[2]);c.r(cx+4,f,cx+5,f+5,h[2]);c.r(cx-3,f-2,cx-1,f-1,h[0])
        c.r(cx-3,f-8,cx+3,f-3,(30,28,34));c.r(cx-3,f-8,cx-3,f-3,(70,70,84));c.r(cx-3,f-8,cx+3,f-8,(70,70,84))
        for x in(cx-1,cx+1):c.r(x,f-7,x,f-4,(52,52,62))
        c.r(cx-6,f-3,cx+6,f-3,(206,170,84));c.p(cx-6,f-3,(240,210,120))
        c.r(cx-2,f+5,cx+2,f+5,(40,32,34));c.r(cx-1,f+7,cx+1,f+7,(46,38,38))
    if n==16:
        sk();c.r(cx-4,f-6,cx+4,f+1,dk);c.r(cx-3,f-6,cx-3,f+1,(70,60,60))
        for x in(cx-2,cx,cx+2):c.r(x,f-5,x,f,GO[1])
        c.r(cx-8,f-3,cx-5,f-2,dk);c.r(cx+5,f-3,cx+8,f-2,dk);c.p(cx-8,f-3,GO[1]);c.p(cx+8,f-3,GO[1]);c.r(cx-3,f+6,cx+3,f+8,(40,34,34))
    if n==17:
        sk();h=T((34,30,40));c.e((cx-5,f-2,cx+5,f+3),h[1]);c.r(cx-5,f,cx-4,f+6,h[2]);c.r(cx+4,f,cx+5,f+6,h[2]);c.e((cx-2,f-6,cx+2,f-2),h[1]);c.r(cx-5,f-6,cx+5,f-6,GO[1]);c.p(cx+5,f-7,(240,236,220))
    if n==18:
        sk();h=T((34,30,40));c.e((cx-5,f-2,cx+5,f+3),h[1]);c.r(cx-5,f,cx-4,f+7,h[2]);c.r(cx+4,f,cx+5,f+7,h[2])
        c.poly([(cx-5,f-1),(cx-4,f-5),(cx,f-3),(cx+4,f-5),(cx+5,f-1)],GO[1]);c.r(cx-5,f-1,cx+5,f-1,GO[0]);c.p(cx,f-2,(90,200,220))
def mk(kind,col):
    if kind=='pc':return mkpc(col)
    if kind=='pcs':return mkpcs(col)
    if kind=='nv':return mknv(col)
    pcm=None;bowm=False
    if kind=='cb':kind='cl';bowm=True
    zz=False
    if kind=='pcz':
        pcm=col;col=col[0];kind='cl';zz=True
    if kind=='pcm':
        pcm=col;col=col[0];kind='cl'
    t=T(col);PL=[(255,130,110),(214,60,54),(150,30,36)]
    if kind in('sw','sp','bw','hv','ld','sg'):
        c=C(32,36);cx=16
        if kind=='ld':
            cl=HX['cloak'] if HX else (170,40,44);c.poly([(cx-6,14),(cx+6,14),(cx+9,30),(cx-9,30)],cl);c.r(cx-9,30,cx+9,30,tuple(int(v*.65) for v in cl))
        if kind=='sg':
            foot(c,cx,t,helm=[(60,60,80),(44,44,64),(30,30,48)])
            c.r(cx-5,22,cx+5,30,t[1]);c.r(cx-5,22,cx-4,30,t[0]);c.r(cx+4,22,cx+5,30,t[2])
            c.r(cx-4,3,cx+4,5,(30,30,44));c.r(cx-3,0,cx+3,3,(44,44,64))  # 관모
            c.poly([(cx+7,18),(cx+13,16),(cx+14,22),(cx+8,24)],(236,232,214));c.p(cx+10,19,LE[1]);c.r(cx+7,24,cx+8,30,LE[1])
        else:
            foot(c,cx,t,plume=PL if kind=='ld' else None,beard=(kind=='ld'),helm=ME if kind!='hv' else [(120,126,142),(84,90,108),(52,56,72)])
        decor(c,cx)
        if kind=='sp':spear(c,cx+9,t);shield(c,cx-8,22,t)
        if kind=='hv':shield(c,cx-8,22,t);c.r(cx+8,10,cx+8,26,(210,214,224));c.r(cx+7,26,cx+9,26,GO[1])
        if kind=='sw':shield(c,cx-8,22,t);c.r(cx+8,12,cx+8,26,(220,224,232));c.r(cx+7,26,cx+9,26,GO[1])
        if kind=='bw':
            c.d.arc((cx-17,5+C.OY,cx-3,33+C.OY),270,90,fill=LE[0]+(255,),width=2);c.r(cx-10,6,cx-10,32,(236,236,226));c.r(cx-10,19,cx+5,19,LE[0]);c.p(cx+6,19,ME[0])
        if kind=='ld' and HX and HX['wp']=='spear':
            spear(c,cx+9,t);c.r(cx-3,16,cx+3,19,GO[1])
        elif kind=='ld' and HX and HX['wp']=='glaive':
            c.r(cx+8,2,cx+8,30,LE[1]);c.poly([(cx+8,2),(cx+13,4),(cx+13,10),(cx+9,12),(cx+8,9)],(226,232,240));c.p(cx+11,5,(255,255,255))
            c.r(cx-3,16,cx+3,19,GO[1])
        elif kind=='ld':
            c.r(cx+8,5,cx+8,26,(236,240,246));c.r(cx+7,26,cx+9,26,GO[1])
            c.r(cx-3,16,cx+3,19,GO[1]);c.r(cx-3,16,cx-2,19,GO[0])
        return c.out()
    # cavalry 40x36
    c=C(40,36);ox=3
    heavy=kind in('ch','cL')
    c.e((ox,16,ox+24,28),HO[1]);c.e((ox+1,16,ox+22,22),HO[0]);c.e((ox+2,23,ox+23,28),HO[2])
    c.poly([(ox+20,17),(ox+27,8),(ox+31,10),(ox+27,20)],HO[1]);c.poly([(ox+27,8),(ox+31,9),(ox+34,14),(ox+31,16),(ox+27,13)],HO[1]);c.p(ox+30,11,(250,250,244));c.r(ox+32,14,ox+34,15,HO[2])
    c.r(ox+24,8,ox+26,10,HO[2])
    c.poly([(ox+1,19),(ox-3,24),(ox-2,29),(ox+2,23)],(60,40,30))
    for x,dx in ((3,-1),(8,1),(16,-1),(20,2)):
        c.r(ox+x,26,ox+x+2,32,HO[2]);c.r(ox+x+dx,32,ox+x+dx+3,33,(30,22,26))
    if heavy:
        c.r(ox+3,17,ox+22,25,(140,142,150));
        for xx in range(ox+4,ox+22,4):c.r(xx,17,xx,25,(96,98,110))
        c.r(ox+3,17,ox+22,17,(190,192,202));c.r(ox+27,9,ox+30,12,(150,152,160))
    t=T(col)
    c.r(ox+7,17,ox+17,22,t[1] if not heavy else t[2]);c.r(ox+7,17,ox+17,17,t[0])
    cx=ox+12
    c.r(cx-4,8,cx+4,18,t[1]);c.r(cx-4,8,cx-3,18,t[0]);c.r(cx+3,8,cx+4,18,t[2]);c.r(cx-4,14,cx+4,14,LE[1]);c.p(cx,14,GO[1])
    c.r(cx-3,3,cx+3,7,SK[1]);c.p(cx-1,5,OUT);c.p(cx+1,5,OUT)
    c.e((cx-4,-1,cx+4,4),ME[1] if not heavy else (110,116,134));c.r(cx-4,2,cx+4,3,ME[2]);c.r(cx-3,0,cx-1,1,ME[0]);c.r(cx-1,-1,cx+1,0,GO[1])
    if pcm:
        hr=T(pcm[2]);ac=T(pcm[1])
        c.r(cx-4,-1,cx+4,6,SK[1]);c.r(cx-4,-1,cx-3,6,SK[0]);c.p(cx-1,4,OUT);c.p(cx+1,4,OUT)
        c.e((cx-5,-3,cx+5,2),hr[1]);c.r(cx-5,0,cx-4,6,hr[2]);c.r(cx+4,0,cx+5,5,hr[2]);c.r(cx-3,-2,cx-1,-1,hr[0]);c.r(cx-5,1,cx+5,1,ac[1]);c.p(cx,1,GO[0])
    if kind=='cL':
        pl=HX['plume'][1] if HX and HX['plume'] else (214,60,54);cl=HX['cloak'] if HX else (170,40,44)
        if not HX or HX['plume']:c.poly([(cx,0),(cx-2,-3),(cx+1,-4),(cx+3,-2)],pl)
        c.poly([(cx-4,10),(cx-9,22),(cx-5,24),(cx-3,14)],cl)
        if HX:
            decor(c,cx,-1)
            if HX['beard']:c.r(cx-3,6,cx+3,7,HX['bc'])
            if HX.get('patch'):c.r(cx-2,4,cx,6,(18,16,20));c.r(cx-4,4,cx-3,4,(18,16,20));c.r(cx+1,3,cx+3,3,(18,16,20));c.p(cx-1,5,(18,16,20))
    if zz:
        ac2=T(pcm[1]);t2=T(col)
        c.r(cx-4,12,cx+4,13,ac2[0]);c.r(cx-7,13,cx-5,20,t2[2]);c.r(cx+5,13,cx+7,20,t2[2])   # 넓은 소매
        c.r(cx-5,20,cx-5,22,t2[0]);c.r(cx+7,20,cx+7,22,t2[0])
        c.poly([(cx+8,9),(cx+14,6),(cx+16,12),(cx+10,16)],(240,236,220));c.r(cx+8,9,cx+9,16,LE[1]);c.p(cx+12,10,ac2[1]);c.p(cx+12,12,ac2[1])  # 부채
        c.r(cx-9,18,cx-6,25,(226,214,176));c.r(cx-9,18,cx-6,18,LE[1]);c.r(cx-9,25,cx-6,25,LE[1])   # 두루마리
    elif bowm or (HX and HX['wp']=='bow'):
        c.d.arc((cx+1,-7+C.OY,cx+17,25+C.OY),270,90,fill=LE[0]+(255,),width=2);c.r(cx+9,-6,cx+9,24,(236,236,226));c.r(cx+2,9,cx+9,9,LE[2]);c.p(cx+1,9,ME[0]);c.p(cx+10,9,ME[0])
    elif HX and HX['wp']=='glaive':
        c.r(cx+7,-4,cx+7,26,LE[1]);c.poly([(cx+7,-4),(cx+12,-2),(cx+12,3),(cx+8,5)],(226,232,240))
    elif HX and HX['wp']=='none':pass
    elif HX and HX['wp']=='sword':
        c.r(cx+7,-2,cx+7,14,(236,240,246));c.r(cx+6,14,cx+8,14,GO[1]);c.r(cx+7,15,cx+7,17,LE[2])
    else:
        c.r(cx+6,-2,cx+6,26,LE[1]);c.p(cx+6,-4,ME[0]);c.p(cx+6,-3,ME[0])
    if HX and HX.get('gwt') and kind=='cL':
        # 담덕: 투구 없음 · 상투+황금 관식 · 검은 갑옷에 황금 문양
        c.d.rectangle((cx-10,-10+c.OY,cx+10,7+c.OY),fill=(0,0,0,0))
        G=[(255,226,120),(232,184,52),(160,112,28)];HR=[(70,64,72),(30,26,32),(14,12,16)]
        c.r(cx-3,2,cx+3,7,SK[1]);c.r(cx-3,2,cx-3,7,SK[0]);c.p(cx-1,4,OUT);c.p(cx+1,4,OUT)
        c.r(cx-2,6,cx-1,6,HR[1]);c.r(cx+1,6,cx+2,6,HR[1]);c.r(cx,7,cx,8,HR[1])
        c.e((cx-4,0,cx+4,3),HR[1]);c.r(cx-4,1,cx+4,1,HR[1]);c.r(cx-3,0,cx-1,0,HR[0])
        c.r(cx-5,2,cx-4,9,HR[1]);c.r(cx+4,2,cx+5,9,HR[1]);c.r(cx-5,9,cx-5,11,HR[2]);c.r(cx+5,9,cx+5,11,HR[2])
        c.r(cx-1,-3,cx+1,0,HR[1]);c.p(cx-1,-3,HR[0])
        c.r(cx-1,-1,cx+1,0,G[1]);c.p(cx,-1,G[0]);c.p(cx,0,(214,60,54));c.r(cx-4,-1,cx-2,-1,G[2]);c.r(cx+2,-1,cx+4,-1,G[2]);c.p(cx+5,-2,G[0])
        c.r(cx-4,8,cx+4,8,G[1]);c.r(cx-4,8,cx-3,9,G[1]);c.r(cx+3,8,cx+4,9,G[1])
        c.r(cx-4,14,cx+4,14,G[1]);c.r(cx-1,12,cx+1,13,G[0]);c.p(cx,12,G[2])
        # 말 갑옷: 은회색 비늘 마갑에 붉은 가장자리·황금 못, 머리 가리개
        ST=[(206,212,224),(150,156,170),(96,102,118)];RDT=(200,40,44)
        def sc(x0,y0,x1,y1):
            c.r(x0,y0,x1,y1,ST[1])
            for yy in range(y0,y1+1,2):
                for xx in range(x0+((yy-y0)//2)%2,x1+1,2):c.p(xx,yy,ST[0])
                c.r(x0,yy+1,x1,yy+1,ST[2]) if yy+1<=y1 else None
        sc(ox+0,18,ox+6,26);sc(ox+19,17,ox+23,26);sc(ox+7,23,ox+18,26)
        c.r(ox+0,27,ox+23,27,RDT);c.r(ox+0,26,ox+23,26,G[1]) ;[c.p(xx,27,G[0]) for xx in range(ox+1,ox+23,4)]
        c.poly([(ox+21,17),(ox+27,9),(ox+29,11),(ox+26,19)],ST[1]);c.poly([(ox+22,17),(ox+27,10),(ox+28,11),(ox+25,18)],ST[0]);c.p(ox+26,12,G[1]);c.p(ox+25,15,G[1])
        c.poly([(ox+28,9),(ox+31,10),(ox+34,14),(ox+32,15),(ox+28,12)],ST[0]);c.r(ox+29,10,ox+32,11,ST[1]);c.p(ox+30,10,G[0]);c.p(ox+31,12,G[1]);c.p(ox+32,13,RDT);c.p(ox+28,8,RDT);c.p(ox+29,8,RDT);c.p(ox+28,7,RDT)
        # 창: 말 뒤쪽(왼편)에서 오른손으로 세워 쥔 장창, 끝이 살짝 앞으로 기울어 있다
        for yy in range(-1,27):c.p(cx-8+round((26-yy)*2/27),yy,LE[1]);c.p(cx-7+round((26-yy)*2/27),yy,LE[2])
        c.poly([(cx-6,-3),(cx-4,-1),(cx-5,1),(cx-7,1),(cx-8,-1)],(226,232,240));c.p(cx-6,-2,(255,255,255))
        c.r(cx-7,2,cx-5,3,(200,40,44));c.p(cx-7,4,(200,40,44));c.p(cx-5,4,(200,40,44))
        c.r(cx-6,9,cx-4,12,t[1]);c.r(cx-6,9,cx-4,9,G[1]);c.r(cx-8,12,cx-6,15,SK[1]);c.r(cx-8,15,cx-6,15,G[2])
    if HX and HX.get('ejm') and kind=='cL':
        # 을지문덕: 검은 철 투구(황금 날개 볼가리개·이마 문양·검은 술) · 수염 · 어깨가 붉은 검은 비늘 갑옷
        c.d.rectangle((cx-10,-10+c.OY,cx+10,7+c.OY),fill=(0,0,0,0))
        G=[(255,226,120),(232,184,52),(160,112,28)];IR=[(96,98,112),(52,54,66),(26,26,34)];RD=[(230,84,72),(176,36,40),(110,20,28)];HR=[(70,64,72),(30,26,32),(14,12,16)]
        c.r(cx-3,2,cx+3,7,SK[1]);c.r(cx-3,2,cx-3,7,SK[0]);c.p(cx-1,4,OUT);c.p(cx+1,4,OUT)
        c.r(cx-3,6,cx+3,9,HR[1]);c.r(cx-2,5,cx-1,5,HR[1]);c.r(cx+1,5,cx+2,5,HR[1]);c.r(cx-1,6,cx+1,6,SK[1]);c.r(cx-1,9,cx+1,10,HR[1])
        # 투구: 둥근 검은 철 지붕 · 이마의 금빛 용 문양띠 · 꼭대기 금 장식 · 위로 펼친 황금 날개 · 뒤로 늘어진 검은 술
        c.e((cx-5,-5,cx+5,3),IR[1]);c.r(cx-5,0,cx+5,2,IR[1]);c.r(cx-3,-4,cx-1,-3,IR[0]);c.r(cx+1,-5,cx+2,-4,IR[0]);c.r(cx-5,2,cx+5,2,IR[2])
        c.r(cx-5,0,cx+5,0,G[1]);c.r(cx-4,0,cx+4,0,G[0]) if False else None
        c.r(cx-1,-3,cx+1,0,G[1]);c.p(cx,-3,G[0]);c.p(cx,-1,IR[2]);c.p(cx-1,-2,G[0])
        c.r(cx,-8,cx,-6,G[1]);c.p(cx,-9,G[0])
        c.r(cx+1,-8,cx+2,-6,HR[2]);c.r(cx+3,-6,cx+4,-2,HR[2]);c.p(cx+4,-1,HR[1])
        for sg in (-1,1):
            for (dx,dy) in ((5,3),(6,1),(6,-1),(7,-3),(7,-5),(8,-7)):c.p(cx+sg*dx,dy,G[1])
            for (dx,dy) in ((7,-1),(8,-3),(8,-5)):c.p(cx+sg*dx,dy,G[2])
            c.p(cx+sg*8,-7,G[0]);c.p(cx+sg*7,-6,G[0])
        c.r(cx-5,3,cx-4,7,IR[2]);c.r(cx+4,3,cx+5,7,IR[2]);c.p(cx-5,5,IR[1]);c.p(cx+5,5,IR[1])
        c.poly([(cx-5,8),(cx-8,12),(cx-4,12)],IR[2]);c.poly([(cx+5,8),(cx+8,12),(cx+4,12)],IR[2])
        # 갑옷: 붉은 어깨받이, 검은 비늘 흉갑, 황금 문양
        c.r(cx-5,9,cx+5,10,RD[1]);c.r(cx-6,9,cx-4,12,IR[1]);c.r(cx+4,9,cx+6,12,IR[1]);c.r(cx-6,9,cx-4,9,G[1]);c.r(cx+4,9,cx+6,9,G[1]);c.p(cx-6,11,IR[0]);c.p(cx+6,11,IR[0]);c.p(cx-5,12,G[2]);c.p(cx+5,12,G[2])
        c.r(cx-4,11,cx+4,17,IR[1])
        for yy in range(11,17,2):
            for xx in range(cx-3,cx+4,2):c.p(xx,yy,IR[0])
        c.r(cx-1,12,cx+1,14,G[1]);c.r(cx-2,13,cx+2,13,G[1]);c.p(cx,12,G[0]);c.p(cx-1,13,G[0]);c.p(cx,14,G[2]);c.p(cx,13,G[2])
        c.r(cx-4,17,cx+4,17,G[2]);c.r(cx-4,10,cx+4,10,G[1])
        c.poly([(cx-5,10),(cx-9,22),(cx-5,24),(cx-3,14)],RD[2]);c.r(cx-9,22,cx-5,22,G[2])
    if HX and HX.get('asj') and kind=='cL':
        # 안시성주: 투구 없음 · 상투+금비녀 · 금 원형 장식 검은 머리띠 · 턱수염 · 검은 비늘 갑옷+금빛 용 문양 메달 · 검은 망토
        c.d.rectangle((cx-10,-10+c.OY,cx+10,7+c.OY),fill=(0,0,0,0))
        G=[(255,226,120),(232,184,52),(160,112,28)];HR=[(70,64,72),(30,26,32),(14,12,16)];IR=[(150,154,172),(88,92,112),(44,46,60)]
        c.r(cx-3,2,cx+3,7,SK[1]);c.r(cx-3,2,cx-3,7,SK[0]);c.p(cx-1,4,OUT);c.p(cx+1,4,OUT)
        c.r(cx-3,6,cx+3,9,HR[1]);c.r(cx-2,5,cx-1,5,HR[1]);c.r(cx+1,5,cx+2,5,HR[1]);c.r(cx-1,6,cx+1,6,SK[1]);c.r(cx-1,9,cx+1,10,HR[1])
        c.e((cx-4,-2,cx+4,2),HR[1]);c.r(cx-4,1,cx-3,2,HR[1]);c.r(cx+3,1,cx+4,2,HR[1])
        c.r(cx-4,-1,cx+4,0,HR[2]);c.r(cx-4,-1,cx+4,-1,HR[1]);c.r(cx-1,-1,cx+1,0,G[1]);c.p(cx,-1,G[0])
        c.r(cx-1,-4,cx+1,-2,HR[1]);c.p(cx-1,-4,HR[0]);c.r(cx-4,-3,cx+4,-3,G[2]) if False else None
        c.r(cx-4,-3,cx-3,-3,G[1]);c.r(cx+3,-3,cx+4,-3,G[1]);c.p(cx,-5,G[0])
        c.r(cx-4,2,cx-4,5,HR[1]);c.r(cx+4,2,cx+4,5,HR[1])
        c.r(cx-4,9,cx+4,10,IR[2]);c.r(cx-5,9,cx-3,12,IR[1]);c.r(cx+3,9,cx+5,12,IR[1]);c.r(cx-5,9,cx-3,9,G[2]);c.r(cx+3,9,cx+5,9,G[2]);c.p(cx-4,11,G[2]);c.p(cx+4,11,G[2])
        c.r(cx-4,11,cx+4,17,IR[1])
        for yy in range(11,17,2):
            for xx in range(cx-3,cx+4,2):c.p(xx,yy,IR[0])
        c.r(cx-1,12,cx+1,14,G[1]);c.r(cx-2,13,cx+2,13,G[1]);c.p(cx,12,G[0]);c.p(cx-1,13,G[0]);c.p(cx,14,G[2]);c.p(cx,13,G[2])
        c.r(cx-4,17,cx+4,17,G[2])
        c.poly([(cx-5,9),(cx-9,22),(cx-5,24),(cx-3,14)],(52,54,76));c.r(cx-9,22,cx-5,22,G[2])
    if HX and HX.get('ykm') and kind=='cL':
        # 연개소문: 투구 없음 · 작은 검은 관 · 콧수염+턱수염 · 어깨를 덮은 검은 털 망토 · 검은 비늘 갑옷에 금빛 삼족오 메달 · 허리에 장검
        c.d.rectangle((cx-10,-10+c.OY,cx+10,7+c.OY),fill=(0,0,0,0))
        G=[(255,226,120),(232,184,52),(160,112,28)];HR=[(78,72,84),(32,28,36),(14,12,16)];IR=[(160,164,184),(104,108,128),(58,60,78)];FU=[(138,132,148),(74,70,86),(30,28,38)]
        c.r(cx-3,1,cx+3,7,SK[1]);c.r(cx-3,1,cx-3,7,SK[0]);c.p(cx-1,3,OUT);c.p(cx+1,3,OUT);c.p(cx-2,2,HR[2]);c.p(cx+2,2,HR[2])
        c.r(cx-2,5,cx-1,5,HR[1]);c.r(cx+1,5,cx+2,5,HR[1]);c.r(cx-1,6,cx+1,6,SK[1]);c.r(cx-2,7,cx+2,8,HR[1]);c.r(cx-1,8,cx+1,9,HR[1])
        c.e((cx-4,-2,cx+4,2),HR[1]);c.r(cx-4,0,cx-4,4,HR[1]);c.r(cx+4,0,cx+4,4,HR[1]);c.r(cx-3,-1,cx-1,-1,HR[0])
        c.r(cx-2,-5,cx+2,-2,HR[1]);c.r(cx-2,-5,cx-2,-2,HR[0]);c.r(cx-1,-6,cx+1,-6,HR[1])
        # 어깨 털 망토
        c.r(cx-7,9,cx+7,12,FU[1]);c.r(cx-8,10,cx-7,13,FU[1]);c.r(cx+7,10,cx+8,13,FU[1])
        for xx in range(cx-8,cx+9,2):c.p(xx,9,FU[0]);c.p(xx,13,FU[2])
        for xx in range(cx-7,cx+8,3):c.p(xx,11,FU[0]);c.p(xx+1,12,FU[0])
        c.r(cx-4,9,cx+4,10,IR[2])
        # 가슴: 검은 비늘 흉갑
        c.r(cx-3,11,cx+3,17,IR[1])
        for yy in range(11,17,2):
            for xx in range(cx-2,cx+3,2):c.p(xx,yy,IR[0])
        c.r(cx-5,13,cx-4,17,FU[1]);c.r(cx+4,13,cx+5,17,FU[1]);c.r(cx-4,11,cx-4,17,IR[2]);c.r(cx+4,11,cx+4,17,IR[2])
        # 금빛 삼족오 메달: 금테 안에 새, 아래로 세 발
        c.r(cx-2,12,cx+2,16,G[1]);c.r(cx-1,13,cx+1,15,IR[2]);c.p(cx-2,12,G[2]);c.p(cx+2,12,G[2]);c.p(cx-2,16,G[2]);c.p(cx+2,16,G[2])
        c.p(cx,12,G[0]);c.p(cx-1,13,G[0]);c.p(cx+1,13,G[0]);c.p(cx,14,G[0]);c.p(cx-1,15,G[1]);c.p(cx+1,15,G[1])
        c.r(cx-4,17,cx+4,17,G[2])
        # 뒤로 흘러내린 검은 털 망토
        c.poly([(cx-8,12),(cx-11,23),(cx-5,25),(cx-4,15)],FU[2]);c.r(cx-11,23,cx-5,23,FU[1])
        # 허리 장검
        c.r(cx+6,13,cx+8,14,SK[1]);c.r(cx+5,13,cx+5,14,G[1]);c.r(cx+8,15,cx+14,15,(190,198,212));c.r(cx+14,14,cx+14,16,G[1])
    if HX and HX.get('gch') and kind=='cL':
        # 근초고왕: 강철 투구(금 봉황 장식·앞으로 휜 금 볏) · 염소수염 · 세운 깃 · 흉갑의 금 봉황 문장 2개 · 붉은 망토 · 칠지도를 치켜든 지휘 자세
        c.d.rectangle((cx-10,-10+c.OY,cx+10,7+c.OY),fill=(0,0,0,0))
        G=[(255,226,120),(232,184,52),(160,112,28)];ST=[(176,182,198),(112,118,136),(66,70,86)];RD=[(214,70,70),(150,30,44),(96,18,30)];HR=[(78,72,84),(32,28,36),(14,12,16)]
        # 붉은 망토(뒤)
        c.poly([(cx-8,10),(cx-13,24),(cx-4,26),(cx-3,14)],RD[2]);c.poly([(cx-8,10),(cx-11,22),(cx-5,24),(cx-4,13)],RD[1])
        # 얼굴
        c.r(cx-3,1,cx+3,7,SK[1]);c.r(cx-3,1,cx-3,7,SK[0]);c.p(cx-1,3,OUT);c.p(cx+1,3,OUT);c.p(cx-2,2,HR[2]);c.p(cx+2,2,HR[2])
        c.r(cx-2,5,cx+2,5,HR[1]);c.r(cx-1,6,cx+1,6,SK[1]);c.r(cx-2,7,cx+2,7,HR[1]);c.r(cx-1,8,cx+1,9,HR[1])
        # 투구: 둥근 강철 + 금띠 + 볼가리개
        c.e((cx-5,-3,cx+5,3),ST[1]);c.r(cx-5,0,cx-4,6,ST[2]);c.r(cx+4,0,cx+5,5,ST[2]);c.r(cx-3,-2,cx-1,-1,ST[0]);c.r(cx-5,0,cx+5,0,G[1]);c.r(cx-4,1,cx+4,1,ST[2])
        c.r(cx-1,-1,cx+1,0,G[0]);c.p(cx,-1,G[2])
        c.p(cx,-4,G[1]);c.p(cx+1,-4,G[0]);c.p(cx+2,-4,G[1]);c.p(cx+3,-3,G[0]);c.p(cx+3,-2,G[2])   # 앞으로 휜 금 볏
        # 세운 깃 + 어깨받이
        c.r(cx-6,8,cx-4,11,ST[1]);c.r(cx+4,8,cx+6,11,ST[1]);c.r(cx-6,8,cx-6,11,ST[0]);c.r(cx+6,8,cx+6,11,ST[2])
        c.r(cx-8,10,cx-6,13,ST[1]);c.r(cx+6,10,cx+8,13,ST[1]);c.r(cx-8,10,cx-8,13,ST[0])
        # 흉갑: 강철 + 금 봉황 문장 2개
        c.r(cx-4,10,cx+4,17,ST[1])
        for yy in range(11,17,2):
            for xx in range(cx-3,cx+4,2):c.p(xx,yy,ST[2])
        c.r(cx-4,10,cx-4,17,ST[0]);c.r(cx+4,10,cx+4,17,ST[2])
        for mx in (cx-2,cx+2):
            c.r(mx-1,12,mx+1,15,G[1]);c.p(mx,12,G[0]);c.p(mx,15,G[2]);c.p(mx-1,13,G[0]);c.p(mx+1,14,G[0]);c.p(mx,13,ST[2]);c.p(mx,14,ST[2])
        c.r(cx-4,17,cx+4,17,G[2]);c.p(cx,17,G[0])
        # 왼팔: 앞을 가리키는 지휘 동작
        c.r(cx-14,12,cx-8,14,RD[1]);c.r(cx-14,12,cx-14,14,RD[2]);c.r(cx-16,12,cx-15,13,SK[1]);c.r(cx-17,12,cx-17,12,SK[0])
        # 칠지도: 오른손으로 높이 치켜듦 — 한 줄기 칼날에 좌우 번갈아 세 가지씩(끝까지 일곱 갈래)
        sx=cx+2
        BL=[(224,230,242),(168,174,192),(104,110,130)]
        c.r(cx+5,12,cx+10,15,RD[1]);c.r(cx+10,13,cx+11,14,SK[1])
        c.r(sx+9,10,sx+10,12,G[1]);c.r(sx+8,12,sx+11,12,G[2])   # 손잡이·날밑
        c.r(sx+9,-4,sx+9,9,BL[0]);c.r(sx+10,-3,sx+10,9,BL[2]);c.p(sx+9,-5+1,BL[0])
        for (yy,side) in ((-1,1),(1,-1),(3,1),(5,-1),(7,1),(9,-1)):
            if side>0:
                c.p(sx+10,yy,BL[1]);c.p(sx+11,yy,BL[0]);c.p(sx+12,yy,BL[0]);c.p(sx+12,yy-1,BL[0]);c.p(sx+12,yy-2,BL[1])
            else:
                c.p(sx+8,yy,BL[1]);c.p(sx+7,yy,BL[0]);c.p(sx+6,yy,BL[0]);c.p(sx+6,yy-1,BL[0]);c.p(sx+6,yy-2,BL[1])
    if HX and HX.get('ojo') and kind=='cL':
        # 온조: 검은 오라관(두 겹) + 좌우로 솟은 금 투각 관식 · 자줏빛 포(금 깃) · 흰 가죽띠 · 짧은 수염 · 기마 궁수
        c.d.rectangle((cx-10,-10+c.OY,cx+10,7+c.OY),fill=(0,0,0,0))
        G=[(255,226,120),(232,184,52),(160,112,28)];K=[(74,72,88),(30,28,38),(10,10,14)];P=[(176,84,124),(124,44,84),(76,24,54)];HR=[(70,64,72),(30,26,32),(14,12,16)]
        # 자줏빛 포가 뒤로 흘러내린 자락
        c.poly([(cx-5,9),(cx-9,21),(cx-5,23),(cx-3,14)],P[2])
        # 얼굴 + 콧수염·턱수염
        c.r(cx-3,2,cx+3,7,SK[1]);c.r(cx-3,2,cx-3,7,SK[0]);c.p(cx-1,4,OUT);c.p(cx+1,4,OUT)
        c.r(cx-2,6,cx-1,6,HR[1]);c.r(cx+1,6,cx+2,6,HR[1]);c.r(cx,7,cx,8,HR[1])
        # 오라관: 아래 큰 모자 + 위 작은 모자
        c.r(cx-4,-1,cx+4,1,K[1]);c.r(cx-3,-3,cx+3,-1,K[1]);c.r(cx-4,1,cx+4,1,K[2]);c.r(cx-4,1,cx-4,3,K[2]);c.r(cx+4,1,cx+4,3,K[2])
        c.r(cx-2,-3,cx-1,-2,K[0]);c.r(cx-3,0,cx-2,0,K[0])
        # 좌우로 솟은 금 관식(불꽃 모양 투각): 아래 받침에서 위로 휘어 오름
        for sgn in (-1,1):
            bx=cx+sgn*5
            c.r(bx-(1 if sgn>0 else 0),1,bx+(0 if sgn>0 else 1),1,G[1])
            c.p(bx,0,G[1]);c.p(bx,-1,G[0]);c.p(bx+sgn,-2,G[1]);c.p(bx+sgn,-3,G[0]);c.p(bx,-4,G[0]);c.p(bx-sgn,-4,G[2])
            c.p(bx+sgn*2,-1,G[2]) if False else None
        # 포: 자줏빛 몸통 + 금빛 깃(교임) + 흰 가죽띠
        c.r(cx-4,8,cx+4,18,P[1]);c.r(cx-4,8,cx-3,18,P[0]);c.r(cx+3,8,cx+4,18,P[2])
        for k in range(4):
            c.p(cx-3+k,8+k,G[1]);c.p(cx+3-k,8+k,G[1])
        c.p(cx,12,G[0]);c.p(cx-3,9,G[0]);c.p(cx+3,9,G[2])
        c.r(cx-4,15,cx+4,16,(236,232,220));c.r(cx-4,16,cx+4,16,(190,186,176))
        # 활을 당기는 팔(오른쪽으로 뻗음)
        c.r(cx+3,9,cx+8,10,P[1]);c.r(cx+7,9,cx+8,10,SK[1]);c.r(cx+3,10,cx+8,10,P[2])
        # 등 뒤 화살통
        c.r(cx-8,10,cx-6,20,LE[2]);c.p(cx-8,8,(214,60,54));c.p(cx-7,7,(214,60,54));c.p(cx-6,8,(150,30,36))
        # 말: 자줏빛 안장 덮개에 금 테
        c.r(ox+7,22,ox+17,24,P[1]);c.r(ox+7,24,ox+17,24,G[1])
    if HX and HX.get('djw') and kind=='cL':
        # 동천왕: 투구 없음 · 상투 + 가는 금비녀와 관식 · 짙은 청색·강철 갑옷 · 허리에 장검
        c.d.rectangle((cx-10,-10+c.OY,cx+10,7+c.OY),fill=(0,0,0,0))
        G=[(255,226,120),(232,184,52),(160,112,28)];HR=[(70,64,72),(30,26,32),(14,12,16)]
        NV=[(92,118,168),(44,62,104),(24,34,62)];SL=[(190,198,212),(130,140,158),(86,94,112)]
        c.r(cx-3,2,cx+3,7,SK[1]);c.r(cx-3,2,cx-3,7,SK[0]);c.p(cx-1,4,OUT);c.p(cx+1,4,OUT)
        c.r(cx-2,6,cx-1,6,HR[1]);c.r(cx+1,6,cx+2,6,HR[1]);c.r(cx,7,cx,8,HR[1])
        c.e((cx-4,0,cx+4,3),HR[1]);c.r(cx-4,1,cx+4,1,HR[1]);c.r(cx-3,0,cx-1,0,HR[0])
        c.r(cx-5,2,cx-4,9,HR[1]);c.r(cx+4,2,cx+5,9,HR[1]);c.r(cx-5,9,cx-5,11,HR[2]);c.r(cx+5,9,cx+5,11,HR[2])
        c.r(cx-1,-3,cx+1,0,HR[1]);c.p(cx-1,-3,HR[0])
        c.r(cx-2,-1,cx+2,0,SL[1]);c.p(cx,-1,G[0]);c.r(cx-4,-1,cx-3,-1,G[1]);c.r(cx+3,-1,cx+5,-1,G[1])
        # 갑옷: 청색 어깨받이, 강철 비늘, 가슴의 금빛 말 문양
        c.r(cx-4,8,cx+4,9,NV[1]);c.r(cx-5,8,cx-3,10,SL[1]);c.r(cx+3,8,cx+5,10,SL[1]);c.p(cx-5,8,SL[0]);c.p(cx+5,8,SL[0])
        c.r(cx-4,10,cx+4,17,SL[2])
        for yy in range(10,17,2):
            for xx in range(cx-3,cx+4,2):c.p(xx,yy,SL[1])
        c.r(cx-1,12,cx+1,14,G[1]);c.p(cx,12,G[0]);c.p(cx,14,G[2])
        c.r(cx-4,14,cx+4,14,NV[2]) if False else None
        c.r(cx-4,17,cx+4,17,G[2])
        # 어깨에서 흘러내린 짙은 청색 망토
        c.poly([(cx-5,9),(cx-9,22),(cx-5,24),(cx-3,14)],NV[1]);c.r(cx-9,22,cx-5,22,G[2])
        # 허리 장검(손잡이를 쥔 채 칼집을 말 옆으로)
        c.r(cx+6,13,cx+8,14,SK[1]);c.r(cx+5,13,cx+5,14,G[1]);c.r(cx+8,15,cx+14,15,(190,198,212));c.r(cx+14,14,cx+14,16,G[1])
    if HX and HX.get('jm') and kind=='cL':
        # 주몽: 투구 없음 · 상투 + 붉은 머리띠(황금 원형 장식) · 붉고 검은 갑옷 · 활 겨눔(얼굴이 활 방향)
        c.d.rectangle((cx-10,-10+c.OY,cx+10,7+c.OY),fill=(0,0,0,0))
        BK=[(70,60,66),(34,30,36),(18,16,20)];RD=[(240,96,80),(200,40,40),(140,24,30)];G=[(255,226,120),(232,184,52),(160,112,28)]
        # 얼굴(오른쪽 활 방향을 향함)
        c.r(cx-2,2,cx+4,8,SK[1]);c.r(cx-2,2,cx-2,8,SK[0]);c.p(cx+1,4,OUT);c.p(cx+3,4,OUT)
        c.r(cx+1,3,cx+4,3,BK[2]);c.r(cx,6,cx+4,6,(40,30,28));c.r(cx+1,8,cx+3,9,(40,30,28))
        # 머리카락: 상투 + 뒤로 흐르는 긴 머리
        c.e((cx-4,-1,cx+4,3),BK[1]);c.r(cx-5,1,cx-4,9,BK[1]);c.r(cx-6,5,cx-5,11,BK[2]);c.r(cx-3,-1,cx-1,0,BK[0])
        c.e((cx-2,-4,cx+2,0),BK[1]);c.p(cx-1,-3,BK[0]);c.r(cx-3,0,cx+3,0,BK[1])
        # 붉은 머리띠와 황금 원형 장식, 뒤로 늘어진 띠 끝
        c.r(cx-4,1,cx+4,2,RD[1]);c.r(cx-4,1,cx+4,1,RD[0]);c.r(cx-5,2,cx-4,3,RD[2]);c.p(cx+1,1,G[0]);c.p(cx+1,2,G[1]);c.p(cx+2,1,G[1]);c.p(cx+2,2,G[2])
        c.poly([(cx-5,2),(cx-9,5),(cx-8,8),(cx-5,5)],RD[2])
        # 갑옷: 붉은 옷 위에 검은 찰갑, 황금 어깨 장식과 용 문양
        c.r(cx-4,8,cx+4,18,RD[2]);c.r(cx-4,9,cx+4,18,BK[1])
        for yy in range(10,18,2):
            for xx in range(cx-3,cx+4,2):c.p(xx,yy,RD[1])
        c.r(cx-4,8,cx+4,9,RD[1]);c.r(cx-5,8,cx-3,10,G[1]);c.r(cx+3,8,cx+5,10,G[1]);c.p(cx-5,8,G[0]);c.p(cx+5,8,G[0])
        c.r(cx-1,12,cx+1,14,G[1]);c.p(cx,12,G[0]);c.p(cx,14,G[2])
        c.r(cx-4,15,cx+4,15,G[2])
        # 활 쏘는 팔(오른쪽으로 뻗음) 장갑
        c.r(cx+3,9,cx+8,10,RD[1]);c.r(cx+7,9,cx+9,10,BK[2])
        c.r(cx+8,8,cx+9,9,G[1])
        # 등 뒤 화살통
        c.r(cx-8,10,cx-6,20,LE[2]);c.p(cx-8,8,RD[0]);c.p(cx-7,7,RD[0]);c.p(cx-6,8,RD[1])
        # 말: 붉은 안장 덮개
        c.r(ox+7,22,ox+17,24,RD[1]);c.r(ox+7,24,ox+17,24,G[1])
    if pcm and PCN:pchead(c,cx,4 if zz else -1,PCN)
    return c.out()
def mknv(col):
    t=T(col);c=C(40,36)
    # 선체
    c.poly([(2,22),(38,22),(33,31),(8,31)],(110,74,46));c.r(3,22,37,23,(150,106,66));c.r(9,29,32,31,(70,46,30))
    for x in range(8,34,6):c.r(x,25,x,28,(80,54,34))
    c.poly([(2,22),(0,19),(4,22)],(150,106,66));c.poly([(38,22),(40,18),(36,22)],(150,106,66))
    # 돛대와 돛
    c.r(19,2,20,22,LE[1]);c.poly([(21,4),(33,8),(33,19),(21,20)],t[1]);c.poly([(21,4),(26,6),(26,20),(21,20)],t[0]);c.r(21,12,33,12,t[2])
    c.r(18,1,23,2,GO[1]);c.poly([(19,1),(12,3),(19,5)],t[1])
    # 병사
    c.r(10,15,13,21,t[2]);c.r(10,12,13,15,SK[1]);c.r(10,10,13,12,ME[1])
    c.r(27,22,28,23,(0,0,0))
    # 물결
    for x in range(0,40,8):c.r(x,32,x+4,32,(150,200,230))
    return c.out()
def mkpcs(col):
    outfit,accent,hair=col
    t=T(outfit);ac=T(accent);c=C(32,36);cx=16
    # 도포(긴 옷)
    c.poly([(cx-6,13),(cx+6,13),(cx+8,31),(cx-8,31)],t[1]);c.poly([(cx-6,13),(cx-3,13),(cx-6,31),(cx-8,31)],t[0]);c.poly([(cx+4,13),(cx+6,13),(cx+8,31),(cx+5,31)],t[2])
    c.r(cx-1,13,cx+1,31,t[2]);c.r(cx-6,21,cx+6,22,ac[1]);c.p(cx,21,GO[0])
    c.r(cx-4,13,cx+4,14,ac[0])
    c.r(cx-8,14,cx-6,24,t[2]);c.r(cx+6,14,cx+8,24,t[2]);c.p(cx-8,25,SK[1]);c.p(cx+8,25,SK[1])
    c.r(cx-4,30,cx-1,31,LE[2]);c.r(cx+1,30,cx+4,31,LE[2])
    # 얼굴 + 머리 + 관
    c.r(cx-4,3,cx+4,12,SK[1]);c.r(cx-4,3,cx-3,12,SK[0]);c.p(cx-1,8,OUT);c.p(cx+1,8,OUT)
    hr=T(hair);c.e((cx-5,0,cx+5,6),hr[1]);c.r(cx-5,3,cx-4,10,hr[2]);c.r(cx+4,3,cx+5,9,hr[2]);c.r(cx-3,1,cx-1,2,hr[0]);c.r(cx-5,4,cx+5,4,ac[1]);c.p(cx,4,GO[0])
    # 부채(오른손)와 두루마리(왼손)
    c.poly([(cx+9,15),(cx+14,13),(cx+15,19),(cx+10,21)],(240,236,220));c.r(cx+9,15,cx+10,21,LE[1]);c.p(cx+12,16,ac[1]);c.p(cx+12,17,ac[1])
    c.r(cx-11,17,cx-8,23,(226,214,176));c.r(cx-11,17,cx-8,17,LE[1]);c.r(cx-11,23,cx-8,23,LE[1])
    if PCN:pchead(c,cx,3,PCN)
    return c.out()
def mkpc(col):
    outfit,accent,hair=col
    t=T(outfit);ac=T(accent);c=C(32,36);cx=16
    c.poly([(cx-6,14),(cx+6,14),(cx+9,30),(cx-9,30)],ac[2]);c.r(cx-9,30,cx+9,30,ac[2])
    foot(c,cx,t,helm=ME)
    # 투구 대신 머리카락과 머리띠
    c.r(cx-4,3,cx+4,10,SK[1]);c.r(cx-4,3,cx-3,10,SK[0]);c.p(cx-1,8,OUT);c.p(cx+1,8,OUT)
    hr=T(hair);c.e((cx-5,1,cx+5,7),hr[1]);c.r(cx-5,3,cx-4,10,hr[2]);c.r(cx+4,3,cx+5,9,hr[2]);c.r(cx-3,2,cx-1,3,hr[0]);c.r(cx-5,5,cx+5,5,ac[1]);c.p(cx,5,GO[0])
    c.r(cx-3,13,cx+3,13,ac[1])
    c.r(cx+8,8,cx+8,26,(236,240,246));c.r(cx+7,26,cx+9,26,GO[1]);c.r(cx+8,27,cx+8,28,LE[2])
    c.poly([(cx-7,20),(cx-10,22),(cx-7,25)],GO[1])
    return c.out()
if __name__=='__main__':
    cols=json.load(open('/tmp/faccol.json'))
    os.makedirs('out',exist_ok=True)
    for fac,col in cols.items():
        for k in ('sw','sp','bw','hv','ld','sg','cl','ch','cL'):
            mk(k,tuple(col)).save(f'out/{k}-{fac}.png',optimize=True)
    sh=Image.new('RGBA',(9*44*1,2*40),(100,128,72,255))
    for r,fac in enumerate(('sil','gog')):
        for i,k in enumerate(('sw','sp','bw','hv','ld','sg','cl','ch','cL')):
            im=mk(k,tuple(cols[fac]));sh.alpha_composite(im,(i*44+2,r*40+2))
    sh.resize((sh.width*4,sh.height*4),Image.NEAREST).convert('RGB').save('retro.png')
    print(len(os.listdir('out')))
