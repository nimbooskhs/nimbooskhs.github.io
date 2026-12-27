import json
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.utils import get_column_letter as L
d=json.load(open('/tmp/dump.json'));JOIN=set(json.load(open('/tmp/join2.json')).keys());EN=json.load(open('/tmp/enemy_ids2.json'));PE,EE,TT=EN['P'],EN['E'],EN['T']
H,S,K,CLS,Q,TERR,SP,FAC=d['H'],d['SPEC'],d['KIND'],d['CLS'],d['Q'],d['TERR'],d['SPELLS'],d['FAC']
CN={'inf':'보병','arc':'궁병','cav':'기병','sag':'책사','nav':'전함','gm':'호국무사'}
F='Arial'
CHM=json.load(open('/tmp/chmap.json'));JOINB=json.load(open('/tmp/join2.json'))
def pyeon(bs):
    c={}
    for b in bs:
        n,l=CHM.get(b,[99,'기타']);c.setdefault((n,l),0);c[(n,l)]+=1
    return ', '.join('%s %d전'%(l,v) for (n,l),v in sorted(c.items())),(min([n for n,l in c]) if c else 99)
NEWR=15
hf=Font(name=F,bold=True,color='FFFFFF');hfill=PatternFill('solid',fgColor='3A4A5A')
edfill=PatternFill('solid',fgColor='FFF7D6')   # 수정 가능 칸
bf=Font(name=F,size=10);blue=Font(name=F,size=10,color='0000FF');gray=Font(name=F,size=10,color='808080')
thin=Side(style='thin',color='D0D0D0');bd=Border(left=thin,right=thin,top=thin,bottom=thin)
wb=Workbook()
def sheet(name,head,widths,rows,editcols=(),freeze='C2',wrapcols=()):
    ws=wb.create_sheet(name)
    ws.append(head)
    for c in range(1,len(head)+1):
        x=ws.cell(1,c);x.font=hf;x.fill=hfill;x.alignment=Alignment(horizontal='center',vertical='center',wrap_text=True);x.border=bd
    for r in rows:ws.append(r)
    for row in ws.iter_rows(min_row=2,max_row=ws.max_row,max_col=len(head)):
        for x in row:
            x.font=bf;x.border=bd;x.alignment=Alignment(vertical='top',wrap_text=(x.column in wrapcols))
            if x.column in editcols:x.fill=edfill;x.font=blue
    for i,w in enumerate(widths,1):ws.column_dimensions[L(i)].width=w
    ws.row_dimensions[1].height=30
    ws.freeze_panes=freeze;ws.auto_filter.ref=ws.dimensions
    return ws
