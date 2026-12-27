# AGENTS.md — 전쟁의 달인 · 한국편 (history-battle)

턴제 격자 전술 웹게임(조조전/영걸전 풍). 빌드 결과 `index.html` 한 파일 + `assets/`. GitHub Pages(`/history-battle/`)로 서비스, PWA. 비영리.
**사용자는 한국어 사용 교사입니다. 모든 답변은 한국어, 작업 보고는 "~했습니다" 체로 씁니다.**

## 작업 규칙 (사용자 선호)
- 도구·프로그램을 만들 때: 의견이 있으면 먼저 추천하고, 모르는 것은 짐작하지 말고 물어볼 것.
- 삼국시대편은 **v1.0 (기능 동결)**. 새 시스템 추가 금지, 플레이 점검과 버그 수정 위주.
- 실사풍(`?real=1`)은 본판과 분리된 시험. 켜지 않으면 기존 화면이 그대로여야 함.
- 장수 도트 조형을 바꾸면 일기토 화면도 같이 확인(일기토는 같은 도트를 ×4.4 확대).
- 장수는 진영색이 아니라 각자의 색을 쓴다. 한자는 엑셀에만 쓴다.
- 초상화: Gemini 제작, 지도 타일·유닛·장 배경은 코드로 제작. 초상은 얼굴 크롭 `{id}.webp`(256, 문장은 코드로 덧입힘)와 상반신 크롭 `{id}_b.webp` 두 장.

## 구조
- `src/*.js, *.css, body.html` 이 원본. `python3 src/build.py` 가 이를 이어 붙여 `index.html` 을 만든다. (index.html 을 직접 고치지 말 것)
- 데이터: `data.js`(CLS/SPEC/KIND/H/BATTLES), 나라별 `*_data.js`, 대사 `*_story.js`, 엔진 `engine1~3.js`, 일기토 `duel.js`, 지형 `terrain.js`, 도트 스프라이트 `px_data.js`(PXD), 초상 `bgsk_story.js`(PIMG/PBUST/PEMB).
- 도구 `tools/`: `val.js`(데이터 검증), `sim.js`(자동 플레이 시뮬레이션, jsdom 필요), `retro_px.py`·`gen_*_px.py`(도트 생성, 참고용), `emblem_*.py`, `make_hero_table_xlsx.py`.

## 매 변경 후 순서
1. `python3 src/build.py`
2. `node tools/val.js | tail -1` → 반드시 `bad 0`
3. 화면 확인(playwright로 `python3 -m http.server` 띄워 캡처). 모바일 폭 430px 기준.
4. `sw.js` 의 캐시 버전(`wm-vNNN`)을 올린다.
5. 커밋·푸시(GitHub Pages 자동 배포).

## 주의
- `tools/`의 `.py` 생성기들은 작업 공간의 `/tmp` 파일(heroes.json 등)과 원본 SVG(`assets/units` 554개, `assets/portraits` 363개)에 의존한다. 이 원본은 저장소에 없고(배포판엔 코드 생성 결과만 있음) `val.js`는 원본이 없으면 파일 검사를 건너뛴다.
- claude.ai 아티팩트판 갱신은 Claude 쪽에서만 가능.
- 맥락·결정 사항은 `docs/HANDOFF.md` 참고.
