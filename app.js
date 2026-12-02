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
  // 2. VIEW 1: CELL STRUCTURE EXPLORER
  // ==========================================
  const organellesData = [
    {
      id: 'nucleus',
      name: 'นิวเคลียส (Nucleus)',
      presence: 'พบทั้งในเซลล์พืชและเซลล์สัตว์',
      plantOnly: false,
      x: 230, y: 210, r: 46,
      desc: 'ศูนย์ควบคุมการทำงานของเซลล์และเก็บรักษาสารพันธุกรรม (DNA) ควบคุมการแบ่งเซลล์และการแสดงออกของยีน',
      keypoint: 'จุดเด่น: มีเยื่อหุ้ม 2 ชั้น พร้อมนิวคลีโอลัส (Nucleolus) ด้านในสำหรับสร้างไรโบโซม'
    },
    {
      id: 'mitochondria',
      name: 'ไมโทคอนเดรีย (Mitochondria)',
      presence: 'พบทั้งในเซลล์พืชและเซลล์สัตว์',
      plantOnly: false,
      x: 135, y: 140, r: 28,
      desc: 'โรงไฟฟ้าของเซลล์ ทำหน้าที่สลายสารอาหารระดับเซลล์ (Cellular Respiration) เพื่อสร้างพลังงานในรูป ATP',
      keypoint: 'จุดเด่น: มีเยื่อหุ้ม 2 ชั้นและมี DNA เป็นของตัวเอง พบมากในเซลล์กล้ามเนื้อและเซลล์ประสาท'
    },
    {
      id: 'er',
      name: 'ร่างแหเอนโดพลาซึม (ER)',
      presence: 'พบทั้งในเซลล์พืชและเซลล์สัตว์',
      plantOnly: false,
      x: 295, y: 155, r: 30,
      desc: 'แบ่งเป็น RER (มีไรโบโซมเกาะ ทำหน้าที่สังเคราะห์โปรตีน) และ SER (สังเคราะห์ไขมันและกำจัดสารพิษ)',
      keypoint: 'จุดเด่น: เชื่อมต่อโดยตรงกับเยื่อหุ้มนิวเคลียสเพื่อลำเลียงสารไปทั่วเซลล์'
    },
    {
      id: 'golgi',
      name: 'กอลจิบอดี (Golgi Apparatus)',
      presence: 'พบทั้งในเซลล์พืชและเซลล์สัตว์',
      plantOnly: false,
      x: 315, y: 265, r: 26,
      desc: 'ศูนย์บรรจุและขนส่งสาร ทำหน้าที่เติมคาร์โบไฮเดรตให้โปรตีนและไขมัน แล้วบรรจุใส่ถุง Vesicle ส่งออกนอกเซลล์',
      keypoint: 'จุดเด่น: ในเซลล์พืชทำหน้าที่สร้างสารประกอบของผนังเซลล์ด้วย'
    },
    {
      id: 'ribosome',
      name: 'ไรโบโซม (Ribosome)',
      presence: 'พบในเซลล์ทุกชนิด (ทั้งยูแคริโอตและโพรแคริโอต)',
      plantOnly: false,
      x: 155, y: 280, r: 20,
      desc: 'โรงงานสังเคราะห์โปรตีน ทำหน้าที่อ่านรหัสจาก mRNA เพื่อนำกรดอะมิโนมาเรียงต่อกันเป็นสายพอลิเพปไทด์',
      keypoint: 'จุดเด่น: เป็นออร์แกเนลล์ขนาดเล็กที่ไม่มีเยื่อหุ้ม'
    },
    {
      id: 'chloroplast',
      name: 'คลอโรพลาสต์ (Chloroplast)',
      presence: 'พบเฉพาะในเซลล์พืชและสาหร่าย',
      plantOnly: true,
      x: 125, y: 215, r: 30,
      desc: 'บรรจุสารสีเขียวคลอโรฟิลล์ ทำหน้าที่สังเคราะห์ด้วยแสง (Photosynthesis) เปลี่ยนพลังงานแสงเป็นน้ำตาลกลูโคส',
      keypoint: 'จุดเด่น: มีเยื่อหุ้ม 2 ชั้น และมี DNA ของตัวเองเช่นเดียวกับไมโทคอนเดรีย'
    },
    {
      id: 'vacuole',
      name: 'แซปแวคิวโอล (Central Vacuole)',
      presence: 'พบขนาดใหญ่เด่นชัดในเซลล์พืช',
      plantOnly: true,
      x: 225, y: 315, r: 34,
      desc: 'ถุงเก็บน้ำ แร่ธาตุ และสารอาหารขนาดใหญ่ ช่วยรักษาแรงดันเต่ง (Turgor Pressure) ทำให้เซลล์พืชคงรูปเต่งตึง',
      keypoint: 'จุดเด่น: ในเซลล์พืชที่โตเต็มที่อาจกินพื้นที่มากถึง 80% ของปริมาตรเซลล์'
    },
    {
      id: 'cellwall',
      name: 'ผนังเซลล์ (Cell Wall)',
      presence: 'พบเฉพาะในเซลล์พืช (ไม่พบในเซลล์สัตว์)',
      plantOnly: true,
      x: 230, y: 42, r: 24,
      desc: 'โครงสร้างแข็งแรงชั้นนอกสุดที่ห่อหุ้มเยื่อหุ้มเซลล์ ประกอบด้วยเซลลูโลส ช่วยป้องกันอันตรายและพยุงโครงสร้างพืช',
      keypoint: 'จุดเด่น: ทำให้เซลล์พืชมีรูปร่างเป็นเหลี่ยมคงที่'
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

  function drawCellCanvas() {
    if (!cellCanvas) return;
    const w = cellCanvas.width;
    const h = cellCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const accent = getVarColor('--accent');
    const cardBg = getVarColor('--bg-card');

    cellCtx.clearRect(0, 0, w, h);

    // วาดขอบเขตเซลล์ (พืช = สี่เหลี่ยมมุมมนมีผนังเซลล์, สัตว์ = วงรีเยื่อหุ้มเซลล์)
    if (cellType === 'plant') {
      cellCtx.strokeStyle = selectedOrgId === 'cellwall' ? '#facc15' : '#4ade80';
      cellCtx.lineWidth = selectedOrgId === 'cellwall' ? 9 : 6;
      cellCtx.beginPath();
      cellCtx.roundRect(45, 30, w - 90, h - 60, 32);
      cellCtx.stroke();

      cellCtx.fillStyle = cardBg;
      cellCtx.beginPath();
      cellCtx.roundRect(54, 39, w - 108, h - 78, 26);
      cellCtx.fill();
    } else {
      cellCtx.fillStyle = cardBg;
      cellCtx.strokeStyle = accent;
      cellCtx.lineWidth = 4;
      cellCtx.beginPath();
      cellCtx.ellipse(cx, cy, 185, 165, 0, 0, Math.PI * 2);
      cellCtx.fill();
      cellCtx.stroke();
    }

    // วาดออร์แกเนลล์แต่ละตัว
    organellesData.forEach(org => {
      if (cellType === 'animal' && org.plantOnly) return;
      if (org.id === 'cellwall') return;

      const isSelected = org.id === selectedOrgId;
      cellCtx.save();
      cellCtx.beginPath();
      cellCtx.arc(org.x, org.y, org.r, 0, Math.PI * 2);

      if (org.id === 'nucleus') cellCtx.fillStyle = '#38bdf8';
      else if (org.id === 'mitochondria') cellCtx.fillStyle = '#f87171';
      else if (org.id === 'chloroplast') cellCtx.fillStyle = '#4ade80';
      else if (org.id === 'vacuole') cellCtx.fillStyle = '#22d3ee';
      else if (org.id === 'er') cellCtx.fillStyle = '#a78bfa';
      else if (org.id === 'golgi') cellCtx.fillStyle = '#fbbf24';
      else cellCtx.fillStyle = '#f472b6';

      cellCtx.globalAlpha = isSelected ? 0.92 : 0.45;
      cellCtx.fill();

      cellCtx.globalAlpha = 1;
      cellCtx.lineWidth = isSelected ? 3.5 : 1.5;
      cellCtx.strokeStyle = isSelected ? '#ffffff' : accent;
      cellCtx.stroke();

      // ชื่อย่อบนออร์แกเนลล์
      cellCtx.fillStyle = '#03060c';
      cellCtx.font = 'bold 11px sans-serif';
      cellCtx.textAlign = 'center';
      cellCtx.textBaseline = 'middle';
      cellCtx.fillText(org.name.split(' ')[0], org.x, org.y);
      cellCtx.restore();
    });
  }

  cellCanvas.addEventListener('pointerdown', (e) => {
    const rect = cellCanvas.getBoundingClientRect();
    const scaleX = cellCanvas.width / rect.width;
    const scaleY = cellCanvas.height / rect.height;
    const px = (e.clientX - rect.left) * scaleX;
    const py = (e.clientY - rect.top) * scaleY;

    for (const org of organellesData) {
      if (cellType === 'animal' && org.plantOnly) continue;
      if (Math.hypot(px - org.x, py - org.y) <= org.r + 6) {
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

    // แปลรหัสทีละ 3 เบส (Codon)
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
    const stops = ['ATT', 'ATC', 'ACT']; // รหัสหยุดเมื่อแปลงเป็น UAA, UAG, UGA
    let seq = 'TAC'; // เริ่มต้นด้วย AUG (Met)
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
    return [g1, g2].sort().join(''); // ให้ 'A' ขึ้นก่อน 'a' เสมอ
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
