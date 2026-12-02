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
  // 2. VIEW 1: DEEP CELL STRUCTURE (13 COMPONENTS)
  // ==========================================
  const organellesData = [
    {
      id: 'nucleus',
      name: 'นิวเคลียส (Nucleus)',
      membrane: 'เยื่อหุ้ม 2 ชั้น (Double Membrane)',
      presence: 'เซลล์พืช & เซลล์สัตว์',
      scope: 'both',
      x: 240, y: 195, r: 44,
      structure: 'ล้อมรอบด้วยเยื่อหุ้มนิวเคลียส 2 ชั้นที่มีรูนิวเคลียร์ (Nuclear Pore Complex) ภายในมีโครมาทิน (DNA + โปรตีน Histone) และนิวคลีโอลัส (Nucleolus)',
      mechanism: 'ควบคุมการแสดงออกของยีน (Gene Expression) การจำลองตัวของ DNA (Replication) และการถอดรหัส (Transcription) สร้าง mRNA, tRNA และหน่วยย่อยไรโบโซม',
      clinical: 'ความสำคัญทางชีวภาพ: เซลล์เม็ดเลือดแดงของสัตว์เลี้ยงลูกด้วยนมที่โตเต็มที่จะสลายนิวเคลียสทิ้งเพื่อเพิ่มพื้นที่บรรจุฮีโมโกลบิน'
    },
    {
      id: 'mitochondria',
      name: 'ไมโทคอนเดรีย (Mitochondria)',
      membrane: 'เยื่อหุ้ม 2 ชั้น (Double Membrane)',
      presence: 'เซลล์พืช & เซลล์สัตว์',
      scope: 'both',
      x: 130, y: 125, r: 32,
      structure: 'เยื่อหุ้มชั้นนอกเรียบ ส่วนเยื่อหุ้มชั้นในพับทบเป็นรอยหยักเรียกว่า Cristae ภายในบรรจุของเหลว Matrix ที่มี mtDNA และไรโบโซม 70S',
      mechanism: 'สังเคราะห์พลังงาน ATP ผ่านกระบวนการหายใจระดับเซลล์ (วัฏจักรเครบส์ใน Matrix และถ่ายทอดอิเล็กตรอนบนเยื่อหุ้ม Cristae)',
      clinical: 'ทฤษฎี Endosymbiosis: มี DNA เป็นวงแหวนและแบ่งตัวเองได้ เชื่อว่าวิวัฒนาการมาจากแบคทีเรียที่เข้ามาอยู่ร่วมกับเซลล์บรรพบุรุษ'
    },
    {
      id: 'rer',
      name: 'ร่างแหเอนโดพลาซึมแบบขรุขระ (RER)',
      membrane: 'เยื่อหุ้ม 1 ชั้น (Single Membrane)',
      presence: 'เซลล์พืช & เซลล์สัตว์',
      scope: 'both',
      x: 310, y: 145, r: 34,
      structure: 'ถุงแบน Cisternae เชื่อมต่อจากเยื่อหุ้มนิวเคลียสชั้นนอก โดยมีไรโบโซม 80S เกาะอยู่หนาแน่นบนผิวด้านนอก',
      mechanism: 'สังเคราะห์โปรตีนที่ต้องส่งออกนอกเซลล์ โปรตีนเยื่อหุ้ม และเอนไซม์ในไลโซโซม พร้อมพับม้วนสายโปรตีนให้ได้รูปร่าง 3 มิติที่ถูกต้อง',
      clinical: 'ตัวอย่างเซลล์ที่พบมาก: เซลล์ตับอ่อนที่หลั่งเอนไซม์ย่อยอาหาร และเซลล์เม็ดเลือดขาว Plasma Cell ที่สร้างแอนติบอดี'
    },
    {
      id: 'ser',
      name: 'ร่างแหเอนโดพลาซึมแบบเรียบ (SER)',
      membrane: 'เยื่อหุ้ม 1 ชั้น (Single Membrane)',
      presence: 'เซลล์พืช & เซลล์สัตว์',
      scope: 'both',
      x: 335, y: 198, r: 24,
      structure: 'เครือข่ายท่อกลมแตกแขนงต่อเนื่องจาก RER แต่ไม่มีไรโบโซมเกาะอยู่บนผิว',
      mechanism: 'สังเคราะห์ลิพิด ฟอสโฟลิพิด และฮอร์โมนสเตียรอยด์ กำจัดสารพิษและยาในเซลล์ตับ รวมถึงสะสมแคลเซียมไอออน (Ca²⁺) ในเซลล์กล้ามเนื้อ',
      clinical: 'ความสำคัญทางชีวภาพ: การได้รับแอลกอฮอล์หรือยาต่อเนื่องจะกระตุ้นให้เซลล์ตับสร้าง SER เพิ่มขึ้น ทำให้เกิดภาวะดื้อยา'
    },
    {
      id: 'golgi',
      name: 'กอลจิบอดี (Golgi Apparatus)',
      membrane: 'เยื่อหุ้ม 1 ชั้น (Single Membrane)',
      presence: 'เซลล์พืช & เซลล์สัตว์',
      scope: 'both',
      x: 330, y: 268, r: 30,
      structure: 'ถุงแบนซ้อนเป็นชั้นๆ 4–8 ชั้น แบ่งเป็นด้านรับ (Cis Face ใกล้ ER) และด้านส่งออก (Trans Face)',
      mechanism: 'ดัดแปลงหมู่คาร์โบไฮเดรตและฟอสเฟตบนโปรตีน (Glycosylation) คัดแยกและบรรจุใส่ถุง Secretory Vesicle เพื่อส่งไปยังเป้าหมาย',
      clinical: 'ความสำคัญในเซลล์พืช: ทำหน้าที่สังเคราะห์พอลิแซ็กคาไรด์ (เพกทินและเฮมิเซลลูโลส) เพื่อสร้างแผ่นกั้นเซลล์ (Cell Plate) ตอนแบ่งเซลล์'
    },
    {
      id: 'ribosome',
      name: 'ไรโบโซม (Ribosome)',
      membrane: 'ไม่มีเยื่อหุ้ม (Non-Membrane)',
      presence: 'พบในเซลล์ทุกชนิด',
      scope: 'both',
      x: 165, y: 278, r: 22,
      structure: 'ประกอบด้วย rRNA และโปรตีน แบ่งเป็นหน่วยย่อยใหญ่ (60S) และหน่วยย่อยเล็ก (40S) ในยูแคริโอต (รวมเป็น 80S)',
      mechanism: 'ทำหน้าที่แปลรหัส (Translation) โดยจับสาย mRNA และดึง tRNA ที่นำกรดอะมิโนมาเชื่อมต่อกันด้วยพันธะเพปไทด์',
      clinical: 'การประยุกต์ใช้ทางการแพทย์: ยาปฏิชีวนะหลายชนิดออกฤทธิ์ยับยั้งไรโบโซม 70S ของแบคทีเรียโดยไม่ทำอันตรายต่อไรโบโซม 80S ของมนุษย์'
    },
    {
      id: 'peroxisome',
      name: 'เพอรอกซิโซม (Peroxisome)',
      membrane: 'เยื่อหุ้ม 1 ชั้น (Single Membrane)',
      presence: 'เซลล์พืช & เซลล์สัตว์',
      scope: 'both',
      x: 168, y: 185, r: 17,
      structure: 'ถุงกลมขนาดเล็กบรรจุเอนไซม์ออกซิเดชันและเอนไซม์ Catalase ที่มีความเข้มข้นสูง',
      mechanism: 'สลายกรดไขมันสายยาว (Beta-oxidation) และเปลี่ยนไฮโดรเจนเปอร์ออกไซด์ (H₂O₂) ที่เป็นพิษให้กลายเป็นน้ำ (H₂O) และออกซิเจน (O₂)',
      clinical: 'ความสำคัญในพืช: ในเมล็ดพืชที่สะสมไขมันจะมีเพอรอกซิโซมชนิดพิเศษเรียกว่า Glyoxysome เพื่อเปลี่ยนไขมันเป็นน้ำตาลให้ต้นอ่อน'
    },
    {
      id: 'cytoskeleton',
      name: 'ไซโทสเกเลตัน (Cytoskeleton)',
      membrane: 'ไม่มีเยื่อหุ้ม (Protein Fibers)',
      presence: 'เซลล์พืช & เซลล์สัตว์',
      scope: 'both',
      x: 278, y: 315, r: 24,
      structure: 'โครงข่ายเส้นใยโปรตีน 3 ชนิด ได้แก่ Microtubules (ทิวบูลิน), Microfilaments (แอกทิน) และ Intermediate Filaments',
      mechanism: 'ค้ำจุนรูปร่างเซลล์ ยึดตรึงตำแหน่งออร์แกเนลล์ และทำหน้าที่เป็นรางให้โปรตีนมอเตอร์ (Kinesin/Dynein) ลำเลียงถุง Vesicle',
      clinical: 'การเคลื่อนที่ของเซลล์: เป็นโครงสร้างแกนกลางของซิเลีย (Cilia) แฟลเจลลัม (Flagella) และการหดตัวของกล้ามเนื้อ'
    },
    {
      id: 'membrane',
      name: 'เยื่อหุ้มเซลล์ (Plasma Membrane)',
      membrane: 'ฟอสโฟลิพิด 2 ชั้น (Lipid Bilayer)',
      presence: 'พบในเซลล์ทุกชนิด',
      scope: 'both',
      x: 240, y: 392, r: 24,
      structure: 'โครงสร้างแบบ Fluid Mosaic Model ประกอบด้วยฟอสโฟลิพิดเรียงตัว 2 ชั้น แทรกด้วยโปรตีนลำเลียง คอเลสเตอรอล และไกลโคโปรตีน',
      mechanism: 'เป็นเยื่อเลือกผ่าน (Semipermeable Membrane) ควบคุมการเข้าออกของสารผ่านการแพร่ ออสโมซิส และ Active Transport รวมถึงรับสัญญาณฮอร์โมน',
      clinical: 'ความสำคัญทางชีวภาพ: คอเลสเตอรอลในเยื่อหุ้มเซลล์สัตว์ช่วยรักษาความเหลว (Fluidity) ไม่ให้เยื่อแข็งตัวเมื่ออุณหภูมิต่ำ'
    },
    {
      id: 'lysosome',
      name: 'ไลโซโซม (Lysosome)',
      membrane: 'เยื่อหุ้ม 1 ชั้น (Single Membrane)',
      presence: 'พบเด่นชัดในเซลล์สัตว์',
      scope: 'animal',
      x: 120, y: 215, r: 22,
      structure: 'ถุงกลมที่สร้างจากกอลจิบอดี ภายในมีสภาวะเป็นกรด (pH ~4.8) และบรรจุเอนไซม์ไฮโดรไลติกมากกว่า 40 ชนิด',
      mechanism: 'ย่อยสลายอาหารที่เซลล์กินเข้ามา (Phagocytosis) กำจัดเชื้อโรค และย่อยสลายออร์แกเนลล์ที่เสื่อมสภาพ (Autophagy)',
      clinical: 'โรคพันธุกรรม: หากขาดเอนไซม์ในไลโซโซมจะเกิดโรค Tay-Sachs ซึ่งมีไขมันสะสมในเซลล์สมองจนเป็นอันตรายถึงชีวิต'
    },
    {
      id: 'centriole',
      name: 'เซนทริโอล (Centriole)',
      membrane: 'ไม่มีเยื่อหุ้ม (Microtubules 9+0)',
      presence: 'พบเฉพาะในเซลล์สัตว์',
      scope: 'animal',
      x: 192, y: 112, r: 20,
      structure: 'แท่งทรงกระบอก 2 อันวางตั้งฉากกันในบริเวณ Centrosome แต่ละแท่งประกอบด้วยหลอด Microtubule เรียงตัวแบบ 9+0 (9 กลุ่มๆ ละ 3 หลอด)',
      mechanism: 'สร้างเส้นใยสปินเดิล (Mitotic Spindle) เพื่อดึงโครโมโซมให้แยกออกจากกันอย่างแม่นยำระหว่างการแบ่งเซลล์แบบไมโทซิสและไมโอซิส',
      clinical: 'ข้อสังเกต: เซลล์พืชชั้นสูงไม่มีเซนทริโอล แต่ยังสามารถสร้างเส้นใยสปินเดิลจากบริเวณ MTOC เพื่อแบ่งเซลล์ได้ตามปกติ'
    },
    {
      id: 'chloroplast',
      name: 'คลอโรพลาสต์ (Chloroplast)',
      membrane: 'เยื่อหุ้ม 2 ชั้น (Double Membrane)',
      presence: 'พบเฉพาะในเซลล์พืช',
      scope: 'plant',
      x: 118, y: 205, r: 34,
      structure: 'เยื่อหุ้ม 2 ชั้น ภายในมีของเหลว Stroma และระบบเยื่อไทลาคอยด์ที่ซ้อนเป็นตั้งเรียกว่า กรานุม (Granum) บรรจุคลอโรฟิลล์และ cpDNA',
      mechanism: 'สังเคราะห์ด้วยแสง (Photosynthesis) แบ่งเป็นปฏิกิริยาแสงบนไทลาคอยด์ (สร้าง ATP, NADPH) และวัฏจักรคัลวินใน Stroma (ตรึง CO₂ เป็นน้ำตาล)',
      clinical: 'กลุ่มพลาสติด (Plastids): สามารถเปลี่ยนแปลงเป็น Chromoplast (ให้สีส้ม/แดงในผลไม้สุก) หรือ Amyloplast (สะสมแป้งในหัวมัน)'
    },
    {
      id: 'vacuole',
      name: 'แซปแวคิวโอล (Central Vacuole)',
      membrane: 'เยื่อหุ้ม 1 ชั้น (Tonoplast)',
      presence: 'พบขนาดใหญ่ในเซลล์พืช',
      scope: 'plant',
      x: 235, y: 305, r: 44,
      structure: 'ถุงขนาดใหญ่ตรงกลางเซลล์พืช ล้อมรอบด้วยเยื่อเลือกผ่าน Tonoplast ภายในบรรจุน้ำ ไอออน กรดอินทรีย์ และรงควัตถุแอนโทไซยานิน',
      mechanism: 'ดูดน้ำเข้าสู่เซลล์เพื่อสร้างแรงดันเต่ง (Turgor Pressure) ดันให้เซลล์พืชขยายขนาดและคงความตั้งตรง รวมถึงสะสมของเสียแทนไลโซโซม',
      clinical: 'ปรากฏการณ์เหี่ยว: เมื่อพืชขาดน้ำ แวคิวโอลจะหดตัวทำให้เยื่อหุ้มเซลล์แยกออกจากผนังเซลล์ (Plasmolysis) ส่งผลให้ใบพืชเหี่ยวเฉา'
    },
    {
      id: 'cellwall',
      name: 'ผนังเซลล์ & พลาสโมเดสมาตา (Cell Wall)',
      membrane: 'โครงสร้างนอกเยื่อหุ้ม (Cellulose)',
      presence: 'พบเฉพาะในเซลล์พืช',
      scope: 'plant',
      x: 240, y: 30, r: 26,
      structure: 'ประกอบด้วยเส้นใยเซลลูโลส (Cellulose Microfibrils) ฝังตัวในเมทริกซ์ของเพกทินและลิกนิน มีช่องเล็กๆ ทะลุถึงเซลล์ข้างเคียงเรียกว่า Plasmodesmata',
      mechanism: 'ป้องกันเซลล์แตกเมื่อได้รับน้ำมากเกินไป ให้ความแข็งแรงเชิงกล และใช้ช่อง Plasmodesmata ลำเลียงน้ำและสารสื่อสารระหว่างเซลล์ (Symplast)',
      clinical: 'ชั้นของผนังเซลล์: พืชทุกชนิดมี Primary Cell Wall และในเนื้อไม้จะสร้าง Secondary Cell Wall ที่สะสมสารลิกนินเพิ่มความแข็งแกร่ง'
    }
  ];

  let cellType = 'animal'; // 'animal' | 'plant'
  let selectedOrgId = 'nucleus';

  const cellCanvas = document.getElementById('cellCanvas');
  const cellCtx = cellCanvas.getContext('2d');
  const chipsContainer = document.getElementById('organelleChips');
  const animalCellBtn = document.getElementById('animalCellBtn');
  const plantCellBtn = document.getElementById('plantCellBtn');
  const cellSummaryBadge = document.getElementById('cellSummaryBadge');

  function isOrgVisible(org) {
    return org.scope === 'both' || org.scope === cellType;
  }

  animalCellBtn.addEventListener('click', () => {
    cellType = 'animal';
    animalCellBtn.classList.add('active');
    plantCellBtn.classList.remove('active');
    cellSummaryBadge.textContent = 'เซลล์สัตว์ (Animal Cell) • ไม่มีผนังเซลล์และคลอโรพลาสต์ แต่มีไลโซโซมและเซนทริโอล';
    const cur = organellesData.find(o => o.id === selectedOrgId);
    if (!cur || !isOrgVisible(cur)) selectedOrgId = 'nucleus';
    renderOrganelleChips();
    updateOrganelleInspector();
    drawCellCanvas();
  });

  plantCellBtn.addEventListener('click', () => {
    cellType = 'plant';
    plantCellBtn.classList.add('active');
    animalCellBtn.classList.remove('active');
    cellSummaryBadge.textContent = 'เซลล์พืช (Plant Cell) • มีผนังเซลล์เซลลูโลส คลอโรพลาสต์ และแซปแวคิวโอลขนาดใหญ่';
    const cur = organellesData.find(o => o.id === selectedOrgId);
    if (!cur || !isOrgVisible(cur)) selectedOrgId = 'nucleus';
    renderOrganelleChips();
    updateOrganelleInspector();
    drawCellCanvas();
  });

  function renderOrganelleChips() {
    chipsContainer.innerHTML = '';
    organellesData.forEach(org => {
      if (!isOrgVisible(org)) return;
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
    document.getElementById('orgMembraneBadge').textContent = org.membrane;
    document.getElementById('orgPresence').textContent = org.presence;
    document.getElementById('orgTitle').textContent = org.name;
    document.getElementById('orgStructure').textContent = org.structure;
    document.getElementById('orgMechanism').textContent = org.mechanism;
    document.getElementById('orgClinical').textContent = org.clinical;
  }

  // วาดภาพประกอบออร์แกเนลล์ครบ 13 ชนิดแบบสมจริง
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
    const isMemSel = selectedOrgId === 'membrane';
    if (cellType === 'plant') {
      const isWallSel = selectedOrgId === 'cellwall';
      ctx.save();
      ctx.fillStyle = isLight ? '#bbf7d0' : '#14532d';
      ctx.strokeStyle = isWallSel ? '#facc15' : '#22c55e';
      ctx.lineWidth = isWallSel ? 6 : 4;
      ctx.beginPath();
      ctx.roundRect(36, 22, w - 72, h - 44, 34);
      ctx.fill();
      ctx.stroke();

      // ช่อง Plasmodesmata
      ctx.strokeStyle = isLight ? '#15803d' : '#86efac';
      ctx.lineWidth = 3;
      [[36, 140, 50, 140], [36, 290, 50, 290], [w - 50, 160, w - 36, 160], [w - 50, 300, w - 36, 300]].forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      });

      // เยื่อหุ้มเซลล์และไซโทพลาซึมชั้นใน
      const cytoGrad = ctx.createRadialGradient(cx, cy, 30, cx, cy, 230);
      cytoGrad.addColorStop(0, isLight ? '#ecfdf5' : '#0f291e');
      cytoGrad.addColorStop(1, isLight ? '#d1fae5' : '#061a12');
      ctx.fillStyle = cytoGrad;
      ctx.strokeStyle = isMemSel ? '#facc15' : '#86efac';
      ctx.lineWidth = isMemSel ? 4.5 : 2;
      ctx.beginPath();
      ctx.roundRect(50, 36, w - 100, h - 72, 24);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else {
      // เซลล์สัตว์ (เยื่อหุ้มไขมัน 2 ชั้น)
      ctx.save();
      const cytoGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, 210);
      cytoGrad.addColorStop(0, isLight ? '#f0f9ff' : '#0c223f');
      cytoGrad.addColorStop(1, isLight ? '#bae6fd' : '#071326');

      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const wobble = Math.sin(a * 3) * 8 + Math.cos(a * 5) * 5;
        const rx = 196 + wobble;
        const ry = 172 + wobble * 0.8;
        const px = cx + Math.cos(a) * rx;
        const py = cy + Math.sin(a) * ry;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = cytoGrad;
      ctx.fill();
      ctx.lineWidth = isMemSel ? 6 : 4.5;
      ctx.strokeStyle = isMemSel ? '#facc15' : (isLight ? '#0284c7' : '#38bdf8');
      ctx.stroke();

      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = isLight ? '#38bdf8' : '#7dd3fc';
      ctx.stroke();
      ctx.restore();
    }

    // 2. วาดไซโทสเกเลตัน (Cytoskeleton Fibers)
    const cytoOrg = organellesData.find(o => o.id === 'cytoskeleton');
    drawCytoskeleton(ctx, cytoOrg.x, cytoOrg.y, selectedOrgId === 'cytoskeleton');

    // 3. วาดแซปแวคิวโอล (Plant Central Vacuole)
    if (cellType === 'plant') {
      const vac = organellesData.find(o => o.id === 'vacuole');
      drawVacuole(ctx, vac.x, vac.y, selectedOrgId === 'vacuole');
    }

    // 4. วาด RER และ SER
    const rer = organellesData.find(o => o.id === 'rer');
    drawRER(ctx, rer.x, rer.y, selectedOrgId === 'rer');

    const ser = organellesData.find(o => o.id === 'ser');
    drawSER(ctx, ser.x, ser.y, selectedOrgId === 'ser');

    // 5. วาดนิวเคลียส (Nucleus)
    const nuc = organellesData.find(o => o.id === 'nucleus');
    drawNucleus(ctx, nuc.x, nuc.y, selectedOrgId === 'nucleus');

    // 6. วาดไมโทคอนเดรีย (Mitochondria)
    const mito = organellesData.find(o => o.id === 'mitochondria');
    drawMitochondria(ctx, mito.x, mito.y, -0.45, selectedOrgId === 'mitochondria');

    // 7. วาดเฉพาะพืช (Chloroplast) หรือเฉพาะสัตว์ (Lysosome + Centriole)
    if (cellType === 'plant') {
      const chloro = organellesData.find(o => o.id === 'chloroplast');
      drawChloroplast(ctx, chloro.x, chloro.y, 0.35, selectedOrgId === 'chloroplast');
    } else {
      const lyso = organellesData.find(o => o.id === 'lysosome');
      drawLysosome(ctx, lyso.x, lyso.y, selectedOrgId === 'lysosome');

      const cent = organellesData.find(o => o.id === 'centriole');
      drawCentriole(ctx, cent.x, cent.y, selectedOrgId === 'centriole');
    }

    // 8. วาดเพอรอกซิโซม (Peroxisome)
    const perox = organellesData.find(o => o.id === 'peroxisome');
    drawPeroxisome(ctx, perox.x, perox.y, selectedOrgId === 'peroxisome');

    // 9. วาดกอลจิบอดี (Golgi Apparatus)
    const golgi = organellesData.find(o => o.id === 'golgi');
    drawGolgi(ctx, golgi.x, golgi.y, selectedOrgId === 'golgi');

    // 10. วาดไรโบโซม (Ribosomes)
    const ribo = organellesData.find(o => o.id === 'ribosome');
    drawRibosomes(ctx, ribo.x, ribo.y, selectedOrgId === 'ribosome');

    // ป้ายกำกับออร์แกเนลล์ที่เลือกอยู่
    const activeOrg = organellesData.find(o => o.id === selectedOrgId);
    if (activeOrg) {
      drawCalloutLabel(ctx, activeOrg.x, activeOrg.y - activeOrg.r - 6, activeOrg.name.split(' ')[0]);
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
    const grad = ctx.createRadialGradient(x - 10, y - 10, 6, x, y, 42);
    grad.addColorStop(0, '#818cf8');
    grad.addColorStop(1, '#312e81');
    ctx.fillStyle = grad;
    ctx.strokeStyle = isSel ? '#facc15' : '#a5b4fc';
    ctx.lineWidth = isSel ? 3.5 : 2.5;
    ctx.beginPath();
    ctx.arc(x, y, 40, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.setLineDash([7, 4]);
    ctx.strokeStyle = '#e0e7ff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x, y, 34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = 'rgba(224, 231, 255, 0.35)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x - 20, y - 10);
    ctx.bezierCurveTo(x - 5, y - 26, x + 15, y - 5, x + 20, y - 14);
    ctx.moveTo(x - 18, y + 12);
    ctx.bezierCurveTo(x, y + 24, x + 12, y + 5, x + 22, y + 14);
    ctx.stroke();

    const nucGrad = ctx.createRadialGradient(x - 3, y - 3, 2, x, y, 13);
    nucGrad.addColorStop(0, '#f472b6');
    nucGrad.addColorStop(1, '#831843');
    ctx.fillStyle = nucGrad;
    ctx.beginPath();
    ctx.arc(x, y, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawMitochondria(ctx, x, y, angle, isSel) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    applyHighlightGlow(ctx, isSel);

    const grad = ctx.createLinearGradient(-32, -16, 32, 16);
    grad.addColorStop(0, '#f97316');
    grad.addColorStop(1, '#9a3412');
    ctx.fillStyle = grad;
    ctx.strokeStyle = isSel ? '#facc15' : '#fdba74';
    ctx.lineWidth = isSel ? 3 : 2;
    ctx.beginPath();
    ctx.roundRect(-32, -16, 64, 32, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fef3c7';
    ctx.strokeStyle = '#ea580c';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-23, 0);
    ctx.lineTo(-18, -9);
    ctx.lineTo(-12, 2);
    ctx.lineTo(-6, -10);
    ctx.lineTo(0, 3);
    ctx.lineTo(6, -10);
    ctx.lineTo(12, 2);
    ctx.lineTo(18, -9);
    ctx.lineTo(23, 0);
    ctx.lineTo(18, 9);
    ctx.lineTo(12, -2);
    ctx.lineTo(6, 10);
    ctx.lineTo(0, -3);
    ctx.lineTo(-6, 10);
    ctx.lineTo(-12, -2);
    ctx.lineTo(-18, 9);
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

    const grad = ctx.createLinearGradient(-34, -20, 34, 20);
    grad.addColorStop(0, '#22c55e');
    grad.addColorStop(1, '#14532d');
    ctx.fillStyle = grad;
    ctx.strokeStyle = isSel ? '#facc15' : '#86efac';
    ctx.lineWidth = isSel ? 3 : 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 34, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#bbf7d0';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-15, -2);
    ctx.lineTo(15, 2);
    ctx.stroke();

    [-15, 0, 15].forEach((gx, idx) => {
      const discs = idx === 1 ? 4 : 3;
      for (let d = 0; d < discs; d++) {
        const dy = -6 + d * 4;
        ctx.fillStyle = '#4ade80';
        ctx.strokeStyle = '#064e3b';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(gx, dy, 6, 2.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    });
    ctx.restore();
  }

  function drawRER(ctx, x, y, isSel) {
    ctx.save();
    applyHighlightGlow(ctx, isSel);
    ctx.strokeStyle = isSel ? '#facc15' : '#c084fc';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';

    for (let i = 0; i < 3; i++) {
      const off = i * 8;
      ctx.beginPath();
      ctx.moveTo(x - 22 + off * 0.4, y - 24 + off);
      ctx.bezierCurveTo(x + 10 + off, y - 30 + off, x + 24 + off, y + 4 + off, x - 10 + off * 0.5, y + 20 + off * 0.4);
      ctx.stroke();

      ctx.fillStyle = '#fef08a';
      for (let t = 0.2; t <= 0.8; t += 0.3) {
        ctx.beginPath();
        ctx.arc(x - 8 + off + t * 20, y - 16 + off + t * 26, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawSER(ctx, x, y, isSel) {
    ctx.save();
    applyHighlightGlow(ctx, isSel);
    ctx.strokeStyle = isSel ? '#facc15' : '#e879f9';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.moveTo(x - 14, y - 10);
    ctx.lineTo(x + 6, y - 14);
    ctx.lineTo(x + 14, y + 2);
    ctx.moveTo(x - 4, y - 12);
    ctx.lineTo(x - 10, y + 8);
    ctx.lineTo(x + 8, y + 12);
    ctx.stroke();
    ctx.restore();
  }

  function drawGolgi(ctx, x, y, isSel) {
    ctx.save();
    applyHighlightGlow(ctx, isSel);
    ctx.strokeStyle = isSel ? '#facc15' : '#fbbf24';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';

    for (let i = 0; i < 4; i++) {
      const dy = -14 + i * 9;
      const span = 21 - Math.abs(1.5 - i) * 3;
      ctx.beginPath();
      ctx.moveTo(x - span, y + dy - 3);
      ctx.quadraticCurveTo(x, y + dy + 5, x + span, y + dy - 3);
      ctx.stroke();
    }

    ctx.fillStyle = '#fde047';
    [[x - 26, y - 7], [x + 26, y + 4], [x + 20, y + 16]].forEach(([vx, vy]) => {
      ctx.beginPath();
      ctx.arc(vx, vy, 3.6, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawLysosome(ctx, x, y, isSel) {
    ctx.save();
    applyHighlightGlow(ctx, isSel);
    const grad = ctx.createRadialGradient(x - 4, y - 4, 2, x, y, 18);
    grad.addColorStop(0, '#fb7185');
    grad.addColorStop(1, '#9f1239');
    ctx.fillStyle = grad;
    ctx.strokeStyle = isSel ? '#facc15' : '#fda4af';
    ctx.lineWidth = isSel ? 3 : 2;
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // เม็ดเอนไซม์ไฮโดรไลติกด้านใน
    ctx.fillStyle = '#ffe4e6';
    [[-5, -4], [5, -3], [0, 5], [-4, 4]].forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.arc(x + dx, y + dy, 1.8, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawCentriole(ctx, x, y, isSel) {
    ctx.save();
    applyHighlightGlow(ctx, isSel);
    ctx.fillStyle = isSel ? '#facc15' : '#34d399';
    ctx.strokeStyle = '#065f46';
    ctx.lineWidth = 1.5;

    // ทรงกระบอก 2 แท่งวางตั้งฉากกัน
    ctx.beginPath();
    ctx.roundRect(x - 14, y - 10, 10, 20, 3);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.roundRect(x - 1, y - 3, 18, 10, 3);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawPeroxisome(ctx, x, y, isSel) {
    ctx.save();
    applyHighlightGlow(ctx, isSel);
    ctx.fillStyle = '#2dd4bf';
    ctx.strokeStyle = isSel ? '#facc15' : '#99f6e4';
    ctx.lineWidth = isSel ? 3 : 1.8;
    ctx.beginPath();
    ctx.arc(x, y, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // แกนผลึกเอนไซม์ Catalase
    ctx.fillStyle = '#115e59';
    ctx.fillRect(x - 4, y - 4, 8, 8);
    ctx.restore();
  }

  function drawCytoskeleton(ctx, x, y, isSel) {
    ctx.save();
    applyHighlightGlow(ctx, isSel);
    ctx.strokeStyle = isSel ? '#facc15' : 'rgba(125, 211, 252, 0.45)';
    ctx.lineWidth = isSel ? 2.6 : 1.6;
    ctx.beginPath();
    ctx.moveTo(x - 45, y - 22);
    ctx.lineTo(x + 48, y + 18);
    ctx.moveTo(x - 32, y + 25);
    ctx.lineTo(x + 36, y - 28);
    ctx.moveTo(x - 10, y - 35);
    ctx.lineTo(x + 12, y + 32);
    ctx.stroke();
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
    ctx.ellipse(x, y, 52, 34, -0.08, 0, Math.PI * 2);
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
      ctx.fillStyle = isSel ? '#facc15' : '#f472b6';
      ctx.beginPath();
      ctx.arc(rx, ry, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fbcfe8';
      ctx.beginPath();
      ctx.arc(rx + 2.4, ry - 2.4, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawCalloutLabel(ctx, x, y, text) {
    ctx.save();
    ctx.font = 'bold 11px sans-serif';
    const textW = ctx.measureText(text).width + 16;
    const boxY = Math.max(10, Math.min(cellCanvas.height - 30, y - 12));

    ctx.fillStyle = 'rgba(3, 7, 18, 0.9)';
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

    let closest = null;
    let minDist = Infinity;

    for (const org of organellesData) {
      if (!isOrgVisible(org)) continue;
      const d = Math.hypot(px - org.x, py - org.y);
      if (d <= org.r + 8 && d < minDist) {
        minDist = d;
        closest = org;
      }
    }

    if (closest) {
      selectedOrgId = closest.id;
      renderOrganelleChips();
      updateOrganelleInspector();
      drawCellCanvas();
    }
  });

  renderOrganelleChips();
  updateOrganelleInspector();

  // ==========================================
  // 3. VIEW 2: DNA & RNA LAB (H-BONDS & GC CONTENT)
  // ==========================================
  const dnaInput = document.getElementById('dnaInput');
  const strandVisualBox = document.getElementById('strandVisualBox');
  const codonGrid = document.getElementById('codonGrid');
  const codonCountBadge = document.getElementById('codonCountBadge');

  const dnaCompMap = { A: 'T', T: 'A', C: 'G', G: 'C' };
  const rnaTransMap = { A: 'U', T: 'A', C: 'G', G: 'C' };

  const codonTable = {
    AUG: { aa: 'Met (Methionine)', prop: 'Start Codon • ไม่มีขั้ว' },
    UUU: { aa: 'Phe (Phenylalanine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    UUC: { aa: 'Phe (Phenylalanine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    UUA: { aa: 'Leu (Leucine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    UUG: { aa: 'Leu (Leucine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    UCU: { aa: 'Ser (Serine)', prop: 'มีขั้วไม่แตกตัว (Polar)' },
    UCC: { aa: 'Ser (Serine)', prop: 'มีขั้วไม่แตกตัว (Polar)' },
    UCA: { aa: 'Ser (Serine)', prop: 'มีขั้วไม่แตกตัว (Polar)' },
    UCG: { aa: 'Ser (Serine)', prop: 'มีขั้วไม่แตกตัว (Polar)' },
    UAU: { aa: 'Tyr (Tyrosine)', prop: 'มีขั้วไม่แตกตัว (Polar)' },
    UAC: { aa: 'Tyr (Tyrosine)', prop: 'มีขั้วไม่แตกตัว (Polar)' },
    UAA: { aa: 'STOP (Ochre)', prop: 'รหัสหยุดการสังเคราะห์โปรตีน' },
    UAG: { aa: 'STOP (Amber)', prop: 'รหัสหยุดการสังเคราะห์โปรตีน' },
    UGU: { aa: 'Cys (Cysteine)', prop: 'สร้างพันธะไดซัลไฟด์' },
    UGC: { aa: 'Cys (Cysteine)', prop: 'สร้างพันธะไดซัลไฟด์' },
    UGA: { aa: 'STOP (Opal)', prop: 'รหัสหยุดการสังเคราะห์โปรตีน' },
    UGG: { aa: 'Trp (Tryptophan)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    CUU: { aa: 'Leu (Leucine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    CUC: { aa: 'Leu (Leucine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    CUA: { aa: 'Leu (Leucine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    CUG: { aa: 'Leu (Leucine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    CCU: { aa: 'Pro (Proline)', prop: 'โครงสร้างวงแหวนหักมุม' },
    CCC: { aa: 'Pro (Proline)', prop: 'โครงสร้างวงแหวนหักมุม' },
    CCA: { aa: 'Pro (Proline)', prop: 'โครงสร้างวงแหวนหักมุม' },
    CCG: { aa: 'Pro (Proline)', prop: 'โครงสร้างวงแหวนหักมุม' },
    CAU: { aa: 'His (Histidine)', prop: 'ประจุบวก (Basic)' },
    CAC: { aa: 'His (Histidine)', prop: 'ประจุบวก (Basic)' },
    CAA: { aa: 'Gln (Glutamine)', prop: 'มีขั้วไม่แตกตัว (Polar)' },
    CAG: { aa: 'Gln (Glutamine)', prop: 'มีขั้วไม่แตกตัว (Polar)' },
    CGU: { aa: 'Arg (Arginine)', prop: 'ประจุบวก (Basic)' },
    CGC: { aa: 'Arg (Arginine)', prop: 'ประจุบวก (Basic)' },
    CGA: { aa: 'Arg (Arginine)', prop: 'ประจุบวก (Basic)' },
    CGG: { aa: 'Arg (Arginine)', prop: 'ประจุบวก (Basic)' },
    AUU: { aa: 'Ile (Isoleucine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    AUC: { aa: 'Ile (Isoleucine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    AUA: { aa: 'Ile (Isoleucine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    ACU: { aa: 'Thr (Threonine)', prop: 'มีขั้วไม่แตกตัว (Polar)' },
    ACC: { aa: 'Thr (Threonine)', prop: 'มีขั้วไม่แตกตัว (Polar)' },
    ACA: { aa: 'Thr (Threonine)', prop: 'มีขั้วไม่แตกตัว (Polar)' },
    ACG: { aa: 'Thr (Threonine)', prop: 'มีขั้วไม่แตกตัว (Polar)' },
    AAU: { aa: 'Asn (Asparagine)', prop: 'มีขั้วไม่แตกตัว (Polar)' },
    AAC: { aa: 'Asn (Asparagine)', prop: 'มีขั้วไม่แตกตัว (Polar)' },
    AAA: { aa: 'Lys (Lysine)', prop: 'ประจุบวก (Basic)' },
    AAG: { aa: 'Lys (Lysine)', prop: 'ประจุบวก (Basic)' },
    AGU: { aa: 'Ser (Serine)', prop: 'มีขั้วไม่แตกตัว (Polar)' },
    AGC: { aa: 'Ser (Serine)', prop: 'มีขั้วไม่แตกตัว (Polar)' },
    AGA: { aa: 'Arg (Arginine)', prop: 'ประจุบวก (Basic)' },
    AGG: { aa: 'Arg (Arginine)', prop: 'ประจุบวก (Basic)' },
    GUU: { aa: 'Val (Valine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    GUC: { aa: 'Val (Valine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    GUA: { aa: 'Val (Valine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    GUG: { aa: 'Val (Valine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    GCU: { aa: 'Ala (Alanine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    GCC: { aa: 'Ala (Alanine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    GCA: { aa: 'Ala (Alanine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    GCG: { aa: 'Ala (Alanine)', prop: 'ไม่มีขั้ว (Nonpolar)' },
    GAU: { aa: 'Asp (Aspartate)', prop: 'ประจุลบ (Acidic)' },
    GAC: { aa: 'Asp (Aspartate)', prop: 'ประจุลบ (Acidic)' },
    GAA: { aa: 'Glu (Glutamate)', prop: 'ประจุลบ (Acidic)' },
    GAG: { aa: 'Glu (Glutamate)', prop: 'ประจุลบ (Acidic)' },
    GGU: { aa: 'Gly (Glycine)', prop: 'กรดอะมิโนขนาดเล็กที่สุด' },
    GGC: { aa: 'Gly (Glycine)', prop: 'กรดอะมิโนขนาดเล็กที่สุด' },
    GGA: { aa: 'Gly (Glycine)', prop: 'กรดอะมิโนขนาดเล็กที่สุด' },
    GGG: { aa: 'Gly (Glycine)', prop: 'กรดอะมิโนขนาดเล็กที่สุด' }
  };

  function processDnaSequence() {
    const clean = dnaInput.value.toUpperCase().replace(/[^ATCG]/g, '');
    dnaInput.value = clean;

    const colsDiv = document.createElement('div');
    colsDiv.className = 'base-columns';

    let mrnaStr = '';
    let gcCount = 0;
    let totalHBonds = 0;

    for (let i = 0; i < clean.length; i++) {
      const bTemplate = clean[i];
      const bCoding = dnaCompMap[bTemplate];
      const bRna = rnaTransMap[bTemplate];
      mrnaStr += bRna;

      const isGC = (bTemplate === 'G' || bTemplate === 'C');
      if (isGC) gcCount++;
      totalHBonds += isGC ? 3 : 2;

      const col = document.createElement('div');
      col.className = 'base-col';
      col.innerHTML = `
        <span class="row-tag">DNA 3'</span>
        <span class="base-pill b-${bTemplate}">${bTemplate}</span>
        <span class="h-bond-tag">${isGC ? '≡ (3H)' : '= (2H)'}</span>
        <span class="base-pill b-${bCoding}">${bCoding}</span>
        <span class="row-tag">DNA 5'</span>
        <span style="font-size:0.65rem; color:var(--accent);">↓</span>
        <span class="base-pill b-${bRna}">${bRna}</span>
        <span class="row-tag">mRNA</span>
      `;
      colsDiv.appendChild(col);
    }

    const len = clean.length;
    const gcPct = len > 0 ? ((gcCount / len) * 100).toFixed(1) : '0.0';
    document.getElementById('dnaLengthStat').textContent = `ความยาว: ${len} bp`;
    document.getElementById('gcContentStat').textContent = `GC Content: ${gcPct}% (พันธะไฮโดรเจนรวม: ${totalHBonds} พันธะ)`;
    document.getElementById('stabilityStat').textContent = `เสถียรภาพสายคู่: ${gcPct >= 55 ? 'สูง (ทนความร้อนดี)' : (gcPct >= 40 ? 'ปานกลาง' : 'ต่ำ (แยกสายง่าย)')}`;

    strandVisualBox.innerHTML = '';
    strandVisualBox.appendChild(colsDiv);

    codonGrid.innerHTML = '';
    const triplets = mrnaStr.match(/.{1,3}/g) || [];
    codonCountBadge.textContent = `${triplets.length} Codons`;

    triplets.forEach((trip, idx) => {
      const info = trip.length === 3 ? (codonTable[trip] || { aa: 'Unknown', prop: '—' }) : { aa: 'ไม่ครบ 3 เบส', prop: 'Frameshift' };
      const isStop = info.aa.includes('STOP');
      const box = document.createElement('div');
      box.className = 'codon-box' + (isStop ? ' stop' : '');
      box.innerHTML = `
        <div style="font-size:0.65rem; color:var(--text-muted);">Codon #${idx + 1}</div>
        <div class="codon-triplet">${trip}</div>
        <div class="aa-name">${info.aa}</div>
        <div class="aa-prop">${info.prop}</div>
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
  // 4. VIEW 3: PUNNETT SQUARE (COMPLETE & INCOMPLETE)
  // ==========================================
  const inheritanceMode = document.getElementById('inheritanceMode');
  const p1Select = document.getElementById('p1Select');
  const p2Select = document.getElementById('p2Select');
  const punnettTable = document.getElementById('punnettTable');
  const genoRatioText = document.getElementById('genoRatioText');
  const phenoRatioText = document.getElementById('phenoRatioText');
  const probBars = document.getElementById('probBars');

  function formatGenotype(g1, g2) {
    return [g1, g2].sort().join('');
  }

  function getPhenotypeLabel(geno, mode) {
    if (mode === 'complete') {
      return geno.includes('A') ? 'ลักษณะเด่น (Dominant)' : 'ลักษณะด้อย (Recessive)';
    }
    if (geno === 'AA') return 'เด่นแท้ (เช่น ดอกสีแดง)';
    if (geno === 'Aa') return 'กึ่งกลาง (เช่น ดอกสีชมพู)';
    return 'ด้อยแท้ (เช่น ดอกสีขาว)';
  }

  function updatePunnett() {
    const mode = inheritanceMode.value;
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
        <td>${grid[0][0]}<span class="cell-sub">${getPhenotypeLabel(grid[0][0], mode)}</span></td>
        <td>${grid[0][1]}<span class="cell-sub">${getPhenotypeLabel(grid[0][1], mode)}</span></td>
      </tr>
      <tr>
        <th>${p2[1]}</th>
        <td>${grid[1][0]}<span class="cell-sub">${getPhenotypeLabel(grid[1][0], mode)}</span></td>
        <td>${grid[1][1]}<span class="cell-sub">${getPhenotypeLabel(grid[1][1], mode)}</span></td>
      </tr>
    `;

    const counts = { AA: 0, Aa: 0, aa: 0 };
    offspring.forEach(g => counts[g]++);

    const gParts = [];
    if (counts.AA) gParts.push(`${counts.AA} AA`);
    if (counts.Aa) gParts.push(`${counts.Aa} Aa`);
    if (counts.aa) gParts.push(`${counts.aa} aa`);
    genoRatioText.textContent = gParts.join(' : ');

    if (mode === 'complete') {
      const domPct = ((counts.AA + counts.Aa) / 4) * 100;
      const recPct = (counts.aa / 4) * 100;
      phenoRatioText.textContent = `ลักษณะเด่น ${domPct}% : ลักษณะด้อย ${recPct}%`;
      probBars.innerHTML = `
        <div class="prob-bar-row">
          <div style="display:flex; justify-content:space-between;"><span>ลักษณะเด่น (AA, Aa)</span><strong>${domPct}%</strong></div>
          <div class="bar-track"><div class="bar-fill" style="width:${domPct}%"></div></div>
        </div>
        <div class="prob-bar-row">
          <div style="display:flex; justify-content:space-between;"><span>ลักษณะด้อย (aa)</span><strong>${recPct}%</strong></div>
          <div class="bar-track"><div class="bar-fill" style="width:${recPct}%"></div></div>
        </div>
      `;
    } else {
      const aaDomPct = (counts.AA / 4) * 100;
      const hetPct = (counts.Aa / 4) * 100;
      const aaRecPct = (counts.aa / 4) * 100;
      phenoRatioText.textContent = `แดง ${aaDomPct}% : ชมพู ${hetPct}% : ขาว ${aaRecPct}%`;
      probBars.innerHTML = `
        <div class="prob-bar-row">
          <div style="display:flex; justify-content:space-between;"><span>AA (เด่นแท้ — สีแดง)</span><strong>${aaDomPct}%</strong></div>
          <div class="bar-track"><div class="bar-fill" style="width:${aaDomPct}%"></div></div>
        </div>
        <div class="prob-bar-row">
          <div style="display:flex; justify-content:space-between;"><span>Aa (พันธุ์ทาง — สีชมพู)</span><strong>${hetPct}%</strong></div>
          <div class="bar-track"><div class="bar-fill" style="width:${hetPct}%"></div></div>
        </div>
        <div class="prob-bar-row">
          <div style="display:flex; justify-content:space-between;"><span>aa (ด้อยแท้ — สีขาว)</span><strong>${aaRecPct}%</strong></div>
          <div class="bar-track"><div class="bar-fill" style="width:${aaRecPct}%"></div></div>
        </div>
      `;
    }
  }

  inheritanceMode.addEventListener('change', updatePunnett);
  p1Select.addEventListener('change', updatePunnett);
  p2Select.addEventListener('change', updatePunnett);
  updatePunnett();

  applyTheme(currentThemeIdx);
});
