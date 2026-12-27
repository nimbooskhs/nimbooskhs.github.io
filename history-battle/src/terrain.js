  /* ---------- 지형 그림: 칸 경계 없이 이어지도록 한 장으로 그린다 ---------- */
  function rng(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // 지형 색: 기본은 밝은 낮 색이다. 밤·저녁은 이 위에 CSS 필터를 씌워 어둡게 한다.
  const PAL = { ground: '#8aa860', blot: '#759650', grass: '#a6c676', wasteA: '#d2bd84', wasteB: '#c3ab70', shore: '#9fbd90', shallow: '#74c4da', sea1: '#4296c6', sea2: '#3282b4', deep: '#2b6f9a', forest: '#2f6b36', t1: '#3b7d40', t2: '#4b9552', mtG1: '#8f8776', mtG2: '#7e7767', m1: '#a39b8b', m2: '#726b5b' };
  function buildTerrainSvg() {
    const C = 100, NW = W * C, NH = H_ * C;
    const cells = (...chs) => {
      const a = [];
      for (let y = 0; y < H_; y++) for (let x = 0; x < W; x++) if (chs.includes(MAP[y][x])) a.push([x, y]);
      return a;
    };
    const isIn = (...chs) => (x, y) => inb(x, y) && chs.includes(MAP[y][x]);
    const rectsFor = (list, member, inflate) => list.map(([x, y]) => {
      const e = (nx, ny) => !inb(nx, ny) ? 40 : (member(nx, ny) ? 0 : inflate);
      const x0 = x * C - e(x - 1, y), x1 = (x + 1) * C + e(x + 1, y);
      const y0 = y * C - e(x, y - 1), y1 = (y + 1) * C + e(x, y + 1);
      return `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}"/>`;
    }).join('');
    const f = n => n.toFixed(1);
    let o = `<defs>
<filter id="goo" color-interpolation-filters="sRGB" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="9"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"/></filter>
<radialGradient id="gF"><stop offset="0" stop-color="${PAL.forest}" stop-opacity=".95"/><stop offset=".6" stop-color="${PAL.forest}" stop-opacity=".82"/><stop offset="1" stop-color="${PAL.forest}" stop-opacity="0"/></radialGradient>
<radialGradient id="gM"><stop offset="0" stop-color="${PAL.mtG1}" stop-opacity=".95"/><stop offset=".55" stop-color="${PAL.mtG2}" stop-opacity=".8"/><stop offset="1" stop-color="${PAL.mtG2}" stop-opacity="0"/></radialGradient>
<radialGradient id="gD"><stop offset="0" stop-color="${PAL.wasteA}" stop-opacity=".9"/><stop offset=".6" stop-color="${PAL.wasteB}" stop-opacity=".7"/><stop offset="1" stop-color="${PAL.wasteB}" stop-opacity="0"/></radialGradient>
</defs>`;
    o += `<rect width="${NW}" height="${NH}" fill="${PAL.ground}"/>`;

    // 땅: 풀과 얼룩
    for (let y = 0; y < H_; y++) for (let x = 0; x < W; x++) {
      if ('WwB'.includes(MAP[y][x])) continue;
      const r = rng(x * 131 + y * 71 + 13);
      for (let i = 0; i < 2; i++)
        o += `<ellipse cx="${(x * C + 10 + r() * 80) | 0}" cy="${(y * C + 10 + r() * 80) | 0}" rx="${(12 + r() * 10) | 0}" ry="${(3 + r() * 2) | 0}" fill="${PAL.blot}" opacity=".6"/>`;
      o += `<g fill="none" stroke="${PAL.grass}" stroke-width="2.2" stroke-linecap="round" opacity=".8">`;
      for (let i = 0; i < 5; i++) {
        const tx = (x * C + 8 + r() * 84) | 0, ty = (y * C + 12 + r() * 78) | 0;
        o += `<path d="M${tx} ${ty}q4 -9 8 0"/>`;
      }
      o += `</g>`;
    }

    // 황무지: 메마른 흙, 갈라진 금, 자갈
    const wastes = cells('D');
    for (const [x, y] of wastes) o += `<circle cx="${x * C + 50}" cy="${y * C + 50}" r="62" fill="url(#gD)"/>`;
    for (const [x, y] of wastes) {
      const r = rng(x * 97 + y * 41 + 7);
      o += `<g fill="none" stroke="#4a3e2a" stroke-width="2" stroke-linecap="round" opacity=".75">`;
      for (let i = 0; i < 3; i++) {
        const sx = x * C + 16 + r() * 68, sy = y * C + 18 + r() * 64;
        o += `<path d="M${f(sx)} ${f(sy)}l${f(8 + r() * 8)} ${f(5 + r() * 6)}l${f(-4 + r() * 8)} ${f(8 + r() * 6)}"/>`;
      }
      o += `</g>`;
      for (let i = 0; i < 4; i++)
        o += `<ellipse cx="${f(x * C + 14 + r() * 72)}" cy="${f(y * C + 14 + r() * 72)}" rx="${f(3 + r() * 3)}" ry="${f(2 + r() * 2)}" fill="#a39574" opacity=".55"/>`;
    }

    // 물: 하천(깊음)과 여울(얕음). 이웃한 물칸은 하나의 물줄기로 합쳐진다
    const water = cells('W', 'w', 'B'), deep = cells('W'), sea = cells('B');
    if (water.length) {
      const wm = isIn('W', 'w', 'B'), dm = isIn('W'), sm = isIn('B');
      o += `<g filter="url(#goo)" fill="${PAL.shore}">${rectsFor(water, wm, 11)}</g>`;
      o += `<g filter="url(#goo)" fill="${PAL.shallow}">${rectsFor(water, wm, 0)}</g>`;
      if (sea.length) o += `<g filter="url(#goo)" fill="${PAL.sea1}">${rectsFor(sea, sm, -9)}</g><g filter="url(#goo)" fill="${PAL.sea2}" opacity=".8">${rectsFor(sea, sm, -22)}</g>`;
      o += `<g filter="url(#goo)" fill="${PAL.deep}">${rectsFor(deep, dm, -12)}</g>`;
      o += `<mask id="wm" maskUnits="userSpaceOnUse" x="0" y="0" width="${NW}" height="${NH}"><g filter="url(#goo)" fill="#fff">${rectsFor(water, wm, -2)}</g></mask>`;
      o += `<g mask="url(#wm)" fill="none" stroke="#8fc9e8" stroke-width="2.2" stroke-linecap="round" opacity=".4">`;
      const rows = [...new Set(water.map(w => w[1]))];
      const reps = Math.ceil((NW + 80) / 24);
      for (const ry of rows) for (let k = 0; k < 3; k++) {
        const sx = -40 + (k % 2) * 12, yy = ry * C + 26 + k * 24;
        o += `<path d="M${sx} ${yy}q12 -7 24 0${' t24 0'.repeat(reps)}"/>`;
      }
      o += `</g>`;
      for (const [x, y] of cells('w')) {
        const r = rng(x * 59 + y * 83 + 11);
        for (let i = 0; i < 6; i++)
          o += `<ellipse cx="${f(x * C + 14 + r() * 72)}" cy="${f(y * C + 16 + r() * 68)}" rx="${f(4 + r() * 4)}" ry="${f(3 + r() * 2)}" fill="#b9c2b8" opacity=".75"/><ellipse cx="${f(x * C + 14 + r() * 72)}" cy="${f(y * C + 16 + r() * 68)}" rx="3" ry="2" fill="#7f8a82" opacity=".6"/>`;
      }
    }

    // 숲
    const forests = cells('F'), trees = [];
    for (const [x, y] of forests) o += `<circle cx="${x * C + 50}" cy="${y * C + 50}" r="66" fill="url(#gF)"/>`;
    for (const [x, y] of forests) {
      const r = rng(x * 211 + y * 97 + 5);
      for (let i = 0; i < 4; i++) trees.push({ x: x * C + 16 + r() * 68, y: y * C + 24 + r() * 60, r: 13 + r() * 5 });
    }
    trees.sort((a, b) => a.y - b.y).forEach(t => {
      o += `<path d="M${f(t.x)} ${f(t.y + t.r - 2)}v10" stroke="#25421f" stroke-width="3" stroke-linecap="round"/>`
        + `<circle cx="${f(t.x)}" cy="${f(t.y)}" r="${f(t.r)}" fill="${PAL.t1}"/>`
        + `<circle cx="${f(t.x - t.r * .3)}" cy="${f(t.y - t.r * .25)}" r="${f(t.r * .68)}" fill="${PAL.t2}"/>`
        + `<circle cx="${f(t.x - t.r * .4)}" cy="${f(t.y - t.r * .45)}" r="${f(t.r * .26)}" fill="#8fd0aa" opacity=".22"/>`;
    });

    // 산
    const mts = cells('M'), peaks = [];
    for (const [x, y] of mts) o += `<circle cx="${x * C + 50}" cy="${y * C + 52}" r="80" fill="url(#gM)"/>`;
    for (const [x, y] of mts) {
      const r = rng(x * 53 + y * 29 + 3);
      const cx = x * C + 50, cy = y * C + 50;
      peaks.push({ bx: cx - 20 + r() * 6, by: cy + 24, h: 44 + r() * 8, hw: 27 });
      peaks.push({ bx: cx + 20 + r() * 6, by: cy + 28, h: 36 + r() * 8, hw: 24 });
      peaks.push({ bx: cx + r() * 8 - 4, by: cy + 18, h: 58 + r() * 8, hw: 31 });
    }
    peaks.sort((a, b) => a.by - b.by).forEach(p => {
      const { bx, by, h, hw } = p;
      o += `<polygon points="${f(bx - hw)},${f(by)} ${f(bx)},${f(by - h)} ${f(bx + hw * .1)},${f(by)}" fill="${PAL.m1}"/>`
        + `<polygon points="${f(bx)},${f(by - h)} ${f(bx + hw)},${f(by)} ${f(bx + hw * .1)},${f(by)}" fill="${PAL.m2}"/>`
        + `<polygon points="${f(bx)},${f(by - h)} ${f(bx - hw * .22)},${f(by - h * .72)} ${f(bx - hw * .06)},${f(by - h * .8)} ${f(bx + hw * .05)},${f(by - h * .7)} ${f(bx + hw * .2)},${f(by - h * .76)}" fill="#e6e1d0" opacity=".55"/>`
        + `<ellipse cx="${f(bx)}" cy="${f(by)}" rx="${f(hw * 1.3)}" ry="7" fill="#e6e1d0" opacity=".1"/>`;
    });
    for (const [x, y] of mts) o += `<ellipse cx="${x * C + 50}" cy="${y * C + 86}" rx="62" ry="12" fill="${PAL.blot}" opacity=".5"/>`;

    // 성벽·성루·성문
    const isWall = (x, y) => inb(x, y) && 'XKG'.includes(MAP[y][x]);
    for (let y = 0; y < H_; y++) for (let x = 0; x < W; x++) {
      const ch = MAP[y][x];
      if (!'XKG'.includes(ch)) continue;
      const X0 = x * C, Y0 = y * C;
      if (ch === 'X') {
        o += `<rect x="${X0}" y="${Y0}" width="${C}" height="${C}" fill="#8a8574"/><rect x="${X0}" y="${Y0 + 70}" width="${C}" height="30" fill="#4f4b40"/><rect x="${X0}" y="${Y0}" width="${C}" height="8" fill="#b1ab97"/>`
          + `<path d="M${X0} ${Y0 + 30}h${C}M${X0} ${Y0 + 56}h${C}M${X0 + 34} ${Y0 + 8}v22M${X0 + 70} ${Y0 + 30}v26M${X0 + 24} ${Y0 + 56}v14" stroke="#5f5b4e" stroke-width="2.4" fill="none"/>`;
        if (!isWall(x, y - 1)) for (let i = 0; i < 4; i++) o += `<rect x="${X0 + 6 + i * 24}" y="${Y0 - 9}" width="14" height="11" fill="#a29c88"/>`;
      } else if (ch === 'K') {
        o += `<rect x="${X0}" y="${Y0}" width="${C}" height="${C}" fill="#767160"/><path d="M${X0} ${Y0 + 33}h${C}M${X0} ${Y0 + 66}h${C}M${X0 + 50} ${Y0}v33M${X0 + 25} ${Y0 + 33}v33M${X0 + 75} ${Y0 + 33}v33M${X0 + 50} ${Y0 + 66}v34" stroke="#5a5648" stroke-width="2" fill="none" opacity=".8"/><rect x="${X0}" y="${Y0}" width="${C}" height="${C}" fill="none" stroke="#9c9680" stroke-width="3" opacity=".55"/>`;
      } else {
        o += `<rect x="${X0}" y="${Y0}" width="${C}" height="${C}" fill="#5a4028"/><path d="M${X0 + 12} ${Y0 + 100}v-52a38 38 0 0 1 76 0v52z" fill="#3d2a18"/><path d="M${X0 + 32} ${Y0 + 100}v-56M${X0 + 50} ${Y0 + 100}v-62M${X0 + 68} ${Y0 + 100}v-56" stroke="#6f5233" stroke-width="3" fill="none"/><rect x="${X0}" y="${Y0}" width="${C}" height="8" fill="#b1ab97"/>`;
      }
    }

    // 마을·요새·성채: 병력과 기력을 회복하는 지점
    for (let y = 0; y < H_; y++) for (let x = 0; x < W; x++) {
      const ch = MAP[y][x];
      if (!'VRC'.includes(ch)) continue;
      const X0 = x * C, Y0 = y * C;
      o += `<ellipse cx="${X0 + 50}" cy="${Y0 + 68}" rx="46" ry="24" fill="#3e3a2b" opacity=".75"/>`;
      if (ch === 'V') {
        for (const [cx, cy, sc] of [[28, 46, 1], [64, 40, .92], [46, 70, 1.08]]) {
          o += `<g transform="translate(${X0 + cx} ${Y0 + cy}) scale(${sc})"><rect x="-13" y="-4" width="26" height="19" fill="#b39a6e"/><polygon points="-18,-3 0,-20 18,-3" fill="#7a4a2c"/><polygon points="-18,-3 0,-20 0,-3" fill="#8e5a36"/><rect x="-4" y="5" width="8" height="10" fill="#4a3220"/></g>`;
        }
        o += `<path d="M${X0 + 10} ${Y0 + 88}q20 -8 40 -2t40 -2" stroke="#6a5a3a" stroke-width="3" fill="none" opacity=".7"/>`;
      } else if (ch === 'R') {
        o += `<rect x="${X0 + 16}" y="${Y0 + 36}" width="68" height="46" fill="#5b4a30" opacity=".7"/>`;
        for (let i = 0; i < 8; i++) {
          const px = X0 + 16 + i * 9.5;
          o += `<polygon points="${f(px)},${Y0 + 52} ${f(px + 4.5)},${Y0 + 40} ${f(px + 9)},${Y0 + 52}" fill="#9a7746"/><rect x="${f(px)}" y="${Y0 + 52}" width="9" height="32" fill="#7d5d34"/><path d="M${f(px + 4.5)} ${Y0 + 52}v32" stroke="#4a3620" stroke-width="1.4"/>`;
        }
        o += `<rect x="${X0 + 14}" y="${Y0 + 58}" width="72" height="5" fill="#4a3620"/>`;
        o += `<path d="M${X0 + 50} ${Y0 + 56}V${Y0 + 10}" stroke="#3a2a18" stroke-width="3"/><polygon points="${X0 + 51},${Y0 + 12} ${X0 + 78},${Y0 + 20} ${X0 + 51},${Y0 + 30}" fill="#b6423a"/>`;
      } else {
        o += `<rect x="${X0 + 10}" y="${Y0 + 34}" width="80" height="54" fill="#85816f" stroke="#4d4a3e" stroke-width="3"/>`;
        o += `<path d="M${X0 + 10} ${Y0 + 56}h80M${X0 + 10} ${Y0 + 72}h80M${X0 + 36} ${Y0 + 34}v22M${X0 + 62} ${Y0 + 56}v16M${X0 + 28} ${Y0 + 72}v16" stroke="#5f5b4e" stroke-width="2"/>`;
        for (const cx of [10, 78]) o += `<rect x="${X0 + cx}" y="${Y0 + 22}" width="12" height="30" fill="#6e6a59" stroke="#4d4a3e" stroke-width="2"/><rect x="${X0 + cx - 1}" y="${Y0 + 18}" width="14" height="6" fill="#a29c88"/>`;
        o += `<rect x="${X0 + 34}" y="${Y0 + 12}" width="32" height="38" fill="#97937f" stroke="#4d4a3e" stroke-width="2"/><polygon points="${X0 + 30},${Y0 + 14} ${X0 + 50},${Y0 - 2} ${X0 + 70},${Y0 + 14}" fill="#3f5f8a"/><rect x="${X0 + 44}" y="${Y0 + 34}" width="12" height="16" fill="#3d2a18"/><path d="M${X0 + 50} ${Y0 - 2}v-10" stroke="#3a2a18" stroke-width="2.4"/><polygon points="${X0 + 51},${Y0 - 12} ${X0 + 66},${Y0 - 8} ${X0 + 51},${Y0 - 3}" fill="#c9a24a"/>`;
      }
      o += `<g stroke="#8fe0a8" stroke-width="3.4" stroke-linecap="round" opacity=".95"><circle cx="${X0 + 86}" cy="${Y0 + 14}" r="9" fill="#173323" stroke="#8fe0a8" stroke-width="2"/><path d="M${X0 + 81} ${Y0 + 14}h10M${X0 + 86} ${Y0 + 9}v10"/></g>`;
    }

    const el = $('terrain');
    el.setAttribute('class', 'terrain ' + ((BATTLE && BATTLE.time) || 'day'));
    $('board').style.background = PAL.ground;
    el.setAttribute('viewBox', `0 0 ${NW} ${NH}`);
    el.innerHTML = o;
  }
  /* 실사풍 지형 시안(?real=1): assets/tiles/real/{글자}.webp 가 모두 있을 때만 쓰고, 없으면 기존 그림을 쓴다 */
  const REALT = /[?&]real=1/.test(location.search), TILEIMG = {}; let TILEBUSY = false;
  function buildTerrainReal() {
    const chars = [...new Set(MAP.flat())]; let miss = false;
    for (const ch of chars) {
      if (!(ch in TILEIMG)) { TILEIMG[ch] = null; const im = new Image(); im.onload = () => { TILEIMG[ch] = im; if (!TILEBUSY) buildTerrain(); }; im.onerror = () => { TILEIMG[ch] = false; }; im.src = `assets/tiles/real/${encodeURIComponent(ch === '.' ? 'plain' : ch)}.webp`; }
      if (!TILEIMG[ch]) miss = true;
    }
    if (miss) return false;
    TILEBUSY = true;
    try {
      const P = 96, NW = W * P, NH = H_ * P, F = 30;
      const cv = document.createElement('canvas'); cv.width = NW; cv.height = NH; const x = cv.getContext('2d');
      const R = rng(W * 31 + H_ * 17 + ((BATTLE && BATTLE.id) || '').length), ch = (cx, cy) => (MAP[cy] && MAP[cy][cx]) || null;
      const tile = (c, dx, dy, k) => { const im = TILEIMG[c]; x.save(); x.translate(dx + P / 2, dy + P / 2); if (k & 1) x.scale(-1, 1); if (k & 2) x.scale(1, -1); x.drawImage(im, -P / 2, -P / 2, P, P); x.restore(); };
      const kk = {}; for (let cy = 0; cy < H_; cy++) for (let cx = 0; cx < W; cx++) kk[cx + ',' + cy] = MAP[cy][cx] === '.' ? 0 : Math.floor(R() * 4);
      for (let cy = 0; cy < H_; cy++) for (let cx = 0; cx < W; cx++) tile(MAP[cy][cx], cx * P, cy * P, kk[cx + ',' + cy]);
      // 이웃 칸과 종류가 다르면 이웃 그림이 가장자리에서 부드럽게 번지게 한다
      const tmp = document.createElement('canvas'); tmp.width = tmp.height = P; const t = tmp.getContext('2d');
      for (let cy = 0; cy < H_; cy++) for (let cx = 0; cx < W; cx++) for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nc = ch(cx + ox, cy + oy); if (!nc || nc === MAP[cy][cx]) continue;
        t.globalCompositeOperation = 'source-over'; t.clearRect(0, 0, P, P);
        t.save(); t.translate(P / 2, P / 2); const k = kk[(cx + ox) + ',' + (cy + oy)]; if (k & 1) t.scale(-1, 1); if (k & 2) t.scale(1, -1); t.drawImage(TILEIMG[nc], -P / 2, -P / 2, P, P); t.restore();
        const g = ox ? t.createLinearGradient(ox > 0 ? P : 0, 0, ox > 0 ? P - F : F, 0) : t.createLinearGradient(0, oy > 0 ? P : 0, 0, oy > 0 ? P - F : F);
        g.addColorStop(0, 'rgba(0,0,0,.85)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        t.globalCompositeOperation = 'destination-in'; t.fillStyle = g; t.fillRect(0, 0, P, P);
        x.drawImage(tmp, cx * P, cy * P);
      }
      const el = $('terrain'); el.setAttribute('class', 'terrain ' + ((BATTLE && BATTLE.time) || 'day'));
      $('board').style.background = '#4a6e36'; el.setAttribute('viewBox', `0 0 ${NW} ${NH}`);
      el.innerHTML = `<image href="${cv.toDataURL('image/jpeg', .88)}" width="${NW}" height="${NH}"/>`;
      const cy2 = $('canopy'); if (cy2) cy2.style.display = 'none';
    } finally { TILEBUSY = false; }
    return true;
  }
  function buildTerrain() {
    if (REALT) { try { if (buildTerrainReal()) { const on0 = pxOn(); $('board').classList.toggle('px', !!on0); document.body.classList.toggle('pxui', !!on0); $('board').classList.toggle('paint', !!on0 && pxPaint()); return; } } catch (e) { console.error(e); } }
    const on = pxOn();
    $('board').classList.toggle('px', !!on); document.body.classList.toggle('pxui', !!on); $('board').classList.toggle('paint', !!on && pxPaint());
    if (on) { try { return buildTerrainPx(); } catch (e) { console.error(e); } }
    return buildTerrainSvg();
  }
  function setTile(x, y, ch) { MAP[y][x] = ch; buildTerrain(); }

/* ---------- 레트로 도트 지형(시험판): 한 칸 32픽셀로 그려 이미지 한 장으로 붙인다 ---------- */
function buildTerrainPx() {
  const P = 32, NW = W * P, NH = H_ * P;
  const cv = document.createElement('canvas'); cv.width = NW; cv.height = NH;
  const ctx = cv.getContext('2d'), img = ctx.createImageData(NW, NH), D = img.data;
  const R = rng(W * 7919 + H_ * 104729 + ((BATTLE && BATTLE.id) || '').length * 31);
  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const put = (x, y, c, a = 255) => { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= NW || y >= NH) return; const i = (y * NW + x) * 4; if (a === 255) { D[i] = c[0]; D[i + 1] = c[1]; D[i + 2] = c[2]; D[i + 3] = 255; } else { const k = a / 255; D[i] = D[i] * (1 - k) + c[0] * k; D[i + 1] = D[i + 1] * (1 - k) + c[1] * k; D[i + 2] = D[i + 2] * (1 - k) + c[2] * k; } };
  const get = (x, y) => { const i = (y * NW + x) * 4; return [D[i], D[i + 1], D[i + 2]]; };
  const rect = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) put(x, y, c); };
  const disc = (cx, cy, r, c) => { for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) put(x, y, c); };
  const sh = (c, k) => c.map(v => Math.max(0, Math.min(255, v * k)));
  // 값 잡음(여러 겹)
  const vn = (w, h, sc, oct) => {
    const out = new Float32Array(w * h); let amp = 1, tot = 0;
    for (let o = 0; o < oct; o++) {
      const s = Math.max(2, sc >> o), gw = Math.ceil(w / s) + 2, gh = Math.ceil(h / s) + 2, g = new Float32Array(gw * gh);
      for (let i = 0; i < g.length; i++) g[i] = R();
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const fx = x / s, fy = y / s, ix = fx | 0, iy = fy | 0, tx = fx - ix, ty = fy - iy, sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
        const a = g[iy * gw + ix], b = g[iy * gw + ix + 1], c = g[(iy + 1) * gw + ix], d = g[(iy + 1) * gw + ix + 1];
        out[y * w + x] += (a + (b - a) * sx + (c - a + (a - b - c + d) * sx) * sy) * amp;
      }
      tot += amp; amp *= .5;
    }
    for (let i = 0; i < out.length; i++) out[i] /= tot;
    return out;
  };
  const n1 = vn(NW, NH, 48, 3), n2 = vn(NW, NH, 10, 2);
  const isCh = (x, y, s) => inb(x, y) && s.includes(MAP[y][x]);
  // 칸 종류 마스크를 부드러운 장(field)로: 칸 단위 마스크를 확대해 상자 흐림
  const field = (s, rad) => {
    const m = new Float32Array(NW * NH);
    for (let y = 0; y < NH; y++) for (let x = 0; x < NW; x++) m[y * NW + x] = isCh(x >> 5, y >> 5, s) ? 1 : 0;
    const t = new Float32Array(NW * NH), o = new Float32Array(NW * NH), k = 2 * rad + 1;
    for (let y = 0; y < NH; y++) { let a = 0; for (let x = -rad; x <= rad; x++) a += m[y * NW + Math.min(NW - 1, Math.max(0, x))]; for (let x = 0; x < NW; x++) { t[y * NW + x] = a / k; a += m[y * NW + Math.min(NW - 1, x + rad + 1)] - m[y * NW + Math.max(0, x - rad)]; } }
    for (let x = 0; x < NW; x++) { let a = 0; for (let y = -rad; y <= rad; y++) a += t[Math.min(NH - 1, Math.max(0, y)) * NW + x]; for (let y = 0; y < NH; y++) { o[y * NW + x] = a / k; a += t[Math.min(NH - 1, y + rad + 1) * NW + x] - t[Math.max(0, y - rad) * NW + x]; } }
    return o;
  };
  const THEMES = {
    spring: { g0: '#4a6e36', g1: '#86a65a', d0: '#8e7650', d1: '#b49a6c', fb: [34, 62, 36], trees: [['#1c3f27', '#2d6234', '#437c42', '#6aa05a', '#8bc070']], rk: ['#c2b9a2', '#9a9180', '#6d675e', '#4c4741'], flow: 1 },
    summer: { g0: '#3e6a30', g1: '#76a24c', d0: '#8a7450', d1: '#b09868', fb: [28, 58, 32], trees: [['#16381f', '#24582c', '#3a7a3c', '#5e9e52', '#82bc68']], rk: ['#bab29c', '#928a7a', '#665f56', '#47423d'], flow: 1 },
    autumn: { g0: '#66683a', g1: '#a39a56', d0: '#8e7248', d1: '#b8985c', fb: [66, 58, 32], trees: [['#2a4a26', '#3e6a30', '#5a8a3c', '#7aa650', '#9cc468'], ['#6a2a1a', '#a24a22', '#cc7a2c', '#e6a640', '#f4c862'], ['#5a2a20', '#8a3a28', '#b25a30', '#d68840', '#eeb060']], rk: ['#c0b49c', '#978c7a', '#6a6258', '#4a443e'], flow: 0 },
    winter: { snow: 1, g0: '#9aa8b0', g1: '#dfe8ee', d0: '#a09a8c', d1: '#c8c2b4', fb: [96, 120, 120], trees: [['#16302a', '#244a40', '#386458', '#a8c0c0', '#e8f2f4']], rk: ['#d4d8de', '#a4aab6', '#747c8c', '#50566a'], flow: 0 },
    dry: { g0: '#78703c', g1: '#b8a862', d0: '#98804e', d1: '#c8aa72', fb: [74, 70, 36], trees: [['#2c3a1e', '#445428', '#66743a', '#8a9650', '#aab468']], rk: ['#cdb894', '#a48e6c', '#78664e', '#55483a'], flow: 0 }
  };
  const th = THEMES[(/[?&]theme=(\w+)/.exec(location.search) || [])[1]] || THEMES[(BATTLE && BATTLE.theme) || 'spring'] || THEMES.spring;
  const GR0 = hex(th.g0), GR1 = hex(th.g1), DT0 = hex(th.d0), DT1 = hex(th.d1);
  const PAINT = pxPaint();
  const n3 = PAINT ? vn(NW, NH, 120, 3) : null, cn = PAINT ? vn(NW, NH, 5, 2) : null;
  const wf = field('WwB', 7), dpf = field('WB', 7), df = field('D', 6), ff = field('F', 7), mf = field('M', 6);
  // 땅
  for (let y = 0; y < NH; y++) for (let x = 0; x < NW; x++) {
    const i = y * NW + x, t = Math.max(0, Math.min(1, (n1[i] * .6 + n2[i] * .4 - .3) * 2.6));
    let c = [GR0[0] + (GR1[0] - GR0[0]) * t, GR0[1] + (GR1[1] - GR0[1]) * t, GR0[2] + (GR1[2] - GR0[2]) * t];
    const dd = PAINT ? Math.max(0, Math.min(1, (df[i] + (n1[i] - .5) * .5 - .36) * 5)) : Math.min(1, df[i] * 1.6);
    if (dd > 0) c = c.map((v, k) => v * (1 - dd) + (DT0[k] + (DT1[k] - DT0[k]) * n2[i]) * dd);
    if (PAINT) { const u = (n3[i] - .5) * 2.6, tg = u > 0 ? [124, 118, 62] : [48, 78, 36], k = Math.min(.55, Math.abs(u) * .6); c = c.map((v, q) => v * (1 - k) + tg[q] * k); c = c.map((v, q) => v * .68 + [100, 106, 60][q] * .32); }
    const j = (R() - .5) * (PAINT ? 9 : 7); put(x, y, c.map(v => v + j));
  }
  // 풀 잎과 꽃
  for (let n = 0; n < W * H_ * 9; n++) {
    const x = (R() * NW) | 0, y = (R() * NH) | 0, b = get(x, y), up = 8 + R() * 14, hh = 2 + (R() * 2 | 0);
    for (let k = 0; k < hh; k++) put(x, y - k, b.map(v => v + up));
  }
  for (let n = 0; n < (th.flow ? W * H_ * .7 : 0); n++) put(R() * NW, R() * NH, [[240, 236, 200], [236, 214, 90], [224, 130, 150]][(R() * 3) | 0]);
  // 숲 바닥(어둡게)
  for (let y = 0; y < NH; y++) for (let x = 0; x < NW; x++) { const a = ff[y * NW + x]; if (!PAINT && a > .35) { const c = get(x, y), k = Math.min(1, (a - .35) * 2.4); put(x, y, c.map((v, q) => v * (1 - k) + th.fb[q] * k)); } }
  // 물
  const WA = [hex('#2a6a92'), hex('#3a86b0'), hex('#5aa6c8')], SAND = hex('#c4ae7a');
  for (let y = 0; y < NH; y++) for (let x = 0; x < NW; x++) {
    const a = wf[y * NW + x], i = y * NW + x;
    if (a > .62) { const dp = dpf[i] > .55; let c = dp ? WA[0] : WA[1]; if (a < .72) c = SAND; if (((y + ((x >> 4) & 1) * 4) % 8 === 0) && (x % 8) < 4 && n1[i] > .38) c = WA[2]; put(x, y, c); }
    else if (a > .5) put(x, y, SAND.map(v => v * (.86 + n2[i] * .2)));
  }
  // 여울의 돌과 거품
  for (let ty = 0; ty < H_; ty++) for (let tx = 0; tx < W; tx++) if (MAP[ty][tx] === 'w') for (let k = 0; k < 7; k++) { const x = tx * P + 3 + R() * 26, y = ty * P + 4 + R() * 24; disc(x, y, 1.6 + R(), [150, 156, 150]); put(x - 1, y - 1, [200, 206, 198]); }
  // 길(마을·요새·성채 앞은 흙길 점)
  if (PAINT) {
    // 숲·산을 칸이 아닌 덩어리로: 가장자리를 잡음으로 일그러뜨린 뒤 질감과 빛을 입힌다
    const bl = (A, r) => { const t = new Float32Array(NW * NH), o = new Float32Array(NW * NH), k = 2 * r + 1;
      for (let y = 0; y < NH; y++) { let a = 0; for (let x = -r; x <= r; x++) a += A[y * NW + Math.min(NW - 1, Math.max(0, x))]; for (let x = 0; x < NW; x++) { t[y * NW + x] = a / k; a += A[y * NW + Math.min(NW - 1, x + r + 1)] - A[y * NW + Math.max(0, x - r)]; } }
      for (let x = 0; x < NW; x++) { let a = 0; for (let y = -r; y <= r; y++) a += t[Math.min(NH - 1, Math.max(0, y)) * NW + x]; for (let y = 0; y < NH; y++) { o[y * NW + x] = a / k; a += t[Math.min(NH - 1, y + r + 1) * NW + x] - t[Math.max(0, y - r) * NW + x]; } }
      return o; };
    const nm = vn(NW, NH, 26, 2), ffs = bl(bl(ff, 8), 5), mfs = bl(bl(mf, 8), 5);
    const FA = new Float32Array(NW * NH), MA = new Float32Array(NW * NH);
    for (let i = 0; i < NW * NH; i++) { FA[i] = ffs[i] * 1.55 + (n1[i] - .5) * .42 + (nm[i] - .5) * .5 + (n2[i] - .5) * .12 - .14; MA[i] = mfs[i] * 1.55 + (n1[i] - .5) * .4 + (nm[i] - .5) * .46 + (n2[i] - .5) * .14 - .14; }
    const at = (A, x, y) => A[Math.max(0, Math.min(NH - 1, y)) * NW + Math.max(0, Math.min(NW - 1, x))];
    const CAN = [[30, 54, 32], [44, 76, 40], [64, 102, 50], [96, 134, 66], [128, 160, 88]];
    const RKp = [[168, 158, 138], [136, 126, 110], [102, 96, 86], [72, 68, 64]], MOSS = [74, 94, 52];
    window.__FA = FA; window.__MA = MA;
    const sstep = (v, e0, e1) => Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
    const mix = (a, b, k) => a.map((v, q) => v * (1 - k) + b[q] * k);
    for (let y = 0; y < NH; y++) for (let x = 0; x < NW; x++) {
      const i = y * NW + x, c0 = get(x, y);
      let c = c0;
      const fsh = sstep(at(FA, x - 5, y - 4), .46, .56) * (1 - sstep(FA[i], .46, .56));
      const msh = sstep(at(MA, x - 4, y - 3), .46, .56) * (1 - sstep(MA[i], .46, .56));
      c = mix(c, c.map(v => v * .68), Math.max(fsh, msh));
      const fc = sstep(FA[i], .47, .53), mc = sstep(MA[i], .47, .53);
      if (mc > 0) {
        const sl = (at(MA, x + 3, y + 3) - at(MA, x - 3, y - 3)) * 3 + (nm[i] - .5) * 1.5 + (n2[i] - .5) * .8 + (cn[i] - .5) * .5;
        const core = sstep(MA[i], .95, 1.3);                          // 산 한가운데일수록 바위가 드러남
        let r;
        if (sl > .45 + (1 - core) * .5) r = RKp[0].slice();           // 햇빛 받는 바위 면
        else if (sl > .1 + (1 - core) * .4) r = mix(RKp[1], CAN[2], .3 * (1 - core));
        else r = mix(CAN[sl > -.25 ? 1 : 0], RKp[3], core * .35);     // 그늘진 숲 덮인 사면
        r = mix(r, CAN[3], sstep(cn[i], .62, .8) * .25 * (1 - core));
        if (th.snow && sl > .1) r = [236, 242, 248];
        c = mix(c, r, mc);
      }
      if (fc > 0 && mc < .5) c = mix(c, c.map(v => v * .5), fc * .9);   // 숲 바닥을 어둡게
      if (c !== c0) put(x, y, c);
    }
  }
  // 숲: 나무 (덩어리 안쪽에 촘촘히 심어 칸 사이가 이어지게 한다)
  const trees = [];
  if (PAINT) {
    const FA2 = window.__FA;
    for (let gy = 4; gy < NH - 2; gy += 10) for (let gx = 4; gx < NW - 2; gx += 10) {
      const x = gx + (R() - .5) * 8, y = gy + (R() - .5) * 8, i = (Math.max(0, Math.min(NH - 1, y | 0))) * NW + Math.max(0, Math.min(NW - 1, x | 0));
      if (FA2[i] > .56 && !(window.__MA[i] > .5)) trees.push([x, y, 5 + R() * 2.2]);
    }
  }
  for (let ty = 0; ty < H_; ty++) for (let tx = 0; tx < W; tx++) if (!PAINT && MAP[ty][tx] === 'F') for (let k = 0; k < 5; k++) trees.push([tx * P + 3 + R() * 26, ty * P + 7 + R() * 22, 6.5 + R() * 2.6]);
  trees.sort((a, b) => a[1] - b[1]);
  const TCS = th.trees.map(p => p.map(hex));
  for (const [x, y, r] of trees) {
    const TC = TCS[(Math.abs((x * 7 + y * 13) | 0) >> 2) % TCS.length];
    for (let k = -r; k <= r; k++) put(x + k * .8, y + r + 1, [20, 36, 22], 150);
    rect((x | 0) - 1, (y + r - 2) | 0, (x | 0), (y + r + 1) | 0, [70, 48, 30]);
    disc(x, y, r + 1, [18, 34, 24]); disc(x, y, r, TC[1]); disc(x + r * .25, y + r * .3, r * .7, TC[0]); disc(x - r * .3, y - r * .3, r * .62, TC[2]); disc(x - r * .4, y - r * .45, r * .3, TC[3]); put(x - r * .5, y - r * .6, TC[4]);
  }
  // 숲 속 느낌: 숲 칸마다 앞쪽 나무를 따로 모아 유닛 위에 한 번 더 겹쳐 그린다
  let OV = null;
  if (PAINT) {
    OV = new Uint8ClampedArray(NW * NH * 4);
    const snap = D.slice(), front = [];
    for (let ty = 0; ty < H_; ty++) for (let tx = 0; tx < W; tx++) if (MAP[ty][tx] === 'F') {
      front.push([tx * P + 7 + R() * 5, ty * P + 17 + R() * 4, 5.2 + R() * 1.2]);
      front.push([tx * P + 23 + R() * 5, ty * P + 18 + R() * 4, 5.2 + R() * 1.2]);
    }
    front.sort((a, b) => a[1] - b[1]);
    for (const [x, y, r] of front) {
      const TC = TCS[(Math.abs((x * 7 + y * 13) | 0) >> 2) % TCS.length];
      disc(x, y, r + 1, [18, 34, 24]); disc(x, y, r, TC[1]); disc(x + r * .25, y + r * .3, r * .7, TC[0]); disc(x - r * .3, y - r * .3, r * .62, TC[2]); disc(x - r * .4, y - r * .45, r * .3, TC[3]); put(x - r * .5, y - r * .6, TC[4]);
    }
    for (let i = 0; i < NW * NH * 4; i += 4) if (D[i] !== snap[i] || D[i + 1] !== snap[i + 1] || D[i + 2] !== snap[i + 2]) { OV[i] = D[i]; OV[i + 1] = D[i + 1]; OV[i + 2] = D[i + 2]; OV[i + 3] = 255; }
  }
  // 산: 칸마다 봉우리를 세우되, 이웃 칸의 봉우리와 겹치고 능선·기슭이 이어지게 한다
  {
    const RK = th.rk.map(hex), snow = th.snow;
    // 기슭: 산 칸 주변을 바위+풀 섞은 둔덕으로 깔아 한 덩어리로 보이게 한다
    for (let y = 0; y < NH; y++) for (let x = 0; x < NW; x++) {
      const a = mf[y * NW + x]; if (PAINT || a < .28) continue;
      const k = Math.min(1, (a - .28) * 2.2), c = get(x, y);
      put(x, y, c.map((v, q) => v * (1 - k * .75) + (RK[2][q] * .5 + [58, 78, 50][q] * .5) * k * .75 + (n2[y * NW + x] - .5) * 10));
    }
    const peaks = [];
    for (let ty = 0; ty < H_; ty++) for (let tx = 0; tx < W; tx++) if (!PAINT && MAP[ty][tx] === 'M') {
      const cx = tx * P + 16, by = ty * P + 29, up = isCh(tx, ty - 1, 'M'), side = isCh(tx - 1, ty, 'M') || isCh(tx + 1, ty, 'M');
      const big = 26 + R() * 10 + (up ? 4 : 0);
      peaks.push([cx + R() * 6 - 3, by - 3, big, 15 + R() * 3]);
      peaks.push([cx - 11 + R() * 4, by + 1, 17 + R() * 6, 11 + R() * 2]);
      peaks.push([cx + 11 + R() * 4, by + 1, 15 + R() * 6, 10 + R() * 2]);
      if (side) peaks.push([cx + 16 * (isCh(tx + 1, ty, 'M') ? 1 : -1), by - 6, 20 + R() * 6, 11]);
    }
    peaks.sort((p, q) => p[1] - q[1]);
    for (const [bx, by, h, hw] of peaks) {
      const crest = bx + (R() - .5) * hw * .5;
      for (let y = 0; y < h; y++) {
        const f = y / h, half = hw * Math.pow(f, .85) + (y === 0 ? 0 : .5), gy = Math.round(by - h + y);
        for (let x = -half; x <= half; x++) {
          const gx = Math.round(bx + x), i = Math.min(NW - 1, Math.max(0, gx)) + Math.min(NH - 1, Math.max(0, gy)) * NW, nz = n2[i];
          const u = (gx - crest) / Math.max(1, half);
          let k = u < -.08 ? (nz > .58 ? 0 : 1) : (nz < .36 ? 3 : 2);
          if (Math.abs(u) < .06 && f > .12) k = 3;                    // 능선의 어두운 골
          if (u < -.5 && f > .4 && nz > .7) k = 0;
          let c = RK[k].slice();
          if (snow && f < .26 + nz * .08 && u < .5) c = u < -.05 ? [240, 244, 248] : [186, 198, 212];
          if (f > .86) c = c.map((v, q) => v * .72 + [58, 80, 52][q] * .28);   // 기슭은 풀빛
          if (x <= -half + .8 || x >= half - .8 || y === 0) c = [30, 26, 30];
          put(gx, gy, c);
        }
      }
    }
  }
  // 성벽·성루·성문
  const isW = (x, y) => isCh(x, y, 'XKG');
  const ST = [hex('#b4af9c'), hex('#8f8a78'), hex('#5f5b4e')];
  for (let ty = 0; ty < H_; ty++) for (let tx = 0; tx < W; tx++) {
    const ch = MAP[ty][tx]; if (!'XKG'.includes(ch)) continue;
    const X0 = tx * P, Y0 = ty * P;
    rect(X0, Y0, X0 + 31, Y0 + 31, ST[1]);
    for (let r = 0; r < 4; r++) { const yy = Y0 + r * 8; rect(X0, yy, X0 + 31, yy, ST[2]); for (let x = X0 + (r & 1) * 8; x < X0 + 32; x += 16) rect(x, yy, x, yy + 7, ST[2]); rect(X0, yy + 1, X0 + 31, yy + 1, ST[0]); }
    rect(X0, Y0 + 26, X0 + 31, Y0 + 31, ST[2]);
    if (!isW(tx, ty - 1)) { rect(X0, Y0, X0 + 31, Y0 + 3, ST[0]); for (let i = 0; i < 4; i++) { rect(X0 + 2 + i * 8, Y0 - 4, X0 + 6 + i * 8, Y0 + 1, ST[0]); rect(X0 + 6 + i * 8, Y0 - 4, X0 + 6 + i * 8, Y0 + 1, ST[2]); } }
    if (ch === 'K') { rect(X0 + 4, Y0 + 4, X0 + 27, Y0 + 27, [118, 70, 46]); rect(X0 + 6, Y0 + 6, X0 + 25, Y0 + 25, [150, 92, 60]); rect(X0 + 13, Y0 + 14, X0 + 18, Y0 + 27, [30, 22, 22]); for (let x = X0 + 2; x < X0 + 30; x += 3) rect(x, Y0 + 2, x + 1, Y0 + 4, [70, 100, 150]); }
    if (ch === 'G') { rect(X0 + 4, Y0 + 6, X0 + 27, Y0 + 31, [66, 44, 28]); rect(X0 + 7, Y0 + 9, X0 + 24, Y0 + 31, [30, 20, 16]); for (let x = X0 + 9; x < X0 + 24; x += 5) rect(x, Y0 + 9, x, Y0 + 31, [92, 64, 40]); rect(X0 + 15, Y0 + 20, X0 + 16, Y0 + 22, GO_);
    }
  }
  // 마을·요새·성채
  for (let ty = 0; ty < H_; ty++) for (let tx = 0; tx < W; tx++) {
    const ch = MAP[ty][tx]; if (!'VRC'.includes(ch)) continue;
    const X0 = tx * P, Y0 = ty * P;
    disc(X0 + 16, Y0 + 24, 14, [80, 74, 54]);
    if (ch === 'V') for (const [hx, hy] of [[5, 11], [17, 8], [11, 19]]) { rect(X0 + hx, Y0 + hy + 5, X0 + hx + 9, Y0 + hy + 12, [196, 170, 120]); rect(X0 + hx, Y0 + hy + 5, X0 + hx + 1, Y0 + hy + 12, [226, 200, 150]); rect(X0 + hx + 4, Y0 + hy + 8, X0 + hx + 6, Y0 + hy + 12, [70, 48, 32]); for (let r = 0; r < 5; r++) rect(X0 + hx - 1 + r, Y0 + hy + r, X0 + hx + 10 - r, Y0 + hy + r, r < 2 ? [150, 70, 48] : [120, 52, 36]); }
    if (ch === 'R') { for (let i = 0; i < 8; i++) { const px = X0 + 3 + i * 3.5; rect(px | 0, Y0 + 12, (px | 0) + 2, Y0 + 28, [126, 92, 52]); rect(px | 0, Y0 + 12, px | 0, Y0 + 28, [164, 124, 72]); put(px + 1, Y0 + 11, [126, 92, 52]); } rect(X0 + 2, Y0 + 18, X0 + 30, Y0 + 19, [66, 46, 28]); rect(X0 + 15, Y0 + 2, X0 + 15, Y0 + 13, [60, 42, 28]); rect(X0 + 16, Y0 + 3, X0 + 24, Y0 + 7, [190, 66, 58]); }
    if (ch === 'C') { rect(X0 + 3, Y0 + 12, X0 + 28, Y0 + 28, ST[1]); rect(X0 + 3, Y0 + 12, X0 + 28, Y0 + 13, ST[0]); rect(X0 + 3, Y0 + 25, X0 + 28, Y0 + 28, ST[2]); for (const cx of [2, 24]) { rect(X0 + cx, Y0 + 6, X0 + cx + 5, Y0 + 28, ST[1]); rect(X0 + cx, Y0 + 5, X0 + cx + 5, Y0 + 7, ST[0]); } rect(X0 + 10, Y0 + 2, X0 + 21, Y0 + 20, [160, 156, 136]); for (let r = 0; r < 5; r++) rect(X0 + 8 + r * 2, Y0 + r, X0 + 23 - r * 2, Y0 + r, [58, 90, 140]); rect(X0 + 14, Y0 + 12, X0 + 17, Y0 + 20, [30, 22, 22]); }
    // 회복 표시
    disc(X0 + 26, Y0 + 6, 5, [20, 50, 34]); rect(X0 + 24, Y0 + 5, X0 + 28, Y0 + 7, [150, 232, 170]); rect(X0 + 25, Y0 + 4, X0 + 27, Y0 + 8, [150, 232, 170]);
  }
  ctx.putImageData(img, 0, 0);
  const el = $('terrain');
  el.setAttribute('class', 'terrain ' + ((BATTLE && BATTLE.time) || 'day'));
  $('board').style.background = '#4a6e36';
  el.setAttribute('viewBox', `0 0 ${NW} ${NH}`);
  el.innerHTML = `<image href="${cv.toDataURL('image/png')}" width="${NW}" height="${NH}" style="image-rendering:pixelated"/>`;
  let cy = $('canopy');
  if (!cy) { cy = document.createElement('img'); cy.id = 'canopy'; cy.alt = ''; $('board').appendChild(cy); }
  if (OV) { const oc = document.createElement('canvas'); oc.width = NW; oc.height = NH; oc.getContext('2d').putImageData(new ImageData(OV, NW, NH), 0, 0); cy.src = oc.toDataURL('image/png'); cy.style.display = 'block'; }
  else cy.style.display = 'none';
}
const GO_ = [226, 178, 64];
