
  /* =====================  일기토 연출 (옆모습 전투 장면)  ===================== */
  const DUEL_COL = { gog:['#2f8a5e','#c8392f'], bae:['#a8333a','#dfe3ea'], sil:['#3b6fc4','#dfe3ea'], tang:['#b0382c','#d19a24'], sui:['#6c4c9c','#e3b341'], hy:['#8a2a3a','#e8c84a'], mal:['#d8c8a0','#6b4c30'], pae:['#4a3a1a','#8a7a30'], bir:['#6c4c9c','#e8c84a'], buk:['#355f72','#dfe3ea'], hae:['#c9b46a','#2d2a33'], dbu:['#d8d4c4','#b08a2a'], bur:['#7a2a3a','#e9e2c8'], yr:['#7a4a98','#e8c84a'], wa:['#5a6a4a','#dfe3ea'], hero:['#2f8a5e','#e3b341'] };
  const DUEL_BG = {
    '.': { sky:['#8fb6d6','#e4dcb0'], gr:'#7f9a58', far:'#8fa3a8' }, F: { sky:['#4d6e5c','#a9bf93'], gr:'#4e6b3a', far:'#34523f', trees:1 },
    M: { sky:['#9aa6b8','#d8d0c0'], gr:'#7a756b', far:'#68707e', peaks:1 }, D: { sky:['#d9b27a','#f1dca8'], gr:'#a58f60', far:'#b99a6a' },
    w: { sky:['#8fb6d6','#dbe4d0'], gr:'#4f86a8', far:'#8fa3a8', water:1 }, B: { sky:['#8fb6d6','#dbe4d0'], gr:'#3f6f93', far:'#8fa3a8', water:1 },
    W: { sky:['#8fb6d6','#dbe4d0'], gr:'#3f6f93', far:'#8fa3a8', water:1 }, V: { sky:['#a9c3d6','#ecdcae'], gr:'#9a8a5a', far:'#8d8068', houses:1 },
    X: { sky:['#c98a5e','#f0d9a8'], gr:'#8b857a', far:'#6d675c', wall:1 }
  };
  ['G', 'K', 'R', 'C'].forEach(k => { DUEL_BG[k] = DUEL_BG.X; });
  // 영웅 전용 조형: 일기토 장면에서 갑옷·머리 장식·활·말을 따로 그린다
  const DUEL_STYLE = {
    jm: { main:'#2a2129', acc:'#b5262a', gold:'#e3b341', skin:'#e0ad83', band:'#c43a35', horse:'#3a271e', bd:1, bow:'gak' }
  };
  const duelType = u => u.cls === 'sag' ? 'sag' : u.cls === 'arc' ? 'arc' : u.cls === 'cav' ? (u.sp === 'ac' || u.sp === 'gs' ? 'ac' : u.sp === 'km' ? 'km' : 'cav') : 'inf';
  const DK = '#1b1620', SKIN = '#f1cfa6';
  const easeO = p => 1 - (1 - p) * (1 - p);

  function duelFighter(c, f, t) {
    if (f.img && f.img.complete && f.img.naturalWidth) { duelSprite(c, f, t); return; }
    duelFighterVec(c, f, t);
  }
  // 병종 도트 조형을 크게 키워 그린다 (공격·피격·쓰러짐은 기울임과 이동으로 표현)
  function duelSprite(c, f, t) {
    const im = f.img, S = 4.4, w = im.naturalWidth * S, hh = im.naturalHeight * S, mounted = f.type === 'cav' || f.type === 'ac' || f.type === 'km';
    c.save(); c.imageSmoothingEnabled = false;
    const bob = f.moving ? Math.abs(Math.sin(t * 0.03)) * 8 : Math.sin(t * 0.004 + f.x) * 1.5;
    c.translate(f.x + f.off, f.y + f.sink - bob + 36);
    c.scale(f.dir, 1);
    const lean = f.swing * 0.22 - f.fall * 1.3 + (f.glow ? -0.08 : 0);
    c.translate(0, -2); c.rotate(lean);
    if (f.glow) { c.shadowColor = '#ffe79a'; c.shadowBlur = 26 * f.glow; }
    if (f.draw) c.translate(-f.draw * 8, 0);
    if (f.spear && f.swing > 0) { c.translate(f.swing * 26, -f.swing * 4); c.rotate(f.swing * 0.12); }
    c.drawImage(im, -w / 2, -hh, w, hh);
    c.shadowBlur = 0;
    // 휘두르는 순간의 궤적
    if (!f.fall && f.swing > 0.15 && f.type !== 'arc' && f.type !== 'sag' && f.type !== 'ac') {
      c.globalAlpha = Math.min(0.7, f.swing); c.strokeStyle = '#fff6c8'; c.lineWidth = 8; c.lineCap = 'round';
      c.beginPath();
      if (f.spear) { c.moveTo(-w * 0.15, -hh * 0.78); c.lineTo(w * 0.15 + 150 * f.swing, -hh * 0.78 - 10 * f.swing); } else c.arc(w * 0.2, -hh * 0.55, mounted ? 120 : 90, -1.2, 0.5 + f.swing * 0.6);
      c.stroke();
    }
    c.restore();
  }
  function duelFighterVec(c, f, t) {
    const st = DUEL_STYLE[f.s.id], [main, acc] = st ? [st.main, st.acc] : f.col, mounted = f.type === 'cav' || f.type === 'ac' || f.type === 'km', bow = f.type === 'arc' || f.type === 'ac';
    c.save();
    c.translate(f.x + f.off, f.y + f.sink);
    c.scale(f.dir * 1.22, 1.22);
    const HH = [...String(f.s.id)].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7), hv = st ? 0 : HH % 3, bd = st ? st.bd : (HH >> 3) % 4, skin = st ? st.skin : ['#f1cfa6', '#e6b98a', '#d9a173', '#f4d9b8'][(HH >> 5) % 4], oldh = (HH >> 7) % 4 === 0;
    c.rotate(-f.fall * 1.35);
    c.lineJoin = c.lineCap = 'round';
    const ln = (x1, y1, x2, y2, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
    const fl = (col, w = 2.5) => { c.fillStyle = col; c.strokeStyle = DK; c.lineWidth = w; c.fill(); c.stroke(); };
    const run = f.moving ? t * 0.018 : 0, bob = f.moving ? Math.sin(t * 0.03) * 2 : Math.sin(t * 0.004) * 1;
    let by = 0;                    // 몸통을 올리는 높이(말 위)
    if (mounted) {
      const steel = f.type === 'km', hc = steel ? '#9aa3b2' : st && st.horse ? st.horse : '#5b3b26';
      by = -44;
      for (const [lx, ph] of [[-30, 0], [-18, 2.6], [22, 1.3], [34, 3.9]]) {
        const a = Math.sin(run + ph) * (f.moving ? 0.7 : 0.08);
        c.beginPath(); c.moveTo(lx, -42); c.lineTo(lx + Math.sin(a) * 24, -4 - Math.cos(a) * 2); c.lineWidth = 8; c.strokeStyle = steel ? '#7e8798' : '#4a2f1c'; c.stroke();
        ln(lx + Math.sin(a) * 24 - 2, -4, lx + Math.sin(a) * 24 + 4, -4, 6, DK);
      }
      c.beginPath(); c.moveTo(-42, -54); c.quadraticCurveTo(-66, -42 + Math.sin(t * 0.01) * 4, -60, -16); c.lineWidth = 6; c.strokeStyle = '#2b1a0e'; c.stroke();
      c.beginPath(); c.ellipse(0, -52 + bob, 46, 21, 0, 0, 7); fl(hc);
      if (steel) { for (let i = -3; i <= 3; i++) ln(i * 12, -70 + bob, i * 12, -36 + bob, 1.4, '#5d6676'); }
      c.beginPath(); c.moveTo(30, -62 + bob); c.lineTo(52, -92 + bob); c.lineTo(68, -84 + bob); c.lineTo(48, -48 + bob); c.closePath(); fl(hc);
      c.beginPath(); c.moveTo(52, -92 + bob); c.lineTo(84, -82 + bob); c.lineTo(80, -70 + bob); c.lineTo(62, -76 + bob); c.closePath(); fl(steel ? '#b7bfcc' : '#6b4a2e');
      c.beginPath(); c.arc(70, -83 + bob, 2.2, 0, 7); c.fillStyle = DK; c.fill();
      if (steel) { c.beginPath(); c.moveTo(54, -94 + bob); c.lineTo(56, -104 + bob); c.lineTo(62, -92 + bob); fl('#c8392f', 1.5); }
      c.beginPath(); c.ellipse(-2, -62 + bob, 14, 5, 0, 0, 7); fl(acc, 1.6);
    }
    const hy = mounted ? -46 + bob : bob;   // 사람의 발 위치 기준
    if (!mounted) {
      const st = f.moving ? Math.sin(run * 1.4) * 8 : 0;
      ln(-5, -42 + hy, -7 + st, hy - 2, 9, '#2d2a33'); ln(6, -42 + hy, 8 - st, hy - 2, 9, '#2d2a33');
      ln(-8 + st, hy - 2, -2 + st, hy - 2, 6, DK); ln(5 - st, hy - 2, 12 - st, hy - 2, 6, DK);
    }
    const ty = (mounted ? -62 : -42) + (mounted ? bob : hy);                 // 허리 높이
    const robe = f.type === 'sag';
    c.beginPath();
    if (robe) { c.moveTo(-15, ty - 40); c.lineTo(15, ty - 40); c.lineTo(20, ty + 22); c.lineTo(-20, ty + 22); } else c.rect(-14, ty - 38, 28, 40);
    c.closePath(); fl(main);
    if (f.type === 'km' || f.type === 'arc' || f.type === 'inf') { c.beginPath(); c.rect(-14, ty - 38, 28, 12); c.fillStyle = 'rgba(255,255,255,.18)'; c.fill(); }
    c.beginPath(); c.rect(-14, ty - 4, 28, 5); fl(acc, 1.5);
    if (st) { for (let k = 0; k < 4; k++) ln(-13, ty - 30 + k * 8, 13, ty - 30 + k * 8, 1.1, 'rgba(210,200,222,.4)'); ln(0, ty - 38, 0, ty - 5, 3, st.acc); ln(-14, ty - 38, 14, ty - 38, 2.6, st.gold); ln(-14, ty - 5, 14, ty - 5, 2, st.gold); }
    c.beginPath(); c.arc(2, ty - 52, 12.5, 0, 7); fl(skin);
    if (st) {
      // 머리카락·상투·붉은 머리띠·금 장식
      c.beginPath(); c.moveTo(-11, ty - 50); c.quadraticCurveTo(-13, ty - 68, 2, ty - 69); c.quadraticCurveTo(15, ty - 68, 14, ty - 54); c.quadraticCurveTo(6, ty - 60, -11, ty - 50); c.closePath(); fl('#14100f', 2);
      c.beginPath(); c.arc(-1, ty - 75, 6.5, 0, 7); fl('#14100f', 2);
      ln(-9, ty - 76, 7, ty - 76, 2.6, st.gold); c.beginPath(); c.arc(-9, ty - 76, 1.8, 0, 7); c.fillStyle = st.gold; c.fill(); c.beginPath(); c.arc(7, ty - 76, 1.8, 0, 7); c.fill();
      c.beginPath(); c.moveTo(-12, ty - 57); c.quadraticCurveTo(2, ty - 66, 15, ty - 58); c.lineTo(15, ty - 53); c.quadraticCurveTo(2, ty - 60, -12, ty - 51); c.closePath(); fl(st.band, 1.8);
      c.beginPath(); c.arc(8, ty - 58, 3.2, 0, 7); fl(st.gold, 1.2);
      const fw = Math.sin(t * 0.012) * 3 + (f.moving ? 5 : 0);
      c.beginPath(); c.moveTo(-11, ty - 55); c.quadraticCurveTo(-24 - fw, ty - 58 + fw * 0.4, -34 - fw, ty - 50); c.quadraticCurveTo(-24, ty - 52, -11, ty - 51); c.closePath(); fl(st.band, 1.4);
    } else {
    c.beginPath();
    if (f.type === 'sag') { c.moveTo(-11, ty - 55); c.lineTo(-9, ty - 72); c.lineTo(13, ty - 72); c.lineTo(13, ty - 55); c.lineTo(2, ty - 60); } else { c.moveTo(-10, ty - 53); c.quadraticCurveTo(-10, ty - 70, 2, ty - 70); c.quadraticCurveTo(14, ty - 70, 14, ty - 53); c.quadraticCurveTo(6, ty - 58, -10, ty - 53); }
    c.closePath(); fl(f.type === 'km' ? '#b7bfcc' : f.type === 'sag' ? '#27304f' : acc, 2);
    if (f.type !== 'sag') { c.beginPath(); c.moveTo(2, ty - 70); c.lineTo(5, ty - 82); c.lineTo(-1, ty - 70); fl('#c8392f', 1.5); }
    }
    c.beginPath(); c.arc(8, ty - 52, 1.6, 0, 7); c.fillStyle = DK; c.fill();
    // 장수 개성: 눈썹·수염·투구 장식·어깨 갑옷
    ln(5, ty - 57.5, 13, ty - 56, 2.4, DK);
    if (!oldh) {} else { ln(5, ty - 57.5, 13, ty - 56, 2.4, '#d8d8d8'); }
    const bc = oldh ? '#d8d8d8' : '#2a2220';
    if (bd === 1 || bd === 3) { c.beginPath(); c.moveTo(3, ty - 47); c.quadraticCurveTo(10, ty - 50, 15, ty - 46); c.quadraticCurveTo(10, ty - 45, 3, ty - 45); c.closePath(); c.fillStyle = bc; c.fill(); }
    if (bd === 2 || bd === 3) { c.beginPath(); c.moveTo(-6, ty - 46); c.quadraticCurveTo(-4, ty - 28 - (bd === 2 ? 8 : 0), 6, ty - 30); c.quadraticCurveTo(14, ty - 34, 14, ty - 46); c.quadraticCurveTo(4, ty - 38, -6, ty - 46); c.closePath(); fl(bc, 1.6); }
    if (f.type !== 'sag') {
      if (hv === 1) { c.beginPath(); c.arc(-3, ty - 70, 6, 0, 7); fl('#2a2220', 1.6); ln(-9, ty - 60, 15, ty - 62, 4, acc); }
      if (hv === 2) { c.beginPath(); c.moveTo(-14, ty - 56); c.lineTo(-22, ty - 48); c.lineTo(-8, ty - 50); c.closePath(); fl(acc, 1.6); c.beginPath(); c.moveTo(14, ty - 60); c.lineTo(24, ty - 54); c.lineTo(14, ty - 54); c.closePath(); fl(acc, 1.6); }
      c.beginPath(); c.ellipse(-12, ty - 36, 10, 7, -0.3, 0, 7); fl(acc, 1.8);
    }

    // 무기와 팔
    const sw = f.swing, sx = 6, sy = ty - 34;
    if (bow) {
      const pull = f.draw, bx = sx + 26, by2 = sy + 2;
      ln(sx, sy, bx, by2, 6, SKIN);
      const gak = st && st.bow === 'gak', tX = gak ? bx - 2 : bx - 6, tY = gak ? 34 : 30;
      if (gak) {
        c.beginPath(); c.moveTo(bx - 2, by2 - 34); c.quadraticCurveTo(bx - 12, by2 - 24, bx - 6, by2 - 14); c.bezierCurveTo(bx + 24, by2 - 8, bx + 24, by2 + 8, bx - 6, by2 + 14); c.quadraticCurveTo(bx - 12, by2 + 24, bx - 2, by2 + 34);
        c.lineWidth = 6.4; c.strokeStyle = DK; c.stroke(); c.lineWidth = 4; c.strokeStyle = '#7a4224'; c.stroke();
        for (const dy of [-22, -11, 11, 22]) ln(bx + (Math.abs(dy) > 15 ? -8 : 3) , by2 + dy - 2, bx + (Math.abs(dy) > 15 ? -8 : 3), by2 + dy + 2, 4.4, st.gold);
        ln(bx + 7, by2 - 4, bx + 7, by2 + 4, 5.4, st.acc);
      } else { c.beginPath(); c.moveTo(bx - 6, by2 - 30); c.quadraticCurveTo(bx + 16, by2, bx - 6, by2 + 30); c.lineWidth = 4; c.strokeStyle = '#8a5a2a'; c.stroke(); }
      const px = bx - 4 - pull * 24;
      ln(tX, by2 - tY, px, by2, 1.4, '#efe6cc'); ln(px, by2, tX, by2 + tY, 1.4, '#efe6cc');
      if (pull > 0.05 && !f.shot) { ln(px, by2, bx + 22, by2, 2, '#6a4a2c'); ln(bx + 22, by2, bx + 28, by2, 3, '#dfe3ea'); if (gak) { ln(px, by2, px + 7, by2 - 3.4, 1.8, '#c8392f'); ln(px, by2, px + 7, by2 + 3.4, 1.8, '#c8392f'); ln(px + 3, by2, px + 11, by2, 2.4, '#efe6cc'); } }
      ln(sx - 2, sy, px, by2, 5, SKIN);
    } else if (f.type === 'sag') {
      const a = -1.2 + sw * 1.2;
      const hx = sx + Math.cos(a) * 26, hy2 = sy + Math.sin(a) * 26 + 6;
      ln(sx, sy, hx, hy2, 6, SKIN);
      c.save(); c.translate(hx, hy2); c.rotate(a - 0.4); c.beginPath(); c.ellipse(10, -8, 9, 14, 0, 0, 7); fl('#f4f1e6', 1.8); c.restore();
      if (f.glow > 0) { const g = c.createRadialGradient(hx + 22, hy2, 2, hx + 22, hy2, 26 * f.glow); g.addColorStop(0, 'rgba(255,240,170,.95)'); g.addColorStop(1, 'rgba(255,170,60,0)'); c.fillStyle = g; c.beginPath(); c.arc(hx + 22, hy2, 26 * f.glow, 0, 7); c.fill(); }
    } else {
      const a = mounted ? -0.05 - sw * 0.1 : -2.3 + (sw + 0.4) * 3.0 / 1.4;
      const reach = mounted ? 34 + Math.max(0, sw) * 30 : 30;
      const hx = sx + Math.cos(a) * reach * (mounted ? 1 : 0.9), hy2 = sy + Math.sin(a) * reach * (mounted ? 1 : 0.9) + (mounted ? 4 : 0);
      ln(sx, sy, hx, hy2, 6, SKIN);
      if (mounted) { ln(hx - 30, hy2 + 3, hx + 60, hy2 - 3, 3.2, '#5b4630'); c.beginPath(); c.moveTo(hx + 60, hy2 - 3); c.lineTo(hx + 78, hy2 - 6); c.lineTo(hx + 60, hy2 - 9); fl('#dfe3ea', 1.4); ln(hx + 50, hy2 - 2, hx + 56, hy2 + 9, 3, '#c8392f'); }
      else if (hv === 1) { const ex = hx + Math.cos(a + 0.2) * 70, ey = hy2 + Math.sin(a + 0.2) * 70; ln(hx - 10, hy2 + 4, ex, ey, 3.6, '#5b4630'); c.beginPath(); c.moveTo(ex, ey); c.lineTo(ex + Math.cos(a + 0.2) * 20 - Math.sin(a + 0.2) * 5, ey + Math.sin(a + 0.2) * 20 + Math.cos(a + 0.2) * 5); c.lineTo(ex + Math.cos(a + 0.2) * 20 + Math.sin(a + 0.2) * 5, ey + Math.sin(a + 0.2) * 20 - Math.cos(a + 0.2) * 5); c.closePath(); fl('#dfe3ea', 1.4); c.beginPath(); c.arc(-16, ty - 26, 13, 0, 7); fl(acc, 2); c.beginPath(); c.arc(-16, ty - 26, 4, 0, 7); fl('#e3b341', 1); }
      else if (hv === 2) { const ex = hx + Math.cos(a + 0.1) * 66, ey = hy2 + Math.sin(a + 0.1) * 66; ln(hx - 14, hy2 + 6, ex, ey, 4, '#5b4630'); c.beginPath(); c.moveTo(ex, ey); c.quadraticCurveTo(ex + 16, ey - 18, ex + 2, ey - 34); c.quadraticCurveTo(ex + 28, ey - 14, ex + 12, ey + 4); c.closePath(); fl('#dfe3ea', 1.6); ln(-4, ty - 26, hx, hy2, 5, SKIN); }
      else { ln(hx, hy2, hx + Math.cos(a + 0.2) * 48, hy2 + Math.sin(a + 0.2) * 48, 4.5, DK); ln(hx, hy2, hx + Math.cos(a + 0.2) * 48, hy2 + Math.sin(a + 0.2) * 48, 2.6, '#dfe3ea'); c.beginPath(); c.arc(-16, ty - 26, 14, 0, 7); fl(acc, 2); c.beginPath(); c.arc(-16, ty - 26, 4, 0, 7); fl('#e3b341', 1); }
    }
    c.restore();
  }

  function duelScene(c, W, Hh, tile, t) {
    const bg = DUEL_BG[tile] || DUEL_BG['.'], gy = 262;
    let g = c.createLinearGradient(0, 0, 0, gy); g.addColorStop(0, bg.sky[0]); g.addColorStop(1, bg.sky[1]); c.fillStyle = g; c.fillRect(0, 0, W, gy);
    c.fillStyle = bg.far; c.beginPath(); c.moveTo(0, gy);
    for (let x = 0; x <= W; x += 16) c.lineTo(x, gy - 40 - (bg.peaks ? 50 : 18) * Math.abs(Math.sin(x * 0.011 + 1)) - 8 * Math.sin(x * 0.05));
    c.lineTo(W, gy); c.fill();
    if (bg.trees) { c.fillStyle = '#2b4430'; for (let x = 10; x < W; x += 38) { const h = 50 + (x * 7 % 30); c.beginPath(); c.moveTo(x - 16, gy); c.lineTo(x, gy - h); c.lineTo(x + 16, gy); c.fill(); } }
    if (bg.wall) { c.fillStyle = '#5c564c'; c.fillRect(0, gy - 70, W, 70); for (let x = 0; x < W; x += 28) c.fillRect(x, gy - 84, 16, 14); c.fillStyle = '#3d392f'; c.fillRect(W * 0.62, gy - 120, 70, 120); }
    if (bg.houses) { for (let x = 30; x < W; x += 120) { c.fillStyle = '#6d5a3e'; c.fillRect(x, gy - 44, 60, 44); c.fillStyle = '#3d2f20'; c.beginPath(); c.moveTo(x - 8, gy - 44); c.lineTo(x + 30, gy - 74); c.lineTo(x + 68, gy - 44); c.fill(); } }
    g = c.createLinearGradient(0, gy, 0, Hh); g.addColorStop(0, bg.gr); g.addColorStop(1, '#2a2a22'); c.fillStyle = g; c.fillRect(0, gy, W, Hh - gy);
    c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 2;
    for (let i = 0; i < 9; i++) { const x = ((i * 90 - t * 0.04) % (W + 90) + W + 90) % (W + 90) - 45; c.beginPath(); c.moveTo(x, gy + 14 + (i % 3) * 22); c.lineTo(x + 34, gy + 14 + (i % 3) * 22); c.stroke(); }
    if (bg.water) { c.strokeStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 12; i++) { const x = (i * 71 + t * 0.03) % W, y = gy + 8 + (i % 4) * 18; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 10, y - 4, x + 20, y); c.stroke(); } }
    c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(0, 0, W, 6);
  }

  function playDuel(d) {
    if (FAST() || !d) return Promise.resolve();
    return new Promise(resolve => {
      const cv = document.createElement('canvas'); cv.width = 640; cv.height = 360;
      const h = cv.getContext && cv.getContext('2d'); if (!h) { resolve(); return; }
      // 장면은 큰 그림판에 그린 뒤 작게 줄였다가 키워 도트처럼 보이게 한다(글자는 또렷하게 따로 그림)
      const sc = document.createElement('canvas'); sc.width = 640; sc.height = 360; const c = sc.getContext('2d');
      const tn = document.createElement('canvas'); tn.width = 213; tn.height = 120; const tc = tn.getContext('2d', { willReadFrequently: true });
      const ov = document.createElement('div'); ov.id = 'duelfx';
      ov.style.cssText = 'position:fixed;inset:0;z-index:99;background:rgba(6,5,10,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;touch-action:manipulation';
      cv.style.cssText = 'width:min(96vw,900px);aspect-ratio:16/9;border:3px solid #d0a858;border-radius:3px;box-shadow:0 0 0 2px #4a2a14,0 6px 30px #000a;background:#000;image-rendering:pixelated';
      const sk = document.createElement('button'); sk.type = 'button'; sk.textContent = '건너뛰기 ▶▶';
      sk.style.cssText = 'padding:8px 18px;border-radius:20px;border:1px solid #e3b341;background:#2a2316;color:#f0d37a;font-size:15px;cursor:pointer';
      ov.appendChild(cv); ov.appendChild(sk); document.body.appendChild(ov);
      const imgs = {}; for (const s of [d.a, d.b]) { const im = new Image(); im.src = pSrc(s.id); imgs[s.id] = im; }
      const mkImg = s => { if (!s.img) return null; const im = new Image(); im.src = s.img; return im; };
      const mk = (s, x, dir) => ({ s, x, dir, y: 262, off: 0, sink: 0, fall: 0, swing: 0, draw: 0, glow: 0, shot: false, moving: false, spear: s.id === 'gwt', img: mkImg(s), type: duelType(s), col: DUEL_COL[s.fac] || DUEL_COL.hero, hp: s.hp0 });
      const A = mk(d.a, 180, 1), B = mk(d.b, 460, -1);
      const Wn = d.win === 'a' ? A : B, Ls = Wn === A ? B : A;
      const dL = d.win === 'a' ? d.b.hp0 - d.b.hp1 : d.a.hp0 - d.a.hp1, dW = d.win === 'a' ? d.a.hp0 - d.a.hp1 : d.b.hp0 - d.b.hp1;
      const T0 = 1200, RD = 650;
      const rounds = [{ att: Wn, hit: 0, to: Ls, dmg: 0 }, { att: Ls, hit: 0, to: Wn, dmg: 0 }, { att: Wn, hit: 0, to: Ls, dmg: 0 }, { att: Ls, hit: 0, to: Wn, dmg: 0 }, { att: Wn, hit: 1, to: Ls, dmg: Math.round(dL * 0.5) }, { att: Wn, hit: 1, to: Ls, dmg: dL - Math.round(dL * 0.5) }];
      const TF = T0 + rounds.length * RD, TEND = TF + 2600;
      const parts = [], pops = []; let shake = 0, flash = 0, done = false, raf = 0, t0 = 0;
      const fired = new Set();
      const finish = () => { if (done) return; done = true; cancelAnimationFrame(raf); ov.remove(); resolve(); };
      ov.addEventListener('click', finish); sk.addEventListener('click', ev => { ev.stopPropagation(); finish(); });
      const spark = (x, y, n, col) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 2 + Math.random() * 5; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.5, l: 1, col }); } };
      const ranged = f => f.type === 'arc' || f.type === 'ac' || f.type === 'sag';
      const frame = now => {
        if (done) return; if (!t0) t0 = now; const t = now - t0;
        A.moving = B.moving = false; A.swing = B.swing = 0; A.draw = B.draw = 0; A.glow = B.glow = 0; A.shot = B.shot = false;
        const intro = Math.min(1, t / T0);
        A.off = -(1 - easeO(intro)) * 320; B.off = (1 - easeO(intro)) * 320;
        if (intro < 1) A.moving = B.moving = true;
        const arrows = [];
        if (t >= T0 && t < TF) {
          const i = Math.min(rounds.length - 1, Math.floor((t - T0) / RD)), r = rounds[i], lt = (t - T0) - i * RD, f = r.att, dir = f.dir;
          const wind = Math.min(1, lt / 300), strike = lt < 300 ? 0 : Math.min(1, (lt - 300) / 140), rec = lt < 440 ? 0 : Math.min(1, (lt - 440) / 340);
          const lunge = ranged(f) ? 0 : (strike > 0 ? 1 - rec : wind * 0.3) * 96;
          f.off = lunge * dir; f.moving = !ranged(f) && lt > 150 && lt < 480;
          f.swing = lt < 300 ? -0.4 * wind : lt < 440 ? -0.4 + 1.4 * strike : 1 - rec;
          if (f.type === 'arc' || f.type === 'ac') { f.draw = lt < 300 ? wind : lt < 440 ? 1 : 0; f.shot = lt >= 300; }
          if (f.type === 'sag') f.glow = lt < 440 ? wind : Math.max(0, 1 - rec);
          if (ranged(f) && lt >= 300 && lt < 440) { const p = (lt - 300) / 140; arrows.push({ x: f.x + dir * (40 + p * Math.abs(r.to.x + r.to.off - f.x - dir * 40)), y: f.y - (f.type === 'ac' ? 108 : 78), dir, orb: f.type === 'sag' }); }
          const key = 'h' + i;
          if (lt >= 420 && !fired.has(key)) {
            fired.add(key);
            const hx = (f.x + f.off + r.to.x + r.to.off) / 2, hy = f.y - 80;
            if (r.hit) { spark(r.to.x + r.to.off, hy, 22, '#ffdf7a'); shake = 12; flash = 1; r.to.hit0 = t; r.to.hp = Math.max(r.to.hp - r.dmg, 0); pops.push({ x: r.to.x + r.to.off, y: hy - 30, txt: '-' + r.dmg, t0: t, col: '#ff8472' }); }
            else { spark(hx, hy, 16, '#fff'); shake = 6; r.to.hit0 = t; }
          }
          // 맞은 쪽 반동
          const o = r.to; if (o.hit0 && t - o.hit0 < 260) { const q = 1 - (t - o.hit0) / 260; o.off += -o.dir * 22 * q * (r.hit ? 1 : 0.4); }
        } else if (t >= TF) {
          const q = Math.min(1, (t - TF) / 800);
          Ls.fall = easeO(q) * 0.9; Ls.sink = easeO(q) * 10; Ls.off += -Ls.dir * 24 * easeO(q);
          Wn.swing = -0.3; Wn.off = Wn.dir * 12 * q;
        }
        // 그리기
        c.save();
        const sh = shake > 0.3 ? shake : 0; if (sh) c.translate((Math.random() - .5) * sh, (Math.random() - .5) * sh); shake *= 0.86;
        duelScene(c, 640, 360, d.tile, t);
        for (const f of [A, B]) { c.save(); c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(f.x + f.off, f.y + 2, (f.type === 'inf' || f.type === 'arc' || f.type === 'sag') ? 26 : 56, 7, 0, 0, 7); c.fill(); c.restore(); }
        const order = (Wn.swing > 0.2 || (t < TF && rounds[Math.max(0, Math.min(rounds.length - 1, Math.floor((t - T0) / RD)))].att === A)) ? [B, A] : [A, B];
        c.restore();
        tc.imageSmoothingEnabled = true; tc.drawImage(sc, 0, 0, 213, 120);
        { const im = tc.getImageData(0, 0, 213, 120), dd = im.data; for (let i = 0; i < dd.length; i += 4) { dd[i] = Math.round(dd[i] / 20) * 20; dd[i + 1] = Math.round(dd[i + 1] / 20) * 20; dd[i + 2] = Math.round(dd[i + 2] / 20) * 20; } tc.putImageData(im, 0, 0); }
        h.imageSmoothingEnabled = false; h.drawImage(tn, 0, 0, 213, 120, 0, 0, 640, 360); h.imageSmoothingEnabled = true;
        h.save(); if (sh) h.translate((Math.random() - .5) * sh, (Math.random() - .5) * sh);
        for (const f of order) duelFighter(h, f, t);
        for (const a of arrows) { h.strokeStyle = DK; if (a.orb) { h.fillStyle = '#ffe79a'; h.beginPath(); h.arc(a.x, a.y, 8, 0, 7); h.fill(); } else { h.lineWidth = 3; h.strokeStyle = '#6a4a2c'; h.beginPath(); h.moveTo(a.x - a.dir * 18, a.y); h.lineTo(a.x + a.dir * 12, a.y); h.stroke(); h.fillStyle = '#dfe3ea'; h.beginPath(); h.moveTo(a.x + a.dir * 12, a.y - 3); h.lineTo(a.x + a.dir * 20, a.y); h.lineTo(a.x + a.dir * 12, a.y + 3); h.fill(); } }
        for (const p of parts) { p.x += p.vx; p.y += p.vy; p.vy += 0.25; p.l -= 0.04; }
        for (let i = parts.length - 1; i >= 0; i--) if (parts[i].l <= 0) parts.splice(i, 1);
        for (const p of parts) { h.globalAlpha = Math.max(0, p.l); h.fillStyle = p.col; h.fillRect(p.x, p.y, 4, 4); }
        h.globalAlpha = 1;
        h.textAlign = 'center';
        for (const p of pops) { const q = (t - p.t0) / 900; if (q > 1) continue; h.globalAlpha = 1 - q * q; h.font = '900 30px "Noto Serif KR","Nanum Myeongjo",serif'; h.lineWidth = 5; h.strokeStyle = '#000'; h.fillStyle = p.col; h.strokeText(p.txt, p.x, p.y - q * 36); h.fillText(p.txt, p.x, p.y - q * 36); h.globalAlpha = 1; }
        if (flash > 0.02) { h.fillStyle = `rgba(255,255,255,${flash * 0.45})`; h.fillRect(0, 0, 640, 360); flash *= 0.8; }
        h.restore();
        // 위쪽 표시줄: 초상화, 이름, 체력바
        for (const f of [A, B]) {
          const left = f === A, x0 = left ? 8 : 640 - 8 - 270, y0 = 8, im = imgs[f.s.id];
          h.fillStyle = 'rgba(12,10,16,.82)'; h.fillRect(x0, y0, 270, 40); h.strokeStyle = '#e3b341'; h.lineWidth = 2; h.strokeRect(x0, y0, 270, 40);
          const px = left ? x0 + 4 : x0 + 270 - 36; if (im && im.complete && im.naturalWidth) h.drawImage(im, px, y0 + 4, 32, 32);
          const tx = left ? x0 + 44 : x0 + 8; h.textAlign = 'left'; h.fillStyle = '#f4ecd2'; h.font = '900 15px "Noto Serif KR","Nanum Myeongjo",serif'; h.fillText(f.s.name, tx, y0 + 25);
          h.font = '12px sans-serif'; h.fillStyle = '#e3b341'; h.textAlign = 'right'; h.fillText(f.s.cn, left ? x0 + 262 : x0 + 226, y0 + 25); h.textAlign = 'left';
        }
        h.textAlign = 'center'; h.font = '900 20px "Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif'; h.lineJoin = 'round'; h.lineWidth = 5; h.strokeStyle = '#1a1208'; h.strokeText('일 기 토', 320, 28); h.fillStyle = '#ffd86a'; h.fillText('일 기 토', 320, 28);
        if (t < 900) { h.globalAlpha = Math.min(1, t / 250) * Math.max(0, 1 - Math.max(0, t - 650) / 250); h.fillStyle = '#000a'; h.fillRect(0, 150, 640, 60); h.fillStyle = '#ffd86a'; h.font = '900 40px "Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif'; h.fillText('일기토!', 320 + (1 - Math.min(1, t / 250)) * 80, 195); h.globalAlpha = 1; }
        if (t >= TF + 600) { h.globalAlpha = Math.min(1, (t - TF - 600) / 300); h.fillStyle = '#000b'; h.fillRect(0, 70, 640, 50); h.fillStyle = Wn === A ? '#ffd86a' : '#ff8472'; h.font = '900 30px "Noto Serif KR","Nanum Myeongjo",serif'; h.fillText(Wn.s.name + ' 승리', 320, 106); h.globalAlpha = 1; }
        if (t > TEND) { finish(); return; }
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    });
  }
