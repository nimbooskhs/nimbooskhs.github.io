import re
import os
d=os.path.dirname(os.path.abspath(__file__))+'/'
r=lambda f:open(d+f,encoding='utf-8').read()
body=r('body.html').replace('<div class="goal" id="goal"></div>','').replace('<p id="sub"></p>','<p id="sub"></p><p class="goal2" id="goal"></p>')
css=r('base.css')+r('extra.css')+".goal2{margin:6px 0 0;font-size:13px;color:#e6d9a8;line-height:1.6;max-width:640px}.goal2 b{color:#f0d37a;margin-right:6px}.tok.boat .spr{height:84%}.tok.boat::after{content:'';position:absolute;left:4%;right:4%;bottom:6%;height:26%;background:linear-gradient(#8a6238,#5a3c20);border:2px solid #24170b;border-radius:2px 2px 50% 50%/2px 2px 100% 100%;z-index:-1}.tok.boat::before{display:none}\n"
js_head="(() => {\n"
script=js_head+r('data.js')+"\n"+r('story.js')+"\n"+r('engine1.js')+"\n"+r('terrain.js')+"\n"+r('engine2.js')+"\n"+r('engine3.js')
# engine3 closes with </script> marker: strip it
script=script.replace("</script>\n","")
html=f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>전쟁의 달인 (1차 테스트판)</title>
<meta name="claude:search" content="전쟁의 달인 1차 테스트판. 조조전 방식의 턴제 격자 전술 역사 전투 게임. 지역과 나라를 고르고 그 나라의 역사 속 전투를 차례대로 치른다. 동아시아의 한국 편(고구려 살수대첩 안시성 평양성, 백제 평양성 황산벌 백강, 신라 관산성 황산벌 기벌포)을 플레이할 수 있고 중국 일본 아시아 유럽은 준비 중이다. PC와 모바일에서 플레이한다.">
<style>
{css}</style>
</head>
<body>
{body}
<script>
{script}</script>
</body>
</html>
'''
open(d+'../index.html','w',encoding='utf-8').write(html)
print(len(html))