# --- 이름 목록
clsn=[CN[k] for k in ['inf','arc','cav','sag','nav']]
spn=[v['n'] for v in S.values()]; kn=[v['n'] for v in K.values()]
spby={k:v['n'] for k,v in S.items()};kby={k:v['n'] for k,v in K.items()}
# --- 안내
ws=wb.active;ws.title='사용 안내'
txt=['전쟁의 달인 - 한국편  인물·병종·특성 정리표',
'',
'■ 시트 구성',
' · 장수 시트는 편별로 나뉘어 있습니다(1 고구려편, 2 천계·고구려편, 3 백제편 … 7 종장, 백강 전투(백제 별도), 미배치). 한 장수는 처음 나오는 편의 시트에 한 번만 있습니다(여러 편에 나와도 능력치를 한곳에서만 고치면 됩니다). 맨 오른쪽 "나온 편" 칸에 나오는 편이 모두 적혀 있고, "구분" 칸에 아군(동료)·우군·적군이 적혀 있습니다. 아군(동료)은 전투 중 동료로 합류해 계속 함께 하는 장수(호국무사 제외), 우군은 특정 전투에서만 아군 편으로 싸우는 장수, 적군은 그 외 모든 장수입니다.',
' · 일반병 병종: 보병·궁병·기병·책사·전함의 기본 능력치(보통/정예/지친)와 이동·사거리·방어.',
' · 병종 특성(특수병종): 장수에게 붙는 특수병종과 수치. 인물 특성: 장수 개인 특성. 특성 총목록: 위 둘을 합쳐 한눈에.',
' · 책략: 책략 이름·기력·위력·사용 지형. 상성·지형: 병종 상성과 지형별 이동 비용·방어.',
'',
'■ 수정 방법',
' · 연한 노란색 칸이 수정해도 되는 칸이고, 글자는 파란색입니다. 회색 칸(ID·설명)은 건드리지 마세요(설명은 선택한 특성에 맞춰 자동으로 바뀝니다).',
' · 병종·특수병종·인물 특성 칸은 드롭다운으로 고릅니다. 없는 특성은 "특성 새로 만들기" 칸에 적어 주세요.',
' · 칭호 칸(장수 시트): 게임 화면에 "이름(칭호)"로 표시됩니다. 옆의 "게임 표시(미리보기)" 칸에서 결과를 바로 볼 수 있고, 칭호가 특수병종 이름과 같으면 ⚠가 뜹니다. 칭호는 비워 두어도 됩니다(이름만 표시).',
' · 이동력·사거리: 일반병 병종 시트와 병종 특성 시트의 노란 칸에서 직접 고치세요. 병종 특성 시트에는 기본 병종 값이 이미 반영된 최종 값이 들어 있습니다.',
' · 병종 추가·변경: 병종 특성 시트 맨 아래 연두색 줄에 새 병종을 적고, 기존 병종은 노란 칸을 고친 뒤 "요청" 칸에서 수정·삭제를 고르세요. 전용 세력(나라·세력 전용 병종)도 적을 수 있습니다.',
' · 맨 오른쪽 "수정 메모" 칸에 이유나 요청을 적어 주시면 검토에 도움이 됩니다.',
'',
'■ 반영 절차',
' · 수정해서 올려 주시면 제가 원본과 칸 단위로 비교해서 바뀐 곳을 목록으로 정리해 드립니다.',
' · 능력치·병종·기존 특성의 교체는 코드에 반영하고, 검증과 시뮬레이션으로 난이도 변화를 확인한 뒤 올립니다.',
' · 새 특성이나 새 병종처럼 엔진 규칙을 새로 짜야 하는 항목은 규칙을 먼저 정해서 확인받고 반영합니다.',
'',
'■ 읽는 법',
' · 능력치 5종 = 통솔, 무력, 지력, 민첩, 행운. 병종 칸은 기본 병종, 특수병종 칸은 그 위에 얹는 변형입니다.',
' · 장수 수: @@COUNT@@']
for t in txt:ws.append([t])
ws['A1'].font=Font(name=F,bold=True,size=14)
for r in range(2,ws.max_row+1):ws.cell(r,1).font=Font(name=F,size=10,bold=ws.cell(r,1).value.startswith('■'))
ws.column_dimensions['A'].width=130
# --- 장수 시트
def hgroups():
    G={};order=['1 고구려편','2 천계·고구려편','3 백제편','4 천계·백제편','5 신라편','6 천계·신라편','7 종장','8 백강 전투(백제 별도)','미배치 장수']
    SN={'고구려편':'1 고구려편','천계·고구려편':'2 천계·고구려편','백제편':'3 백제편','천계·백제편':'4 천계·백제편','신라편':'5 신라편','천계·신라편':'6 천계·신라편','종장':'7 종장','백제 (별도 트랙)':'8 백강 전투(백제 별도)'}
    for k,v in H.items():
        inj=k in JOIN; fr=(k in PE) and not inj; en=(k in EE) and not inj
        gu=[]
        if inj:gu.append('아군(동료)')
        if fr:gu.append('우군')
        if en:gu.append('적군')
        if not gu:gu.append('적군' if False else '미배치')
        bsj=JOINB.get(k,[]) if inj else []
        bsf=PE.get(k,[]) if fr else []
        bse=EE.get(k,[]) if en else []
        allb=bsj+bsf+bse
        labs=sorted({tuple(CHM.get(b,[99,'기타'])) for b in allb})
        grp=SN.get(labs[0][1],'미배치 장수') if labs else '미배치 장수'
        parts=[]
        for t,bs in (('합류',bsj),('우군',bsf),('적군',bse)):
            if bs:parts.append(t+' '+pyeon(bs)[0])
        pe=' / '.join(parts)
        if inj: memo='화랑' if v.get('hwarang') else ''
        else:
            m=[]
            if fr:m.append('우군 %d전투: '%len(bsf)+', '.join(TT[x] for x in bsf[:3])+(' 외' if len(bsf)>3 else ''))
            if en:m.append('적군 %d전투: '%len(bse)+', '.join(TT[x] for x in bse[:3])+(' 외' if len(bse)>3 else ''))
            memo=' / '.join(m) if m else '전투에 배치되지 않음'
        rk={'아군(동료)':0,'우군':1,'적군':2,'미배치':3}[gu[0]]
        G.setdefault(grp,[]).append(((rk,len(G.get(grp,[]))),[k,v['name'],'',None,FAC.get(v['fac'],v['fac']),CN[v['cls']],spby.get(v.get('sp'),''),*v['st'],kby.get(v.get('kind'),''),None,None,memo,'','',pe,' / '.join(gu)]))
    return [(n,[r for _,r in sorted(G[n],key=lambda t:t[0])]) for n in order if n in G]
