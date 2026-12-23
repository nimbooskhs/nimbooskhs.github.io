# 전쟁의 달인 초상화 제작 지침 (Codex용)

이 폴더는 게임 「전쟁의 달인」의 장수 초상화를 AI 이미지로 만드는 작업 공간입니다.

## 작업 규칙 (꼭 지켜 주세요)
1. 만든 그림은 **`portrait-work/incoming/` 폴더에만** 넣습니다. `history-battle/` 폴더와 게임 코드는 건드리지 않습니다. (게임을 올릴 때 history-battle 폴더가 통째로 교체되기 때문입니다.)
2. 파일 이름은 `장수아이디.webp`입니다. 예: `gwt.webp`
3. 크기는 **256×256 픽셀 정사각형**, 형식은 WebP(품질 85 안팎, 한 장 40KB 이하)입니다.
4. 이미지 안에 글자, 로고, 워터마크, 서명이 없어야 합니다.
5. 만들 때 쓴 프롬프트와 날짜, 도구 이름을 `portrait-work/incoming/log.md`에 한 줄씩 기록합니다.
6. 프롬프트에 **게임·영화·드라마 이름, 특정 작가 이름, 실존 배우 이름을 넣지 않습니다.** 기존 작품의 그림이나 얼굴을 닮으면 다시 만듭니다.
7. 얼굴이 작게(64~96px) 보여도 알아볼 수 있도록, 얼굴을 크게 두고 배경은 단순하게 합니다.

## 공통 화풍 (모든 프롬프트 맨 앞에 붙입니다)
> Painterly semi-realistic portrait, head and shoulders, 3/4 view, square 1:1, soft key light from upper left, deep teal-green background with gentle vignette, rich fabric and metal texture, serious eyes, ancient East Asian warrior, original character design, no text, no watermark

## 1차 시험: 3명
| 파일 이름 | 인물 | 프롬프트(공통 화풍 뒤에 이어서) |
|---|---|---|
| `gwt.webp` | 광개토태왕 | Middle-aged king, broad forehead, strong jaw, short dark beard, fitted iron lamellar helmet with a red feather plume and gold trim, dark green lacquered scale armor, slightly raised chin, calm commanding gaze |
| `ejm.webp` | 을지문덕 | Lean elderly strategist-general, narrow sharp eyes, thin graying beard, plain dark iron helmet without ornament, layered dark blue scholar-warrior robe over light armor, thoughtful and watchful expression |
| `ojo.webp` | 온조 | Young adult founder-king, determined look, clean-shaven or very light mustache, topknot with a simple gold hairpin, crimson silk robe with gold edging over light leather armor, confident and steady gaze |

## 일관성을 위한 요령
- 첫 그림이 마음에 들면 그 그림을 참조 이미지로 쓰고 "같은 화풍, 같은 조명, 같은 배경"을 요청합니다.
- 한 번에 여러 장 뽑아 가장 나은 한 장을 고릅니다.
- 3명이 사용자 승인을 받은 뒤에 나머지 장수를 진행합니다. 승인 전에는 3명만 만듭니다.
