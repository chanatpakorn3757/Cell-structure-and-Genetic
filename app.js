document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. ระบบเปลี่ยน THEME & สลับหน้า VIEW
  // ==========================================
  const themes = [
    { id: 'abyssal',  label: 'ABYSSAL' },
    { id: 'phosphor', label: 'PHOSPHOR' },
    { id: 'amber',    label: 'AMBER CRT' },
    { id: 'titanium', label: 'TITANIUM' }
  ];

  let currentThemeIdx = 0;
  const savedThemeId = localStorage.getItem('seiko_labs_theme');
  if (savedThemeId) {
    const idx = themes.findIndex(t => t.id === savedThemeId);
    if (idx !== -1) currentThemeIdx = idx;
  }

  function getVarColor(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#38bdf8';
  }

  function applyTheme(idx) {
    const t = themes[idx];
    document.documentElement.setAttribute('data-theme', t.id);
    document.getElementById('themeLabel').textContent = t.label;
    localStorage.setItem('seiko_labs_theme', t.id);
    drawCellCanvas();
  }

  document.getElementById('themeBtn').addEventListener('click', () => {
    currentThemeIdx = (currentThemeIdx + 1) % themes.length;
    applyTheme(currentThemeIdx);
  });

  const tabCellBtn = document.getElementById('tabCellBtn');
  const tabDnaBtn = document.getElementById('tabDnaBtn');
  const tabPunnettBtn = document.getElementById('tabPunnettBtn');

  const cellView = document.getElementById('cellView');
  const dnaView = document.getElementById('dnaView');
  const punnettView = document.getElementById('punnettView');

  function switchView(v) {
    tabCellBtn.classList.toggle('active', v === 'cell');
    tabDnaBtn.classList.toggle('active', v === 'dna');
    tabPunnettBtn.classList.toggle('active', v === 'punnett');

    cellView.classList.toggle('hidden', v !== 'cell');
    dnaView.classList.toggle('hidden', v !== 'dna');
    punnettView.classList.toggle('hidden', v !== 'punnett');
  }

  tabCellBtn.addEventListener('click', () => switchView('cell'));
  tabDnaBtn.addEventListener('click', () => switchView('dna'));
  tabPunnettBtn.addEventListener('click', () => switchView('punnett'));

  // ==========================================
  // 2. VIEW 1: ANATOMICAL CELL STRUCTURE EXPLORER
  // ==========================================
  const organellesData = [
    {
      id: 'nucleus',
      name: 'นิวเคลียส (Nucleus)',
      presence: 'พบทั้งในเซลล์พืชและเซลล์สัตว์',
      plantOnly: false,
      x: 225, y: 195, r: 46,
      desc: 'ศูนย์ควบคุมการทำงานของเซลล์และเก็บรักษาสารพันธุกรรม (DNA) ควบคุมการแบ่งเซลล์และการแสดงออกของยีน',
      keypoint: 'จุดเด่น: มีเยื่อหุ้ม 2 ชั้น พร้อมรูนิวเคลียร์ (Nuclear Pore) และนิวคลีโอลัส (Nucleolus) ด้านในสำหรับสร้างไรโบโซม'
    },
    {
      id: 'mitochondria',
      name: 'ไมโทคอนเดรีย (Mitochondria)',
      presence: 'พบทั้งในเซลล์พืชและเซลล์สัตว์',
      plantOnly: false,
      x: 125, y: 125, r: 32,
      desc: 'โรงไฟฟ้าของเซลล์ ทำหน้าที่สลายสารอาหารระดับเซลล์ (Cellular Respiration) เพื่อสร้างพลังงานในรูป ATP',
      keypoint: 'จุดเด่น: มีเยื่อหุ้ม 2 ชั้น เยื่อชั้นในพับทบไปมาเรียกว่า Cristae เพื่อเพิ่มพื้นที่ผิวในการสร้างพลังงาน'
    },
    {
      id: 'er',
      name: 'ร่างแหเอนโดพลาซึม (ER)',
      presence: 'พบทั้งในเซลล์พืชและเซลล์สัตว์',
      plantOnly: false,
      x: 300, y: 145, r: 36,
      desc: 'แบ่งเป็น RER (มีไรโบโซมเกาะ ทำหน้าที่สังเคราะห์โปรตีน) และ SER (สังเคราะห์ไขมันและกำจัดสารพิษ)',
      keypoint: 'จุดเด่น: เป็นท่อแบนพับซ้อนเชื่อมต่อโดยตรงกับเยื่อหุ้มนิวเคลียสเพื่อลำเลียงสารไปทั่วเซลล์'
    },
    {
      id: 'golgi',
      name: 'กอลจิบอดี (Golgi Apparatus)',
      presence: 'พบทั้งในเซลล์พืชและเซลล์สัตว์',
      plantOnly: false,
      x: 325, y: 265, r: 32,
      desc: 'ศูนย์บรรจุและขนส่งสาร ทำหน้าที่ดัดแปลงโปรตีนและไขมัน แล้วบรรจุใส่ถุง Vesicle ส่งออกนอกเซลล์',
      keypoint: 'จุดเด่น: มีลักษณะเป็นถุงแบนซ้อนกันเป็นชั้นๆ (Cisternae) และมีถุงเล็กๆ แตกตัวออกที่ปลายขอบ'
    },
    {
      id: 'ribosome',
      name: 'ไรโบโซม (Ribosome)',
      presence: 'พบในเซลล์ทุกชนิด (ทั้งยูแคริโอตและโพรแคริโอต)',
      plantOnly: false,
      x: 145, y: 275, r: 24,
      desc: 'โรงงานสังเคราะห์โปรตีน ทำหน้าที่อ่านรหัสจาก mRNA เพื่อนำกรดอะมิโนมาเรียงต่อกันเป็นสายพอลิเพปไทด์',
      keypoint: 'จุดเด่น: ประกอบด้วยหน่วยย่อยใหญ่และหน่วยย่อยเล็ก ไม่มีเยื่อหุ้ม'
    },
    {
      id: 'chloroplast',
      name: 'คลอโรพลาสต์ (Chloroplast)',
      presence: 'พบเฉพาะในเซลล์พืชและสาหร่าย',
      plantOnly: true,
      x: 118, y: 205, r: 34,
      desc: 'บรรจุสารสีเขียวคลอโรฟิลล์ ทำหน้าที่สังเคราะห์ด้วยแสง (Photosynthesis) เปลี่ยนพลังงานแสงเป็นน้ำตาลกลูโคส',
      keypoint: 'จุดเด่น: ภายในมีเยื่อไทลาคอยด์ซ้อนกันเป็นตั้งเรียกว่า กรานุม (Granum) และมี DNA ของตัวเอง'
    },
    {
      id: 'vacuole',
      name: 'แซปแวคิวโอล (Central Vacuole)',
      presence: 'พบขนาดใหญ่เด่นชัดในเซลล์พืช',
      plantOnly: true,
      x: 225, y: 305, r: 44,
      desc: 'ถุงเก็บน้ำ แร่ธาตุ และสารอาหารขนาดใหญ่ ช่วยรักษาแรงดันเต่ง (Turgor Pressure) ทำให้เซลล์พืชคงรูปเต่งตึง',
      keypoint: 'จุดเด่น: ล้อมรอบด้วยเยื่อหุ้มชั้นเดียวเรียกว่า Tonoplast ในเซลล์พืชที่โตเต็มที่อาจใหญ่ถึง 80% ของเซลล์'
    },
    {
      id: 'cellwall',
      name: 'ผนังเซลล์ (Cell Wall)',
      presence: 'พบเฉพาะในเซลล์พืช (ไม่พบในเซลล์สัตว์)',
      plantOnly: true,
      x: 230, y: 34, r: 26,
      desc: 'โครงสร้างแข็งแรงชั้นนอกสุดที่ห่อหุ้มเยื่อหุ้มเซลล์ ประกอบด้วยเซลลูโลส ช่วยป้องกันอันตรายและพยุงโครงสร้างพืช',
      keypoint: 'จุดเด่น: ทำให้เซลล์พืชมีรูปร่างเป็นเหลี่ยมคงที่และมีช่องพลาสโมเดสมาตา (Plasmodesmata) เชื่อมเซลล์ข้างเคียง'
    }
  ];

  let cellType = 'animal'; // 'animal' | 'plant'
  let selectedOrgId = 'nucleus';

  const cellCanvas = document.getElementById('cellCanvas');
  const cellCtx = cellCanvas.getContext('2d');
  const chipsContainer = document.getElementById('organelleChips');
  const animalCellBtn = document.getElementById('animalCellBtn');
  const plantCellBtn = document.getElementById('plantCellBtn');

  animalCellBtn.addEventListener('click', () => {
    cellType = 'animal';
    animalCellBtn.classList.add('active');
    plantCellBtn.classList.remove('active');
    if (organellesData.find(o => o.id === selectedOrgId)?.plantOnly) {
      selectedOrgId = 'nucleus';
    }
    renderOrganelleChips();
    updateOrganelleInspector();
    drawCellCanvas();
  });

  plantCellBtn.addEventListener('click', () => {
    cellType = 'plant';
    plantCellBtn.classList.add('active');
    animalCellBtn.classList.remove('active');
    renderOrganelleChips();
    updateOrganelleInspector();
    drawCellCanvas();
  });

  function renderOrganelleChips() {
    chipsContainer.innerHTML = '';
    organellesData.forEach(org => {
      if (cellType === 'animal' && org.plantOnly) return;
      const btn = document.createElement('button');
      btn.className = 'org-chip' + (org.id === selectedOrgId ? ' active' : '');
      btn.textContent = org.name.split(' ')[0];
      btn.addEventListener('click', () => {
        selectedOrgId = org.id;
        renderOrganelleChips();
        updateOrganelleInspector();
        drawCellCanvas();
      });
      chipsContainer.appendChild(btn);
    });
  }

  function updateOrganelleInspector() {
    const org = organellesData.find(o => o.id === selectedOrgId) || organellesData[0];
    document.getElementById('orgTitle').textContent = org.name;
    document.getElementById('orgPresence').textContent = org.presence;
    document.getElementById('orgDesc').textContent = org.desc;
    document.getElementById('orgKeypoint').textContent = org.keypoint;
  }

  // วาดภาพประกอบออร์แกเนลล์แบบสมจริง (Anatomical Rendering)
  function drawCellCanvas() {
    if (!cellCanvas) return;
    const ctx = cellCtx;
    const w = cellCanvas.width;
    const h = cellCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const isLight = document.documentElement.getAttribute('data-theme') === 'titanium';

    ctx.clearRect(0, 0, w, h);

    // 1. วาดโครงสร้างภายนอกเซลล์ (ผนังเซลล์ / เยื่อหุ้มเซลล์ / ไซโทพลาซึม)
    if (cellType === 'plant') {
      const isWallSel = selectedOrgId === 'cellwall';
      // ผนังเซลล์ชั้นนอก (Cell Wall)
      ctx.save();
      ctx.fillStyle = isLight ? '#bbf7d0' : '#14532d';
      ctx.strokeStyle = isWallSel ? '#facc15' : '#22c55e';
      ctx.lineWidth = isWallSel ? 6 : 4;
      ctx.beginPath();
      ctx.roundRect(36, 24, w - 72, h - 48, 34);
      ctx.fill();
      ctx.stroke();

      // ช่อง Plasmodesmata บนผนังเซลล์
      ctx.strokeStyle = isLight ? '#15803d' : '#4ade80';
      ctx.lineWidth = 3;
      [[36, 140, 50, 140], [36, 280, 50, 280], [w - 50, 160, w - 36, 160], [w - 50, 290, w - 36, 290]].forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      });

      // เยื่อหุ้มเซลล์และไซโทพลาซึมชั้นใน
      const cytoGrad = ctx.createRadialGradient(cx, cy, 30, cx, cy, 220);
      cytoGrad.addColorStop(0, isLight ? '#ecfdf5' : '#0f291e');
      cytoGrad.addColorStop(1, isLight ? '#d1fae5' : '#061a12');
      ctx.fillStyle = cytoGrad;
      ctx.strokeStyle = '#86efac';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(50, 38, w - 100, h - 76, 24);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else {
      // เซลล์สัตว์ (รูปทรงโค้งเว้าตามธรรมชาติ + เยื่อหุ้มเซลล์ 2 ชั้น)
      ctx.save();
      const cytoGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, 200);
      cytoGrad.addColorStop(0, isLight ? '#f0f9ff' : '#0c223f');
      cytoGrad.addColorStop(1, isLight ? '#bae6fd' : '#071326');

      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const wobble = Math.sin(a * 3) * 8 + Math.cos(a * 5) * 5;
        const rx = 188 + wobble;
        const ry = 162 + wobble * 0.8;
        const px = cx + Math.cos(a) * rx;
        const py = cy + Math.sin(a) * ry;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = cytoGrad;
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = isLight ? '#0284c7' : '#38bdf8';
      ctx.stroke();

      // เยื่อหุ้มชั้นใน (Inner Leaflet)
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = isLight ? '#38bdf8' : '#7dd3fc';
      ctx.stroke();
      ctx.restore();
    }

    // จุดเม็ดสารในไซโทพลาซึม (Cytosol texture)
    ctx.save();
    ctx.fillStyle = isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.08)';
    for (let i = 0; i < 35; i++) {
      const rx = 85 + ((i * 73) % (w - 170));
      const ry = 70 + ((i * 97) % (h - 140));
      ctx.beginPath();
      ctx.arc(rx, ry, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 2. วาดแซปแวคิวโอล (Central Vacuole) ก่อนเพื่อให้ซ้อนอยู่ด้านล่างอย่างสวยงาม
    if (cellType === 'plant') {
      const vac = organellesData.find(o => o.id === 'vacuole');
      drawVacuole(ctx, vac.x, vac.y, selectedOrgId === 'vacuole');
    }

    // 3. วาดร่างแหเอนโดพลาซึม (ER) รอบนิวเคลียส
    const er = organellesData.find(o => o.id === 'er');
    drawER(ctx, er.x, er.y, selectedOrgId === 'er');

    // 4. วาดนิวเคลียส (Nucleus)
    const nuc = organellesData.find(o => o.id === 'nucleus');
    drawNucleus(ctx, nuc.x, nuc.y, selectedOrgId === 'nucleus');

    // 5. วาดไมโทคอนเดรีย (Mitochondria)
    const mito = organellesData.find(o => o.id === 'mitochondria');
    drawMitochondria(ctx, mito.x, mito.y, -0.45, selectedOrgId === 'mitochondria');

    // 6. วาดคลอโรพลาสต์ (Chloroplast - เฉพาะพืช)
    if (cellType === 'plant') {
      const chloro = organellesData.find(o => o.id === 'chloroplast');
      drawChloroplast(ctx, chloro.x, chloro.y, 0.35, selectedOrgId === 'chloroplast');
    }

    // 7. วาดกอลจิบอดี (Golgi Apparatus)
    const golgi = organellesData.find(o => o.id === 'golgi');
    drawGolgi(ctx, golgi.x, golgi.y, selectedOrgId === 'golgi');

    // 8. วาดไรโบโซม (Ribosomes)
    const ribo = organellesData.find(o => o.id === 'ribosome');
    drawRibosomes(ctx, ribo.x, ribo.y, selectedOrgId === 'ribosome');

    // ป้ายกำกับออร์แกเนลล์ที่กำลังเลือกอยู่
    const activeOrg = organellesData.find(o => o.id === selectedOrgId);
    if (activeOrg) {
      drawCalloutLabel(ctx, activeOrg.x, activeOrg.y - activeOrg.r - 8, activeOrg.name.split(' ')[0]);
    }
  }

  function applyHighlightGlow(ctx, isSelected) {
    if (isSelected) {
      ctx.shadowColor = '#facc15';
      ctx.shadowBlur = 18;
    }
  }

  function drawNucleus(ctx, x, y, isSel) {
    ctx.save();
    applyHighlightGlow(ctx, isSel);
    // เยื่อหุ้มนิวเคลียสชั้นนอก
    const grad = ctx.createRadialGradient(x - 10, y - 10, 6, x, y, 44);
    grad.addColorStop(0, '#818cf8');
    grad.addColorStop(1, '#312e81');
    ctx.fillStyle = grad;
    ctx.strokeStyle = isSel ? '#facc15' : '#a5b4fc';
    ctx.lineWidth = isSel ? 3.5 : 2.5;
    ctx.beginPath();
    ctx.arc(x, y, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // รูนิวเคลียร์ (Nuclear Pores)
    ctx.setLineDash([7, 4]);
    ctx.strokeStyle = '#e0e7ff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x, y, 36, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // เส้นใยโครมาทิน (Chromatin)
    ctx.strokeStyle = 'rgba(224, 231, 255, 0.35)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x - 22, y - 12);
    ctx.bezierCurveTo(x - 5, y - 28, x + 15, y - 5, x + 22, y - 16);
    ctx.moveTo(x - 20, y + 14);
    ctx.bezierCurveTo(x, y + 26, x + 12, y + 5, x + 24, y + 15);
    ctx.stroke();

    // นิวคลีโอลัส (Nucleolus)
    const nucGrad = ctx.createRadialGradient(x - 3, y - 3, 2, x, y, 14);
    nucGrad.addColorStop(0, '#f472b6');
    nucGrad.addColorStop(1, '#831843');
    ctx.fillStyle = nucGrad;
    ctx.beginPath();
    ctx.arc(x, y, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawMitochondria(ctx, x, y, angle, isSel) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    applyHighlightGlow(ctx, isSel);

    // เยื่อหุ้มชั้นนอกรูปแคปซูล
    const grad = ctx.createLinearGradient(-34, -18, 34, 18);
    grad.addColorStop(0, '#f97316');
    grad.addColorStop(1, '#9a3412');
    ctx.fillStyle = grad;
    ctx.strokeStyle = isSel ? '#facc15' : '#fdba74';
    ctx.lineWidth = isSel ? 3 : 2;
    ctx.beginPath();
    ctx.roundRect(-34, -17, 68, 34, 17);
    ctx.fill();
    ctx.stroke();

    // เยื่อหุ้มชั้นในพับทบเป็นรอยหยัก (Cristae)
    ctx.fillStyle = '#fef3c7';
    ctx.strokeStyle = '#ea580c';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-25, 0);
    ctx.lineTo(-20, -10);
    ctx.lineTo(-14, 2);
    ctx.lineTo(-8, -11);
    ctx.lineTo(-2, 3);
    ctx.lineTo(4, -11);
    ctx.lineTo(10, 2);
    ctx.lineTo(16, -10);
    ctx.lineTo(24, 0);
    ctx.lineTo(16, 10);
    ctx.lineTo(10, -2);
    ctx.lineTo(4, 11);
    ctx.lineTo(-2, -3);
    ctx.lineTo(-8, 11);
    ctx.lineTo(-14, -2);
    ctx.lineTo(-20, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawChloroplast(ctx, x, y, angle, isSel) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    applyHighlightGlow(ctx, isSel);

    // เยื่อหุ้ม 2 ชั้นสีเขียวสด
    const grad = ctx.createLinearGradient(-34, -20, 34, 20);
    grad.addColorStop(0, '#22c55e');
    grad.addColorStop(1, '#14532d');
    ctx.fillStyle = grad;
    ctx.strokeStyle = isSel ? '#facc15' : '#86efac';
    ctx.lineWidth = isSel ? 3 : 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 35, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // เชื่อมระหว่างตั้ง (Stroma Lamellae)
    ctx.strokeStyle = '#bbf7d0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-16, -2);
    ctx.lineTo(16, 2);
    ctx.moveTo(-16, 4);
    ctx.lineTo(16, -4);
    ctx.stroke();

    // ตั้งเหรียญไทลาคอยด์ (Grana) 3 ตั้ง
    [-16, 0, 16].forEach((gx, idx) => {
      const discs = idx === 1 ? 4 : 3;
      for (let d = 0; d < discs; d++) {
        const dy = -6 + d * 4.2;
        ctx.fillStyle = '#4ade80';
        ctx.strokeStyle = '#064e3b';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(gx, dy, 6.5, 2.3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    });

    ctx.restore();
  }

  function drawER(ctx, x, y, isSel) {
    ctx.save();
    applyHighlightGlow(ctx, isSel);
    ctx.strokeStyle = isSel ? '#facc15' : '#c084fc';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';

    // วาดท่อพับทบซ้อนกัน 3 ชั้นโค้งโอบนิวเคลียส
    for (let i = 0; i < 3; i++) {
      const off = i * 9;
      ctx.beginPath();
      ctx.moveTo(x - 24 + off * 0.4, y - 28 + off);
      ctx.bezierCurveTo(x + 12 + off, y - 34 + off, x + 28 + off, y + 6 + off, x - 12 + off * 0.5, y + 26 + off * 0.4);
      ctx.stroke();

      // จุดไรโบโซมเกาะบน RER
      ctx.fillStyle = '#fef08a';
      for (let t = 0.2; t <= 0.8; t += 0.3) {
        ctx.beginPath();
        ctx.arc(x - 10 + off + t * 22, y - 20 + off + t * 32, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawGolgi(ctx, x, y, isSel) {
    ctx.save();
    applyHighlightGlow(ctx, isSel);
    ctx.strokeStyle = isSel ? '#facc15' : '#fbbf24';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';

    // ถุงแบน Cisternae โค้งซ้อนกัน 4 ชั้น
    for (let i = 0; i < 4; i++) {
      const dy = -15 + i * 10;
      const span = 22 - Math.abs(1.5 - i) * 3;
      ctx.beginPath();
      ctx.moveTo(x - span, y + dy - 4);
      ctx.quadraticCurveTo(x, y + dy + 6, x + span, y + dy - 4);
      ctx.stroke();
    }

    // ถุง Vesicles แตกตัวออกรอบๆ
    ctx.fillStyle = '#fde047';
    [[x - 27, y - 8], [x + 28, y + 4], [x + 22, y + 18]].forEach(([vx, vy]) => {
      ctx.beginPath();
      ctx.arc(vx, vy, 3.8, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawVacuole(ctx, x, y, isSel) {
    ctx.save();
    applyHighlightGlow(ctx, isSel);
    const grad = ctx.createRadialGradient(x - 12, y - 10, 8, x, y, 52);
    grad.addColorStop(0, 'rgba(165, 243, 252, 0.55)');
    grad.addColorStop(1, 'rgba(6, 182, 212, 0.28)');
    ctx.fillStyle = grad;
    ctx.strokeStyle = isSel ? '#facc15' : '#22d3ee';
    ctx.lineWidth = isSel ? 3.5 : 2;
    ctx.beginPath();
    ctx.ellipse(x, y, 54, 36, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawRibosomes(ctx, x, y, isSel) {
    ctx.save();
    applyHighlightGlow(ctx, isSel);
    const points = [
      [x - 10, y - 6], [x + 6, y - 8], [x - 2, y + 4], [x + 12, y + 7], [x - 14, y + 9]
    ];
    points.forEach(([rx, ry]) => {
      // หน่วยย่อยใหญ่และหน่วยย่อยเล็กประกบกัน
      ctx.fillStyle = isSel ? '#facc15' : '#f472b6';
      ctx.beginPath();
      ctx.arc(rx, ry, 4.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fbcfe8';
      ctx.beginPath();
      ctx.arc(rx + 2.5, ry - 2.5, 2.6, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawCalloutLabel(ctx, x, y, text) {
    ctx.save();
    ctx.font = 'bold 11px sans-serif';
    const textW = ctx.measureText(text).width + 16;
    const boxY = Math.max(12, y - 12);

    ctx.fillStyle = 'rgba(3, 7, 18, 0.88)';
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(x - textW / 2, boxY, textW, 22, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#facc15';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, boxY + 11);
    ctx.restore();
  }

  cellCanvas.addEventListener('pointerdown', (e) => {
    const rect = cellCanvas.getBoundingClientRect();
    const scaleX = cellCanvas.width / rect.width;
    const scaleY = cellCanvas.height / rect.height;
    const px = (e.clientX - rect.left) * scaleX;
    const py = (e.clientY - rect.top) * scaleY;

    for (const org of organellesData) {
      if (cellType === 'animal' && org.plantOnly) continue;
      if (Math.hypot(px - org.x, py - org.y) <= org.r + 8) {
        selectedOrgId = org.id;
        renderOrganelleChips();
        updateOrganelleInspector();
        drawCellCanvas();
        return;
      }
    }
  });

  renderOrganelleChips();
  updateOrganelleInspector();

  // ==========================================
  // 3. VIEW 2: DNA & RNA LAB
  // ==========================================
  const dnaInput = document.getElementById('dnaInput');
  const strandVisualBox = document.getElementById('strandVisualBox');
  const codonGrid = document.getElementById('codonGrid');
  const codonCountBadge = document.getElementById('codonCountBadge');

  const dnaCompMap = { A: 'T', T: 'A', C: 'G', G: 'C' };
  const rnaTransMap = { A: 'U', T: 'A', C: 'G', G: 'C' };

  const codonTable = {
    AUG: 'Met (เริ่มสร้างโปรตีน)',
    UUU: 'Phe', UUC: 'Phe', UUA: 'Leu', UUG: 'Leu',
    UCU: 'Ser', UCC: 'Ser', UCA: 'Ser', UCG: 'Ser',
    UAU: 'Tyr', UAC: 'Tyr', UAA: 'STOP (หยุด)', UAG: 'STOP (หยุด)',
    UGU: 'Cys', UGC: 'Cys', UGA: 'STOP (หยุด)', UGG: 'Trp',
    CUU: 'Leu', CUC: 'Leu', CUA: 'Leu', CUG: 'Leu',
    CCU: 'Pro', CCC: 'Pro', CCA: 'Pro', CCG: 'Pro',
    CAU: 'His', CAC: 'His', CAA: 'Gln', CAG: 'Gln',
    CGU: 'Arg', CGC: 'Arg', CGA: 'Arg', CGG: 'Arg',
    AUU: 'Ile', AUC: 'Ile', AUA: 'Ile',
    ACU: 'Thr', ACC: 'Thr', ACA: 'Thr', ACG: 'Thr',
    AAU: 'Asn', AAC: 'Asn', AAA: 'Lys', AAG: 'Lys',
    AGU: 'Ser', AGC: 'Ser', AGA: 'Arg', AGG: 'Arg',
    GUU: 'Val', GUC: 'Val', GUA: 'Val', GUG: 'Val',
    GCU: 'Ala', GCC: 'Ala', GCA: 'Ala', GCG: 'Ala',
    GAU: 'Asp', GAC: 'Asp', GAA: 'Glu', GAG: 'Glu',
    GGU: 'Gly', GGC: 'Gly', GGA: 'Gly', GGG: 'Gly'
  };

  function processDnaSequence() {
    const clean = dnaInput.value.toUpperCase().replace(/[^ATCG]/g, '');
    dnaInput.value = clean;

    const colsDiv = document.createElement('div');
    colsDiv.className = 'base-columns';

    let mrnaStr = '';
    for (let i = 0; i < clean.length; i++) {
      const bTemplate = clean[i];
      const bCoding = dnaCompMap[bTemplate];
      const bRna = rnaTransMap[bTemplate];
      mrnaStr += bRna;

      const col = document.createElement('div');
      col.className = 'base-col';
      col.innerHTML = `
        <span class="row-tag">DNA 3'</span>
        <span class="base-pill b-${bTemplate}">${bTemplate}</span>
        <span class="bond-line"></span>
        <span class="base-pill b-${bCoding}">${bCoding}</span>
        <span class="row-tag">DNA 5'</span>
        <span style="font-size:0.65rem; color:var(--accent);">↓</span>
        <span class="base-pill b-${bRna}">${bRna}</span>
        <span class="row-tag">mRNA</span>
      `;
      colsDiv.appendChild(col);
    }

    strandVisualBox.innerHTML = '';
    strandVisualBox.appendChild(colsDiv);

    codonGrid.innerHTML = '';
    const triplets = mrnaStr.match(/.{1,3}/g) || [];
    codonCountBadge.textContent = `${triplets.length} Codons`;

    triplets.forEach((trip, idx) => {
      const aa = trip.length === 3 ? (codonTable[trip] || 'Unknown') : 'ไม่ครบ 3 เบส';
      const isStop = aa.includes('STOP');
      const box = document.createElement('div');
      box.className = 'codon-box' + (isStop ? ' stop' : '');
      box.innerHTML = `
        <div style="font-size:0.65rem; color:var(--text-muted);">Codon #${idx + 1}</div>
        <div class="codon-triplet">${trip}</div>
        <div class="aa-name">${aa}</div>
      `;
      codonGrid.appendChild(box);
    });
  }

  dnaInput.addEventListener('input', processDnaSequence);

  document.getElementById('randomDnaBtn').addEventListener('click', () => {
    const bases = ['A', 'T', 'C', 'G'];
    const stops = ['ATT', 'ATC', 'ACT'];
    let seq = 'TAC';
    for (let i = 0; i < 9; i++) {
      seq += bases[Math.floor(Math.random() * 4)];
    }
    seq += stops[Math.floor(Math.random() * 3)];
    dnaInput.value = seq;
    processDnaSequence();
  });

  document.getElementById('mutateDnaBtn').addEventListener('click', () => {
    const seq = dnaInput.value.split('');
    if (seq.length === 0) return;
    const bases = ['A', 'T', 'C', 'G'];
    const pos = Math.floor(Math.random() * seq.length);
    const otherBases = bases.filter(b => b !== seq[pos]);
    seq[pos] = otherBases[Math.floor(Math.random() * otherBases.length)];
    dnaInput.value = seq.join('');
    processDnaSequence();
  });

  processDnaSequence();

  // ==========================================
  // 4. VIEW 3: PUNNETT SQUARE LAB
  // ==========================================
  const p1Select = document.getElementById('p1Select');
  const p2Select = document.getElementById('p2Select');
  const punnettTable = document.getElementById('punnettTable');
  const genoRatioText = document.getElementById('genoRatioText');
  const phenoRatioText = document.getElementById('phenoRatioText');
  const probBars = document.getElementById('probBars');

  function formatGenotype(g1, g2) {
    return [g1, g2].sort().join('');
  }

  function updatePunnett() {
    const p1 = p1Select.value.split('');
    const p2 = p2Select.value.split('');

    const offspring = [];
    const grid = [];

    for (let r = 0; r < 2; r++) {
      const rowCells = [];
      for (let c = 0; c < 2; c++) {
        const geno = formatGenotype(p1[c], p2[r]);
        offspring.push(geno);
        rowCells.push(geno);
      }
      grid.push(rowCells);
    }

    punnettTable.innerHTML = `
      <tr>
        <th>P1 \\ P2</th>
        <th>${p1[0]}</th>
        <th>${p1[1]}</th>
      </tr>
      <tr>
        <th>${p2[0]}</th>
        <td>${grid[0][0]}<span class="cell-sub">${grid[0][0].includes('A') ? 'ลักษณะเด่น' : 'ลักษณะด้อย'}</span></td>
        <td>${grid[0][1]}<span class="cell-sub">${grid[0][1].includes('A') ? 'ลักษณะเด่น' : 'ลักษณะด้อย'}</span></td>
      </tr>
      <tr>
        <th>${p2[1]}</th>
        <td>${grid[1][0]}<span class="cell-sub">${grid[1][0].includes('A') ? 'ลักษณะเด่น' : 'ลักษณะด้อย'}</span></td>
        <td>${grid[1][1]}<span class="cell-sub">${grid[1][1].includes('A') ? 'ลักษณะเด่น' : 'ลักษณะด้อย'}</span></td>
      </tr>
    `;

    const counts = { AA: 0, Aa: 0, aa: 0 };
    offspring.forEach(g => counts[g]++);

    const gParts = [];
    if (counts.AA) gParts.push(`${counts.AA} AA`);
    if (counts.Aa) gParts.push(`${counts.Aa} Aa`);
    if (counts.aa) gParts.push(`${counts.aa} aa`);
    genoRatioText.textContent = gParts.join(' : ');

    const domPct = ((counts.AA + counts.Aa) / 4) * 100;
    const recPct = (counts.aa / 4) * 100;
    phenoRatioText.textContent = `ลักษณะเด่น ${domPct}% : ลักษณะด้อย ${recPct}%`;

    probBars.innerHTML = `
      <div class="prob-bar-row">
        <div style="display:flex; justify-content:space-between;"><span>ลักษณะเด่น (Dominant — AA, Aa)</span><strong>${domPct}%</strong></div>
        <div class="bar-track"><div class="bar-fill" style="width:${domPct}%"></div></div>
      </div>
      <div class="prob-bar-row">
        <div style="display:flex; justify-content:space-between;"><span>ลักษณะด้อย (Recessive — aa)</span><strong>${recPct}%</strong></div>
        <div class="bar-track"><div class="bar-fill" style="width:${recPct}%"></div></div>
      </div>
    `;
  }

  p1Select.addEventListener('change', updatePunnett);
  p2Select.addEventListener('change', updatePunnett);
  updatePunnett();

  applyTheme(currentThemeIdx);
});