head=['ID','이름','칭호','게임 표시(미리보기)','소속','병종','특수병종','통솔','무력','지력','민첩','행운','인물 특성','특수병종 설명','인물 특성 설명','등장 전투 / 비고','특성 새로 만들기','수정 메모','나온 편 (필터용)','구분\n(아군·우군·적군)']
w=[8,16,14,26,12,9,12,7,7,7,7,7,14,48,44,40,18,24,34,14]
def addhero(name,rows):
    wsx=sheet(name,head,w,rows,editcols=(3,6,7,8,9,10,11,12,13,17,18),wrapcols=(14,15,16,19))
    wsx.row_dimensions[1].height=40
    n=wsx.max_row
    for r in range(2,n+1):
        wsx.cell(r,4).value='=B%d&IF(C%d="","","("&C%d&")")&IF(AND(C%d<>"",C%d=G%d),"  ⚠ 칭호가 특수병종명과 같음","")'%(r,r,r,r,r,r)
        wsx.cell(r,14).value='=IFERROR(INDEX(\'병종 특성\'!$H$2:$H$%d,MATCH(G%d,\'병종 특성\'!$B$2:$B$%d,0)),"")'%(len(S)+1+NEWR,r,len(S)+1+NEWR)
        wsx.cell(r,15).value='=IFERROR(INDEX(\'인물 특성\'!$C$2:$C$%d,MATCH(M%d,\'인물 특성\'!$B$2:$B$%d,0)),"")'%(len(K)+1,r,len(K)+1)
        for c in (4,14,15,19,20):wsx.cell(r,c).font=gray;wsx.cell(r,c).fill=PatternFill()
    dv1=DataValidation(type='list',formula1='"%s"'%','.join(clsn),allow_blank=True);dv1.add('F2:F%d'%n)
    dv2=DataValidation(type='list',formula1="='병종 특성'!$B$2:$B$%d"%(len(S)+1+NEWR),allow_blank=True);dv2.add('G2:G%d'%n)
    dv3=DataValidation(type='list',formula1="='인물 특성'!$B$2:$B$%d"%(len(K)+1),allow_blank=True);dv3.add('M2:M%d'%n)
    for dv in(dv1,dv2,dv3):wsx.add_data_validation(dv)
    return wsx
HG=hgroups()
for nm,rws in HG:addhero(nm,rws)
HSHEETS=[nm for nm,_ in HG]
# --- 일반병 병종
rows=[]
for c in ['inf','arc','cav','sag','nav']:
    q=Q
    cl=CLS[c]
    for tier,tn in (('n','보통'),('e','정예'),('w','지친')):
        rows.append([c,CN[c],tn,*q[tier][c],cl['mov'],cl['min'],cl['max'],cl['defB'],CN.get(d['BEATS'].get(c),'') if c in d['BEATS'] else '','' ])
