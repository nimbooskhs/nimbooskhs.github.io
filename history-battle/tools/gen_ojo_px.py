import sys,re,json,base64,io;sys.path.insert(0,'/tmp/px')
import retro
from PIL import Image
def enc(im):
    q=im.quantize(colors=48,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE)
    b=io.BytesIO();q.save(b,'PNG',optimize=True);return base64.b64encode(b.getvalue()).decode()
retro.HX=dict(helm=retro.ME,plume=None,beard=False,bc=(60,44,36),look='',cloak=(124,44,84),hat=None,acc=(200,60,60),sash=None,
  patch=False,gwt=False,jm=False,djw=False,ejm=False,asj=False,ykm=False,gch=False,ojo=True,wp='bow')
im=retro.mk('cL',(124,44,84)); retro.HX=None
b64=enc(im)
p='/home/claude/game/src/px_data.js'; s=open(p).read()
n=len(re.findall(r'"h-ojo":"[^"]*"',s)); assert n==1,n
s=re.sub(r'"h-ojo":"[^"]*"','"h-ojo":"'+b64+'"',s,count=1); open(p,'w').write(s)
# 미리보기
old=None
big=Image.new('RGBA',(60,52),(100,128,72,255)); big.alpha_composite(im.convert('RGBA'),(10,6))
big.resize((360,312),Image.NEAREST).convert('RGB').save('/tmp/ojo_sprite.png'); print('ok',im.size)
