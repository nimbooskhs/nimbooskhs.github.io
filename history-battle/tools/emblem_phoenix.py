import math
G='#e8c26a'; G2='#c99a3e'; D='#24102e'
def f(n): return ('%.1f'%n).rstrip('0').rstrip('.')
def feather(b,t,w,k=.3):
    mx,my=(b[0]+t[0])/2,(b[1]+t[1])/2
    dx,dy=t[0]-b[0],t[1]-b[1]; L=math.hypot(dx,dy); nx,ny=-dy/L,dx/L
    c1=(mx+nx*w,my+ny*w); c2=(mx-nx*w*k,my-ny*w*k)
    return 'M%s %sQ%s %s %s %sQ%s %s %s %sZ'%tuple(map(f,(b[0],b[1],c1[0],c1[1],t[0],t[1],c2[0],c2[1],b[0],b[1])))
def vein(b,t,bend):
    mx,my=(b[0]+t[0])/2,(b[1]+t[1])/2
    dx,dy=t[0]-b[0],t[1]-b[1]; L=math.hypot(dx,dy); nx,ny=-dy/L,dx/L
    return 'M%s %sQ%s %s %s %s'%tuple(map(f,(b[0],b[1],mx+nx*bend,my+ny*bend,t[0],t[1])))
mir=lambda p:(64-p[0],p[1])
sh=(29,36)
tips=[(4,40),(3,29),(8,18),(16,10),(25,7)]
ws=[7,7,7,6.5,5.5]
W=''; V=''
for t,w in zip(tips,ws):
    W+='<path d="%s"/>'%feather(sh,t,w,.2)+'<path d="%s"/>'%feather(mir(sh),mir(t),-w,.2)
    V+='<path d="%s"/>'%vein(sh,t,w*.55)+'<path d="%s"/>'%vein(mir(sh),mir(t),-w*.55)
tb=(32,43); tt=[(32,61.5),(22,59),(42,59),(14.5,52),(49.5,52)]; tw=[4.5,5,-5,5,-5]
T=''; TV=''
for t,w in zip(tt,tw):
    T+='<path d="%s"/>'%feather(tb,t,w,.5); TV+='<path d="%s"/>'%vein(tb,t,w*.3)
body=f'''<g stroke="{D}" stroke-width=".9" stroke-linejoin="round" stroke-linecap="round">
<g fill="{G2}">{T}</g><g fill="{G}">{W}</g>
<g fill="none" stroke="{D}" stroke-width=".6" opacity=".8">{V}{TV}</g>
<path fill="{G}" d="M32 30C26 30 25 37 27 42 29 46 35 46 37 42 39 37 38 30 32 30Z"/>
<path fill="none" stroke="{D}" stroke-width="4.8" d="M31 33C26 29 31 25 32.5 22"/><path fill="none" stroke="{G}" stroke-width="3.2" d="M31 33C26 29 31 25 32.5 22"/>
<circle cx="32" cy="17" r="3.6" fill="{G}"/><path fill="{G}" d="M34.9 15.6L40.5 17.3 34.9 19Z"/>
<path fill="none" stroke="{G}" stroke-width="1.6" d="M30.4 14.2C28.6 10.8 30.6 7.6 34 6.4M32 13.6C32.4 9.6 35 6.4 38.6 5.8M33.8 14.2C36.4 11.6 40 10.8 42.6 11.4"/>
<circle cx="33.4" cy="16.4" r=".85" fill="{D}" stroke="none"/></g>'''.replace('\n','')
disc='<circle cx="32" cy="32" r="29" fill="#3b1c4a" stroke="#e8c26a" stroke-width="3"/><circle cx="32" cy="32" r="23.5" fill="#55296b"/>'
out=disc+'<g transform="translate(32 33) scale(.88) translate(-32 -33)">'+body+'</g>'
open('/tmp/phx_body.txt','w').write(out)
open('/tmp/phx.html','w').write('<body style="margin:0;background:#1b6670"><svg width="384" height="384" viewBox="0 0 64 64">%s</svg><svg width="64" height="64" viewBox="0 0 64 64">%s</svg></body>'%(out,out))