cl=CLS['gm'];rows.append(['gm','호국무사','주인공',None,None,None,None,None,cl['mov'],cl['min'],cl['max'],cl['defB'],'','화계·회복계 사용, 기력 계수 %s'%cl.get('mpK')])
sheet('일반병 병종',['ID','병종','등급','통솔','무력','지력','민첩','행운','이동','사거리 최소','사거리 최대','방어 보정','이기는 병종','비고 / 수정 메모'],[7,11,9,7,7,7,7,7,7,10,10,10,12,40],rows,editcols=(4,5,6,7,8,9,10,11,12,14),freeze='D2')
# --- 병종 특성(특수병종)
lab={'ban':'금지','ak':'ak','heal':'회복','weak':'약점','rangedDef':'원거리 방어','siege':'공성','antiCav':'대기병','still':'정지','forestDef':'숲 방어','gritB':'불굴 보너스','hold':'버팀','hpK':'병력 계수','noCavEdge':'기병 우위 없음','intAtk':'지력 공격','rage':'격노(병력 절반 이하 공격 +)','charge':'돌격'}
NATION={'km':'고구려(高句麗)','sn':'고구려(高句麗)','ss':'백제(百濟)','bs':'백제(百濟)','hr':'신라(新羅)','hb':'신라(新羅)','tdg':'신라(新羅)'}
rows=[]
for k,v in S.items():
    ex=[]
    for kk,vv in v.items():
        if kk in('n','base','min','max','atkB','defB','critB','movB','mov','note'):continue
        ex.append('%s=%s'%(lab.get(kk,kk),json.dumps(vv,ensure_ascii=False)))
    b=CLS[v['base']]
    mv=v.get('mov') if v.get('mov') is not None else b['mov']+(v.get('movB') or 0)
    mn=v.get('min') if v.get('min') is not None else b['min']
    mx=v.get('max') if v.get('max') is not None else b['max']
    rows.append([k,v['n'],CN[v['base']],NATION.get(k,''),mv,mn,mx,v['note'],v.get('atkB'),v.get('defB'),v.get('critB'),', '.join(ex),'',''])
for _ in range(NEWR): rows.append(['(신규)','','','',None,None,None,'',None,None,None,'','신규',''])
ws=sheet('병종 특성',['ID','이름','기본 병종','전용 세력\n(비우면 공용)','이동력\n(기본값 기준)','사거리\n최소','사거리\n최대','설명','공격 보정','방어 보정','치명타 보정(%)','기타 수치(코드 원본)','요청\n(수정·삭제·신규)','수정 메모'],[8,14,10,13,11,9,9,60,9,9,12,34,14,24],rows,editcols=(2,3,4,5,6,7,8,9,10,11,13,14),freeze='C2',wrapcols=(8,12))
ws.row_dimensions[1].height=44
nS=len(S)+1+NEWR
dvc=DataValidation(type='list',formula1='"%s"'%','.join(clsn),allow_blank=True);dvc.add('C2:C%d'%nS)
HJ={'hero':'호국(護國)','sil':'신라(新羅)','bae':'백제(百濟)','gog':'고구려(高句麗)','sui':'수(隋)','tang':'당(唐)','wa':'왜(倭)','bur':'부흥군(復興軍)','mal':'말갈(靺鞨)','bir':'비류국(沸流國)','hae':'행인국(荇人國)','buk':'북옥저(北沃沮)','pae':'패려(稗麗)','hy':'후연(後燕)','dbu':'동부여(東夫餘)','yr':'영류왕군(榮留王軍)','wei':'위(魏·삼국)','wu':'오(吳·삼국)','shu':'촉(蜀)','hh':'후한(後漢)','hg':'황건적(黃巾賊)','dt':'동탁군(董卓軍)','wm':'왕망군(王莽軍)','han':'한(漢)','xn':'흉노(匈奴)','oc':'오초칠국(吳楚七國)','ny':'남월(南越)','jn':'진(晉·위진남북조)','jy':'전연(前燕)','jq':'전진(前秦)','hj':'한·후조(漢·後趙)','bw':'북위(北魏)','ln':'양·남조(梁·南朝)','bz':'북주·북제(北周·北齊)','tk':'동돌궐(東突厥)','gx':'군웅(群雄)','ws':'위만조선(衛滿朝鮮)','hn':'한사군군(漢四郡軍)','mh':'마한(馬韓)','us':'우산국(于山國)','ps':'포상팔국(浦上八國)','ga':'가야(加耶)','bd':'비담군(毗曇軍)','qin':'진(秦)','cu':'초(楚)','qi':'제(齊)','wd':'위(魏·전국)','ow':'오(吳·춘추)','yu':'월(越)','jc':'진(晉·춘추)','zh':'주(周)','sh':'상(商)','yl':'구려(九黎·치우군)'}
assert set(HJ)==set(FAC),set(FAC)^set(HJ)
facn=[HJ[k] for k in FAC]
assert len(set(facn))==len(facn)
dvf=DataValidation(type='list',formula1="='세력 목록'!$A$2:$A$%d"%(len(facn)+1),allow_blank=True);dvf.add('D2:D%d'%nS)
dvm=DataValidation(type='list',formula1='"수정,삭제,신규"',allow_blank=True);dvm.add('M2:M%d'%nS)
for dv in(dvc,dvf,dvm):ws.add_data_validation(dv)
for r in range(len(S)+2,nS+1):
    for c in range(1,15):ws.cell(r,c).fill=PatternFill('solid',fgColor='E8F5E0')
    ws.cell(r,1).font=gray
