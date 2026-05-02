// ================================================
//  澎湖TOP旅行通 - 航班卡 Canvas 產生器
//  card.js
// ================================================

let transport = 'air';

function setType(t) {
  transport = t;
  document.getElementById('togAir').classList.toggle('active', t === 'air');
  document.getElementById('togSea').classList.toggle('active', t === 'sea');
  document.getElementById('codeLabel').textContent = t === 'air' ? '機場條碼號碼' : '碼頭條碼號碼';
  document.getElementById('codeNum').placeholder = t === 'air' ? 'AP401635' : 'CP400774';
}

function makeBarcode(text) {
  const tmp = document.createElement('canvas');
  try {
    JsBarcode(tmp, text || 'AP000000', {
      format: 'CODE128',
      width: 2.8,
      height: 72,
      displayValue: false,
      margin: 0,
      background: '#ffffff',
      lineColor: '#000000'
    });
    return tmp;
  } catch (e) {
    console.warn('Barcode error:', e);
    return null;
  }
}

function wrapText(ctx, text, x, y, maxW, lineH) {
  const chars = Array.from(text);
  let line = '', lines = [];
  for (let i = 0; i < chars.length; i++) {
    const test = line + chars[i];
    if (ctx.measureText(test).width > maxW && line !== '') {
      lines.push(line); line = chars[i];
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  lines.forEach((l, i) => ctx.fillText(l, x, y + i * lineH));
  return lines.length;
}

// ── Draw the Penghu bridge + port illustration (日系卡通) ──
function drawIllustration(ctx, x, y, W, H) {
  const sky1 = ctx.createLinearGradient(x, y, x, y + H);
  sky1.addColorStop(0, '#d6eeff');
  sky1.addColorStop(1, '#a8d8f0');
  ctx.fillStyle = sky1;
  ctx.fillRect(x, y, W, H);

  // Sun
  ctx.fillStyle = '#ffe566';
  ctx.beginPath(); ctx.arc(x + W * 0.82, y + 28, 22, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff8';
  ctx.beginPath(); ctx.arc(x + W * 0.82, y + 28, 16, 0, Math.PI * 2); ctx.fill();
  // sun rays
  ctx.strokeStyle = '#ffe566'; ctx.lineWidth = 2;
  for (let a = 0; a < 360; a += 45) {
    const rad = (a * Math.PI) / 180;
    const r1 = 26, r2 = 33;
    ctx.beginPath();
    ctx.moveTo(x + W * 0.82 + Math.cos(rad) * r1, y + 28 + Math.sin(rad) * r1);
    ctx.lineTo(x + W * 0.82 + Math.cos(rad) * r2, y + 28 + Math.sin(rad) * r2);
    ctx.stroke();
  }

  // Clouds
  function cloud(cx, cy, s) {
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    [[0,0,s*1.1],[s*0.9,-s*0.4,s*0.8],[s*1.8,0,s*0.9],[-s*0.7,s*0.1,s*0.7]].forEach(([dx,dy,r])=>{
      ctx.beginPath(); ctx.arc(cx+dx, cy+dy, r, 0, Math.PI*2); ctx.fill();
    });
  }
  cloud(x+50, y+30, 14);
  cloud(x+200, y+20, 12);

  // Sea
  const sea = ctx.createLinearGradient(x, y + H * 0.5, x, y + H);
  sea.addColorStop(0, '#4db8e8');
  sea.addColorStop(1, '#2286b5');
  ctx.fillStyle = sea;
  ctx.fillRect(x, y + H * 0.52, W, H * 0.48);

  // Sea shimmer lines
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1.2;
  for (let i = 0; i < 5; i++) {
    const sy = y + H * 0.58 + i * 10;
    ctx.beginPath();
    ctx.moveTo(x + 20 + i * 15, sy);
    ctx.lineTo(x + 80 + i * 15, sy);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + W - 100 + i * 10, sy + 4);
    ctx.lineTo(x + W - 40 + i * 10, sy + 4);
    ctx.stroke();
  }

  // ── Penghu Cross-Sea Bridge (跨海大橋) ──
  const bY = y + H * 0.56; // bridge road level
  const bridgeW = W;

  // Bridge road surface
  ctx.fillStyle = '#e8e0d0';
  ctx.fillRect(x, bY - 8, bridgeW, 16);
  // Road markings
  ctx.strokeStyle = '#f0e040'; ctx.lineWidth = 2; ctx.setLineDash([18, 14]);
  ctx.beginPath(); ctx.moveTo(x, bY); ctx.lineTo(x + bridgeW, bY); ctx.stroke();
  ctx.setLineDash([]);

  // Bridge piers
  ctx.fillStyle = '#c8bfaa';
  const pierCount = 6;
  for (let i = 0; i < pierCount; i++) {
    const px = x + 30 + (i / (pierCount - 1)) * (bridgeW - 60);
    const pierH = 28 + Math.sin(i * 0.9) * 8;
    // pier column
    ctx.fillRect(px - 6, bY + 8, 12, pierH);
    // pier cap
    ctx.fillStyle = '#b5aba0';
    ctx.fillRect(px - 9, bY + 8, 18, 6);
    ctx.fillStyle = '#c8bfaa';
  }

  // Cable stays
  ctx.strokeStyle = '#8899aa'; ctx.lineWidth = 1.2;
  [x + bridgeW * 0.28, x + bridgeW * 0.72].forEach(towerX => {
    const towerTop = bY - 52;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.moveTo(towerX, towerTop);
      ctx.lineTo(towerX + i * 32, bY - 8);
      ctx.stroke();
    }
    // Tower
    ctx.fillStyle = '#aab2bc';
    ctx.fillRect(towerX - 5, towerTop, 10, 52);
    ctx.fillStyle = '#c5cdd5';
    ctx.fillRect(towerX - 8, towerTop, 16, 6);
  });

  // ── Pier 3 免稅商店 Building ──
  const bldX = x + W * 0.55;
  const bldY = y + H * 0.25;
  const bldW = 115, bldH = 90;

  // Main building body
  ctx.fillStyle = '#f5ede0';
  ctx.beginPath();
  ctx.roundRect(bldX, bldY, bldW, bldH, 4);
  ctx.fill();
  ctx.strokeStyle = '#d4c8b8'; ctx.lineWidth = 1.5;
  ctx.stroke();

  // Roof line / awning
  ctx.fillStyle = '#1a6fb5';
  ctx.beginPath();
  ctx.moveTo(bldX - 8, bldY + 8);
  ctx.lineTo(bldX + bldW + 8, bldY + 8);
  ctx.lineTo(bldX + bldW, bldY);
  ctx.lineTo(bldX, bldY);
  ctx.closePath();
  ctx.fill();

  // Sign board on building
  ctx.fillStyle = '#1a6fb5';
  ctx.fillRect(bldX + 10, bldY + 14, bldW - 20, 20);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 8px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Pier3 免稅商店', bldX + bldW / 2, bldY + 28);

  // Windows row 1
  [[14,40],[40,40],[66,40],[92,40]].forEach(([dx, dy]) => {
    ctx.fillStyle = '#a8d8f5';
    ctx.fillRect(bldX + dx, bldY + dy, 16, 18);
    ctx.strokeStyle = '#c8d8e8'; ctx.lineWidth = 0.8;
    ctx.strokeRect(bldX + dx, bldY + dy, 16, 18);
    // window cross
    ctx.beginPath();
    ctx.moveTo(bldX + dx + 8, bldY + dy);
    ctx.lineTo(bldX + dx + 8, bldY + dy + 18);
    ctx.moveTo(bldX + dx, bldY + dy + 9);
    ctx.lineTo(bldX + dx + 16, bldY + dy + 9);
    ctx.stroke();
  });

  // Windows row 2
  [[14,64],[40,64],[92,64]].forEach(([dx, dy]) => {
    ctx.fillStyle = '#a8d8f5';
    ctx.fillRect(bldX + dx, bldY + dy, 16, 16);
    ctx.strokeStyle = '#c8d8e8'; ctx.lineWidth = 0.8;
    ctx.strokeRect(bldX + dx, bldY + dy, 16, 16);
  });

  // Door
  ctx.fillStyle = '#6699cc';
  ctx.fillRect(bldX + 62, bldY + 64, 22, 26);
  ctx.fillStyle = '#88bbee';
  ctx.fillRect(bldX + 64, bldY + 66, 9, 22);
  ctx.fillRect(bldX + 75, bldY + 66, 7, 22);

  // Building base
  ctx.fillStyle = '#d4c8b8';
  ctx.fillRect(bldX - 4, bldY + bldH, bldW + 8, 5);

  // ── Cartoon characters (日系 chibi style) ──

  // Character 1: Tourist with luggage (left side of bridge)
  function drawTourist(cx, cy, color) {
    // body
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.ellipse(cx, cy + 10, 10, 14, 0, 0, Math.PI * 2); ctx.fill();
    // head
    ctx.fillStyle = '#ffe0b2';
    ctx.beginPath(); ctx.arc(cx, cy - 10, 10, 0, Math.PI * 2); ctx.fill();
    // hair
    ctx.fillStyle = '#5d3a1a';
    ctx.beginPath();
    ctx.arc(cx, cy - 14, 10, Math.PI, 0); ctx.fill();
    // eyes
    ctx.fillStyle = '#222';
    ctx.beginPath(); ctx.arc(cx - 3, cy - 10, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 3, cy - 10, 1.5, 0, Math.PI * 2); ctx.fill();
    // smile
    ctx.strokeStyle = '#555'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy - 7, 3, 0.2, Math.PI - 0.2); ctx.stroke();
    // legs
    ctx.fillStyle = '#444';
    ctx.fillRect(cx - 6, cy + 22, 5, 12);
    ctx.fillRect(cx + 1, cy + 22, 5, 12);
    // arms
    ctx.strokeStyle = color; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx - 10, cy + 4); ctx.lineTo(cx - 20, cy + 14); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 10, cy + 4); ctx.lineTo(cx + 16, cy + 10); ctx.stroke();
    // luggage
    ctx.fillStyle = '#e84040';
    ctx.fillRect(cx + 14, cy + 4, 14, 20);
    ctx.strokeStyle = '#c02020'; ctx.lineWidth = 1;
    ctx.strokeRect(cx + 14, cy + 4, 14, 20);
    ctx.fillStyle = '#c02020';
    ctx.fillRect(cx + 17, cy + 2, 8, 4);
    // luggage wheel
    ctx.fillStyle = '#888';
    ctx.beginPath(); ctx.arc(cx + 18, cy + 25, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 25, cy + 25, 2.5, 0, Math.PI * 2); ctx.fill();
    // hat
    ctx.fillStyle = '#1a6fb5';
    ctx.beginPath();
    ctx.ellipse(cx, cy - 20, 12, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(cx - 8, cy - 30, 16, 12);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 5px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TOP', cx, cy - 23);
  }

  // Character 2: Local guide waving (right side)
  function drawGuide(cx, cy) {
    ctx.fillStyle = '#2e7d32'; // green shirt
    ctx.beginPath(); ctx.ellipse(cx, cy + 10, 10, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe0b2';
    ctx.beginPath(); ctx.arc(cx, cy - 10, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#222';
    ctx.beginPath();
    ctx.arc(cx, cy - 14, 10, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#222';
    ctx.beginPath(); ctx.arc(cx - 3, cy - 10, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 3, cy - 10, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#555'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy - 7, 3, 0.2, Math.PI - 0.2); ctx.stroke();
    ctx.fillStyle = '#333';
    ctx.fillRect(cx - 6, cy + 22, 5, 12);
    ctx.fillRect(cx + 1, cy + 22, 5, 12);
    // waving arm
    ctx.strokeStyle = '#2e7d32'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx - 10, cy + 4); ctx.lineTo(cx - 14, cy + 16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 10, cy + 4); ctx.lineTo(cx + 22, cy - 4); ctx.stroke();
    ctx.fillStyle = '#ffe0b2';
    ctx.beginPath(); ctx.arc(cx + 22, cy - 8, 5, 0, Math.PI * 2); ctx.fill();
    // flag
    ctx.strokeStyle = '#888'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(cx + 22, cy - 12); ctx.lineTo(cx + 22, cy - 28); ctx.stroke();
    ctx.fillStyle = '#f44336';
    ctx.fillRect(cx + 22, cy - 28, 14, 10);
    ctx.fillStyle = '#fff';
    ctx.font = '5px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('TOP', cx + 24, cy - 21);
  }

  ctx.textAlign = 'left';
  drawTourist(x + 52, bY - 8, '#ff9800');
  drawTourist(x + 88, bY - 12, '#9c27b0');
  drawGuide(x + W - 44, bY - 10);

  // Seagulls
  ctx.strokeStyle = '#555'; ctx.lineWidth = 1.5;
  [[x+120, y+18],[x+160, y+10],[x+300, y+22]].forEach(([gx,gy])=>{
    ctx.beginPath();
    ctx.moveTo(gx-8, gy); ctx.quadraticCurveTo(gx, gy-6, gx+8, gy);
    ctx.stroke();
  });

  // 澎湖 text watermark on sea
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.font = 'bold 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('澎湖', x + W * 0.22, y + H * 0.82);
  ctx.textAlign = 'left';
}

// ── Main generate function ──
function generate() {
  const canvas = document.getElementById('cardCanvas');
  const W = 420, H = 780;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Values
  const cname   = document.getElementById('cname').value.trim() || '旅客姓名';
  const codeNum = document.getElementById('codeNum').value.trim() || (transport === 'air' ? 'AP401635' : 'CP400774');
  const depDate = document.getElementById('depDate').value.trim() || '';
  const depTime = document.getElementById('depTime').value.trim() || '';
  const flight  = document.getElementById('flight').value.trim() || '';
  const dest    = document.getElementById('dest').value.trim() || '';
  const reminder= document.getElementById('reminder').value.trim();

  // ── BG white ──
  ctx.fillStyle = '#fff';
  ctx.roundRect(0, 0, W, H, 14);
  ctx.fill();

  // ── TOP BLUE HEADER ──
  const hdrH = 108;
  const hdrGrad = ctx.createLinearGradient(0, 0, W, hdrH);
  hdrGrad.addColorStop(0, '#0a3d72');
  hdrGrad.addColorStop(1, '#1a6fb5');
  ctx.fillStyle = hdrGrad;
  ctx.beginPath();
  ctx.roundRect(0, 0, W, hdrH, [14, 14, 0, 0]);
  ctx.fill();

  // Pier3 logo
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 44px serif';
  ctx.fillText('Pier', 18, 62);
  ctx.fillStyle = '#f0c040';
  ctx.font = 'bold 48px serif';
  ctx.fillText('3', 90, 62);
  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.font = '13px sans-serif';
  ctx.fillText('三號港免稅商店', 18, 82);

  // Right title block
  ctx.textAlign = 'right';
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('澎湖TOP旅行通', W - 16, 38);
  ctx.font = 'bold 15px sans-serif';
  ctx.fillStyle = '#f0c040';
  ctx.fillText('旅客專用航班卡', W - 16, 60);
  ctx.font = '11px sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.fillText('Shopping Pass', W - 16, 80);
  ctx.textAlign = 'left';

  let y = hdrH + 14;

  // ── Instruction row ──
  ctx.fillStyle = '#444';
  ctx.font = '11px sans-serif';
  ctx.fillText('消費需攜帶  When shopping, please present', 16, y);
  y += 17;
  ctx.fillStyle = '#1a6fb5'; ctx.font = 'bold 12px sans-serif';
  ctx.fillText('1', 16, y);
  ctx.fillStyle = '#333'; ctx.font = '11px sans-serif';
  ctx.fillText(' 航班卡  Shopping Pass', 24, y);
  ctx.fillStyle = '#1a6fb5'; ctx.font = 'bold 12px sans-serif';
  ctx.fillText('2', W / 2, y);
  ctx.fillStyle = '#333'; ctx.font = '11px sans-serif';
  ctx.fillText(' 個人身分證件  Personal I.D. Card', W / 2 + 8, y);
  y += 20;

  // Brand center
  ctx.fillStyle = '#1a6fb5';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('澎湖TOP旅行通', W / 2, y);
  y += 6;
  ctx.fillStyle = '#888';
  ctx.font = '10px sans-serif';
  ctx.fillText('Penghu Top Travel', W / 2, y + 8);
  y += 22;
  ctx.textAlign = 'left';

  // ── Customer name (large) ──
  ctx.fillStyle = '#111';
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(cname, W / 2, y);
  y += 10;
  ctx.textAlign = 'left';

  // divider
  ctx.strokeStyle = '#dde3ea'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(16, y); ctx.lineTo(W - 16, y); ctx.stroke();
  y += 16;

  // ── Transport label ──
  const typeLabel = transport === 'air' ? '機場' : '港口';
  const typeBadge = transport === 'air' ? '✈ 飛機' : '⚓ 輪船';

  // Code block box
  const boxH = 118;
  ctx.fillStyle = transport === 'air' ? '#e8f4fd' : '#fff3e0';
  ctx.roundRect(14, y, W - 28, boxH, 8);
  ctx.fill();
  ctx.strokeStyle = '#1a6fb5'; ctx.lineWidth = 1.5;
  ctx.roundRect(14, y, W - 28, boxH, 8);
  ctx.stroke();

  // Checkbox + type label
  ctx.strokeStyle = '#1a6fb5'; ctx.lineWidth = 2;
  ctx.strokeRect(24, y + 10, 14, 14);
  ctx.fillStyle = '#1a6fb5';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText(typeLabel, 44, y + 23);

  // Code number
  ctx.fillStyle = '#111';
  ctx.font = 'bold 28px monospace';
  ctx.fillText(codeNum, 110, y + 23);

  // Barcode
  const bcCanvas = makeBarcode(codeNum);
  if (bcCanvas) {
    ctx.drawImage(bcCanvas, 18, y + 34, W - 36, 76);
  } else {
    ctx.fillStyle = '#aaa';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('條碼無法產生', W / 2, y + 80);
    ctx.textAlign = 'left';
  }
  y += boxH + 14;

  // ── Departure info ──
  ctx.strokeStyle = '#dde3ea'; ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.moveTo(16, y); ctx.lineTo(W - 16, y); ctx.stroke();
  y += 16;

  const infoRows = [
    ['離境日期：', depDate, '航班：', flight],
    ['離境時間：', depTime, '目的地：', dest]
  ];
  infoRows.forEach(([l1, v1, l2, v2]) => {
    ctx.fillStyle = '#666'; ctx.font = '14px sans-serif';
    ctx.fillText(l1, 20, y);
    ctx.fillStyle = '#111'; ctx.font = 'bold 14px sans-serif';
    ctx.fillText(v1, 90, y);
    ctx.fillStyle = '#666'; ctx.font = '14px sans-serif';
    ctx.fillText(l2, W / 2 + 8, y);
    ctx.fillStyle = '#111'; ctx.font = 'bold 14px sans-serif';
    ctx.fillText(v2, W / 2 + 62, y);
    y += 28;
  });

  // ── Reminder ──
  ctx.strokeStyle = '#dde3ea'; ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.moveTo(16, y); ctx.lineTo(W - 16, y); ctx.stroke();
  y += 18;

  ctx.fillStyle = '#c0392b';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('※溫馨提醒※', W / 2, y);
  y += 20;

  ctx.fillStyle = '#333';
  ctx.font = '13px sans-serif';
  const lines = wrapText(ctx, reminder, 24, y, W - 48, 22);
  y += lines * 22 + 18;
  ctx.textAlign = 'left';

  // ── Illustration (bridge + port + characters) ──
  const illH = H - y - 14;
  if (illH > 80) {
    drawIllustration(ctx, 0, y, W, illH);
  }

  // Card rounded clip border
  ctx.strokeStyle = '#c8d4e0'; ctx.lineWidth = 1.5;
  ctx.roundRect(0.75, 0.75, W - 1.5, H - 1.5, 14);
  ctx.stroke();

  // Show share UI
  document.getElementById('shareBox').style.display = 'block';
  document.querySelector('.preview-hint').style.display = 'none';
  const dataUrl = canvas.toDataURL('image/png');
  const urlEl = document.getElementById('shareUrl');
  urlEl.dataset.full = dataUrl;
  urlEl.textContent = dataUrl.substring(0, 72) + '…（點擊複製完整連結）';
  document.getElementById('shareHint').textContent = '點擊複製 Base64 Data URL（可貼入瀏覽器直接開啟）';
}

function copyUrl() {
  const full = document.getElementById('shareUrl').dataset.full;
  if (!full) return;
  navigator.clipboard.writeText(full).then(() => {
    document.getElementById('shareHint').textContent = '✓ 已複製！貼到瀏覽器網址列即可開啟圖片';
    setTimeout(() => {
      document.getElementById('shareHint').textContent = '點擊複製 Base64 Data URL';
    }, 3500);
  });
}

function downloadCard() {
  const canvas = document.getElementById('cardCanvas');
  if (!canvas.width) return;
  const a = document.createElement('a');
  a.download = '澎湖TOP航班卡.png';
  a.href = canvas.toDataURL('image/png');
  a.click();
}

// Auto preview on load
window.addEventListener('load', () => {
  setTimeout(generate, 600);
});
