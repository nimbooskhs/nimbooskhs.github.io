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
  function buildTerrain() {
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
  function setTile(x, y, ch) { MAP[y][x] = ch; buildTerrain(); }