n2=nS+2
ws.cell(n2,1,'※ 연두색 줄은 새 병종을 추가하는 칸입니다. 이름·기본 병종·이동력·사거리·설명을 적어 주세요(이동력과 사거리는 기본 병종 값에서 바꾸고 싶은 만큼만 달라도 됩니다). 기존 병종을 바꾸려면 노란 칸을 고치고 "요청"에 "수정"을 고르세요.').font=gray
ws.cell(n2+1,1,'※ 이동력은 민첩 보정(민첩 85 이상 +1, 30 이하 -1) 전의 기본값입니다. 사거리는 칸 수이고, 근접은 1~1입니다.').font=gray
wsf=sheet('세력 목록',['세력 표기(드롭다운)','ID','게임 안 이름'],[26,10,16],[[HJ[k],k,v] for k,v in FAC.items()],freeze='A2')
# --- 인물 특성
rows=[[k,v['n'],v['note'],''] for k,v in K.items()]
sheet('인물 특성',['ID','이름','설명','수정 메모'],[12,18,80,24],rows,editcols=(2,3,4),wrapcols=(3,))
# --- 책략
rows=[[v['id'],v['n'],v['mp'],'공격' if v['kind']=='atk' else v['kind'],v.get('pw'),v['where'],v.get('fx') or '',''] for v in SP]
sheet('책략',['ID','이름','기력','종류','위력','사용 가능한 곳','추가 효과','수정 메모'],[8,10,7,8,8,44,44,24],rows,editcols=(2,3,5,6,7,8),wrapcols=(6,7))
# --- 상성·지형
rows=[]
for k,v in TERR.items():
    c=v['cost'];rows.append([k,v['n'],v['def'],c.get('inf'),c.get('arc'),c.get('cav'),c.get('sag'),c.get('nav'),c.get('gm'),''])
ws=sheet('상성·지형',['지형 ID','지형','방어 보정','보병 이동','궁병 이동','기병 이동','책사 이동','전함 이동','호국무사 이동','수정 메모'],[9,12,10,10,10,10,10,10,12,24],rows,editcols=(3,4,5,6,7,8,9,10),freeze='C2')
n=ws.max_row+2
ws.cell(n,1,'상성: 보병은 궁병에, 궁병은 기병에, 기병은 보병에 유리합니다. 이동 비용 99는 이동 불가입니다.').font=gray
# --- 특성 총목록
rows=[]
for k,v in K.items():rows.append(['인물 특성',v['n'],v['note'],sum(1 for h in H.values() if h.get('kind')==k)])
for k,v in S.items():rows.append(['병종 특성(특수병종)',v['n'],v['note'],sum(1 for h in H.values() if h.get('sp')==k)])
for v in SP:rows.append(['책략',v['n'],v['where']+(' / '+v['fx'] if v.get('fx') else ''),''])
sheet('특성 총목록',['구분','이름','설명','가진 장수 수'],[20,16,90,12],rows,freeze='A2',wrapcols=(3,))
wsa=wb['사용 안내']
for r in range(1,wsa.max_row+1):
    if '@@COUNT@@' in str(wsa.cell(r,1).value):wsa.cell(r,1).value=' · 장수 수는 모두 %d명이며, 편별 시트에 나누어 있습니다(%s).'%(sum(wb[n].max_row-1 for n in HSHEETS),', '.join('%s %d명'%(n,wb[n].max_row-1) for n in HSHEETS))
wb.save('/tmp/xl/전쟁의 달인 인물 병종 특성 정리표.xlsx')
print('saved')
