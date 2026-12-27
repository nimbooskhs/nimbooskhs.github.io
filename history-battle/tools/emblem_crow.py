import cairosvg
G='#e8c26a'; K='#14100c'
import math
def feathers(ox,oy,specs):
    out=''
    for ang,ln,w in specs:
        a=math.radians(ang); ex=ox+ln*math.cos(a); ey=oy-ln*math.sin(a)
        nx=-math.sin(a)*w; ny=-math.cos(a)*w
        mx=ox+ln*.55*math.cos(a); my=oy-ln*.55*math.sin(a)
        out+='<path d="M%.1f %.1fQ%.1f %.1f %.1f %.1fQ%.1f %.1f %.1f %.1fZ"/>'%(ox,oy,mx+nx*1.6,my+ny*1.6,ex,ey,mx-nx*1.6,my-ny*1.6,ox,oy)
    return out
def dbl(d,w):  # gold-outlined black stroke
    return '<path d="%s" stroke="%s" stroke-width="%s"/><path d="%s" stroke="%s" stroke-width="%s"/>'%(d,G,w+1.8,d,K,w)
legs="M27 41C26 45 23 48 20 49.5 17 50.5 14 51 12 53M20 49.5L18 54.5M20 49.5L23 54M32 43C32 46 31 49 30 51 28 53 25 53 23 54M30 51L29 56M30 51L33 55M37 41C38 45 41 47 43 49 46 50 48 51 50 53M43 49L42 54M43 49L46 54"
body=('<circle cx="32" cy="32" r="29" fill="#6e1414" stroke="%s" stroke-width="3"/><circle cx="32" cy="32" r="23" fill="#9a2a1c"/>'%G+
'<g transform="translate(32 33) scale(.86) translate(-32 -32)">'
'<g fill="%s" stroke="%s" stroke-width=".9" stroke-linejoin="round" stroke-linecap="round">'%(K,G)+
# back wing
feathers(26,34,[(160,19,3.2),(142,21,3.2),(124,22,3.2),(106,21,3.4),(90,17,3.4)])+
# tail plumes
'<path d="M38 39C45 37 52 39 57 44 58 46 56 47 54 46 49 44 44 44 38 43Z"/><path d="M36 42C42 44 46 48 45 53 44 55 42 54 41 52 39 48 37 46 33 44Z"/>'
'</g>'
'<g stroke-linecap="round" stroke-linejoin="round" fill="none"><path stroke="%s" stroke-width="3.6" d="%s"/><path stroke="%s" stroke-width="2" d="%s"/></g>'%(G,legs,K,legs)+
'<g fill="%s" stroke="%s" stroke-width=".9" stroke-linejoin="round" stroke-linecap="round">'%(K,G)+
# body
'<path d="M21 35C21 30 26 28 31 30 37 32 42 36 41 40 38 44 29 44 25 41 22 39 21 37 21 35Z"/>'+
# front wing
feathers(30,35,[(78,27,3.4),(58,29,3.4),(40,28,3.4),(22,25,3.4),(6,20,3.4)])+
'</g>'
'<g stroke-linecap="round" fill="none">'+dbl("M28 36C22 33 26 27 25 22C24 19 24 17 24.5 14",4)+dbl("M26 11C29 7 34 8 36 12",1.2)+'</g>'
'<g fill="%s" stroke="%s" stroke-width=".9" stroke-linejoin="round"><circle cx="24" cy="13" r="3.4"/><path d="M21 12C18 12 16 13.5 14.5 17 17.5 16.2 19.5 15.8 21.8 15.2Z"/></g>'%(K,G)+
'<circle cx="23.2" cy="12.3" r=".8" fill="%s"/>'%G+
'</g>')
svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="512" height="512"><rect width="64" height="64" fill="#2c4a4a"/>'+body+'</svg>'
cairosvg.svg2png(bytestring=svg.encode(),write_to='/tmp/crow5.png')
from PIL import Image
im=Image.open('/tmp/crow5.png').convert('RGB')
s=im.resize((50,50),Image.LANCZOS).resize((200,200),Image.NEAREST)
a=Image.new('RGB',(720,512));a.paste(im,(0,0));a.paste(s,(520,0));a.save('/tmp/crow5_both.png')
open('/tmp/crow5_body.txt','w').write(body)
