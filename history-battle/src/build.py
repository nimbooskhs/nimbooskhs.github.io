import re
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d=ROOT+'/src/'
r=lambda f:open(d+f,encoding='utf-8').read()
body=r('body.html')
css=r('base.css')+r('extra.css')+".goal2{margin:6px 0 0;font-size:13px;color:#e6d9a8;line-height:1.6;max-width:640px}.goal2 b{color:#f0d37a;margin-right:6px}.tok.boat .spr{height:84%}.tok.boat::after{content:'';position:absolute;left:4%;right:4%;bottom:6%;height:26%;background:linear-gradient(#8a6238,#5a3c20);border:2px solid #24170b;border-radius:2px 2px 50% 50%/2px 2px 100% 100%;z-index:-1}.tok.boat::before{display:none}\n"
js_head="(() => {\n"
e3=r('engine3.js'); k=e3.rindex('})();'); e3=e3[:k]+r('duel.js')+"\n"+e3[k:]
script=js_head+r('data.js')+"\n"+r('gsk_data.js')+"\n"+r('gsk2_data.js')+"\n"+r('bae_data.js')+"\n"+r('bgsk_data.js')+"\n"+r('sil_data.js')+"\n"+r('ssil_data.js')+"\n"+r('tot_data.js')+"\n"+r('jh_data.js')+"\n"+r('ch_data.js')+"\n"+r('qin_data.js')+"\n"+r('zg_data.js')+"\n"+r('cq_data.js')+"\n"+r('old_data.js')+"\n"+r('story.js')+"\n"+r('gsk_story.js')+"\n"+r('gsk2_story.js')+"\n"+r('bae_story.js')+"\n"+r('bgsk_story.js')+"\n"+r('sil_story.js')+"\n"+r('ssil_story.js')+"\n"+r('tot_story.js')+"\n"+r('jh_story.js')+"\n"+r('ch_story.js')+"\n"+r('sam_story.js')+"\n"+r('qin_story.js')+"\n"+r('zg_story.js')+"\n"+r('cq_story.js')+"\n"+r('old_story.js')+"\n"+r('chap_art.js')+"\n"+r('chap_story.js')+"\n"+r('big_story.js')+"\n"+r('plan.js')+"\n"+r('px_data.js')+"\n"+r('engine1.js')+"\n"+r('terrain.js')+"\n"+r('game.js')+"\n"+r('engine2.js')+"\n"+e3
# engine3 closes with </script> marker: strip it
script=script.replace("</script>\n","")
html=f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#1d1a16">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-192.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>전쟁의 달인 - 한국편</title>
<meta name="claude:search" content="전쟁의 달인 한국편. 호국무사를 만들어 한국사의 위인들과 함께 전투를 치르고 레벨을 올린다. 한국사 편(고구려 살수대첩 안시성 평양성, 백제 평양성 황산벌 백강, 신라 관산성 황산벌 기벌포)을 플레이할 수 있고 중국 일본 아시아 유럽은 준비 중이다. PC와 모바일에서 플레이한다.">
<style>
{css}</style>
</head>
<body>
{body}
<script src="portraits.js"></script>
<script>
{script}</script>
<script>if('serviceWorker' in navigator&&location.protocol.startsWith('http')&&location.hostname.endsWith('github.io'))window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{{}}));</script>
</body>
</html>
'''
open(ROOT+'/index.html','w',encoding='utf-8').write(html)
print(len(html))
