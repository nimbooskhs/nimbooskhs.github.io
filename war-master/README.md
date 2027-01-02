# 전쟁의 달인 · 한국편 V88

개발 브랜치 `codex/history-battle-v88`에서 이 폴더를 사용합니다. 기존 사이트와 별도로 관리합니다. 이 저장소는 공개이며 개인 세이브나 대화 기록은 포함하지 않습니다.

## 처음 실행

저장소 루트에서 Node.js로 `node war-master/build.cjs --baseline`을 실행합니다. 외부 패키지 없이 최초 V88의 SHA-256을 검사합니다. 수정 후에는 `node war-master/build.cjs`만 실행합니다. outputs/Start88.html과 Malgal88.html을 같은 폴더에 두고 Start88.html을 엽니다.

game.html에 전투 로직, UI, 시나리오가 있습니다. @@asset(묶음,시작 바이트,길이,인코딩)@@은 assets/*.br의 압축을 풀어 읽는 자리입니다. 마지막 값 1은 base64, 0은 UTF-8입니다. 생성한 HTML은 덮어쓰므로 소스를 수정하세요.

## 선택적 브라우저 검증

빌드 후 war-master 폴더에서 실행합니다. 기존 Chromium을 쓰려면 CHROME_PATH를 지정할 수 있습니다.

```sh
npm install --no-save --package-lock=false playwright sharp
npx playwright install chromium
node play88.cjs 88 3 fast 2
node play88.cjs 88 3 fast 7 short
node play88.cjs 88 3 fast 12 short
node show88.cjs
```

show88은 연출 확인용으로 부대를 재배치합니다. 실제 연속 전투 기록과 구분합니다.

## 인계 기록

V88에서 비류국 일반 병종 3종과 송양의 네 방향 동작, 수계 위험 예고, 투항 후 우군 송양의 대사와 고정 장비를 다뤘습니다. 송양은 정규 아군에 포함하지 않습니다.

이전 PC 자동 플레이에서 말갈 5턴 → 비류국 서쪽 5턴 → 행인국 8턴 → 북옥저 4턴이었습니다. 비류국 중앙 5턴, 동쪽 4턴입니다. 두 번째 전투 후 불러오기와 북옥저 이후 전직 유지도 확인했습니다. 단일 시드 결과이므로 다음에는 여러 시드로 5~7턴 목표를 점검하고 북옥저 지도와 부위염을 다듬습니다.
