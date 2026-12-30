// ====================================
//  اسکریپت کارت تولد خاله منیره (نسخه نهایی)
// ====================================

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const dataCells = [
  { ref: 'A1',  value: 'نام' },
  { ref: 'B1',  value: 'منیره' },
  { ref: 'A2',  value: 'شغل' },
  { ref: 'B2',  value: 'حسابدار' },
  { ref: 'A3',  value: 'سن' },
  { ref: 'B3',  value: '۲۹ سال' },
  { ref: 'A4',  value: 'مهارت ۱' },
  { ref: 'B4',  value: 'آدم قوی' },
  { ref: 'A5',  value: 'مهارت ۲' },
  { ref: 'B5',  value: 'مهربون' },
  { ref: 'A6',  value: 'مهارت ۳' },
  { ref: 'B6',  value: 'دست و دل باز' },
  { ref: 'A7',  value: 'مهارت ۴' },
  { ref: 'B7',  value: 'آشپز ماهر' },
  { ref: 'A8',  value: 'مهارت ۵' },
  { ref: 'B8',  value: 'بلند کردن وسایل از مامانم' },
  { ref: 'A9',  value: 'خاطره ۱' },
  { ref: 'B9',  value: 'شب نون باگت فرانسوی متری' },
  { ref: 'A10', value: 'خاطره ۲' },
  { ref: 'B10', value: 'شب ایستگاه اول توچال' },
  { ref: 'A11', value: 'نتیجه' },
  { ref: 'B11', value: '#VALUE!', isError: true },
  { ref: 'A12', value: 'بازبینی' },
  { ref: 'B12', value: 'Auditing...' },
  { ref: 'A13', value: 'خروجی' },
  { ref: 'B13', value: 'یکی از مهربان‌ترین آدم‌های دنیا' },
];

const NUM_ROWS = 15;
const NUM_COLS = 5;

let audioUnlocked = false;
let confettiStarted = false;

// ---- باز کردن قفل صدا با اولین کلیک ----
function unlockAudio() {
  if (audioUnlocked) return;
  const music = document.getElementById('bg-music');
  if (!music) return;

  audioUnlocked = true;
  music.volume = 0.5;
  music.play().then(() => {
    music.pause();
    music.currentTime = 0;
  }).catch(() => {});
}

// ---- ساخت جدول خالی ----
function buildGrid() {
  const sheetBody = document.getElementById('sheet-body');
  if (!sheetBody) return;
  sheetBody.innerHTML = '';

  for (let r = 0; r < NUM_ROWS; r++) {
    const tr = document.createElement('tr');

    const numTd = document.createElement('td');
    numTd.className = 'row-num';
    numTd.textContent = r + 1;
    tr.appendChild(numTd);

    for (let c = 0; c < NUM_COLS; c++) {
      const td = document.createElement('td');
      td.id = `cell-${String.fromCharCode(65 + c)}${r + 1}`;
      tr.appendChild(td);
    }
    sheetBody.appendChild(tr);
  }
}

// ---- تنظیم عرض ستون‌ها ----
let columnWidthsApplied = false;
function applyColumnWidths() {
  if (columnWidthsApplied) return;
  columnWidthsApplied = true;
  const style = document.createElement('style');
  style.textContent = `
    .sheet thead th:nth-child(2) { width: 130px; }
    .sheet thead th:nth-child(3) { width: 400px; }
    .sheet thead th:nth-child(4) { width: 50px; }
    .sheet thead th:nth-child(5) { width: 50px; }
    .sheet thead th:nth-child(6) { width: 50px; }
  `;
  document.head.appendChild(style);
}

// ---- پر کردن یک سلول ----
function fillCell(ref, value, isError = false) {
  return new Promise(resolve => {
    const cell = document.getElementById(`cell-${ref}`);
    if (!cell) { resolve(); return; }

    document.querySelectorAll('.cell-active').forEach(c => c.classList.remove('cell-active'));
    cell.classList.add('cell-active');

    document.getElementById('cell-ref').textContent = ref;
    document.getElementById('formula-input').textContent = value;

    const isLabel = ref.startsWith('A');

    if (isLabel) {
      cell.textContent = value;
      cell.classList.add('cell-highlight');
      setTimeout(resolve, 60);
    } else {
      let i = 0;
      cell.textContent = '';
      const typing = setInterval(() => {
        cell.textContent = value.slice(0, i + 1);
        i++;
        if (i >= value.length) {
          clearInterval(typing);
          if (isError) cell.classList.add('cell-error');
          else cell.classList.add('cell-highlight');
          setTimeout(resolve, 100);
        }
      }, 25);
    }
  });
}

// ---- اجرای سکانس اکسل ----
async function runSequence() {
  buildGrid();
  applyColumnWidths();

  const statusText = document.getElementById('status-text');

  statusText.textContent = 'در حال بارگذاری...';
  await sleep(500);

  for (const item of dataCells) {
    statusText.textContent = `در حال نوشتن ${item.ref}...`;
    await fillCell(item.ref, item.value, item.isError);
  }

  statusText.textContent = '⚠️ خطا در محاسبه!';
  await sleep(1200);

  statusText.textContent = '🔍 در حال بازبینی...';
  document.getElementById('formula-input').textContent = '=AUDIT(منیره)';
  await sleep(1500);

  await transitionToCelebration();
}

// ---- انتقال به نمای جشن + پخش هم‌زمان موزیک ----
async function transitionToCelebration() {
  document.getElementById('excel-view').classList.remove('active');
  document.getElementById('celebration-view').classList.add('active');

  const message = `
    خاله منیره عزیز،<br><br>
    تولدت مبارک! 🎂<br><br>
    امیدوارم سال جدید زندگیت پر از شادی، سلامتی و لحظه‌های قشنگ باشه.<br><br>
    ممنونم که همیشه مثل یه خواهر کنارم بودی و هوامو داشتی. ❤️
  `;
  document.getElementById('birthday-message').innerHTML = message;

  const photoFrame = document.getElementById('photo-frame');
  const img = new Image();
  img.onload = () => {
    photoFrame.innerHTML = '';
    photoFrame.appendChild(img);
    photoFrame.classList.add('has-photo');
  };
  img.src = 'assets/photo.jpg';

  if (!confettiStarted) {
    startConfetti();
    confettiStarted = true;
  }

  // پخش خودکار آهنگ دقیقاً هم‌زمان با پیام تولد
  const music = document.getElementById('bg-music');
  if (music) {
    music.pause();
    music.currentTime = 0;
    music.volume = 0.5;
    music.play().catch(() => {});
  }
}

// ---- کانفتی ----
function startConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#45b7d1', '#f7b731', '#ff85a1'];
  const pieces = [];

  for (let i = 0; i < 150; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: 8 + Math.random() * 6,
      h: 10 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      vy: 2 + Math.random() * 3,
      vx: -1 + Math.random() * 2,
      rot: Math.random() * Math.PI,
      vrot: -0.1 + Math.random() * 0.2,
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach(p => {
      p.y += p.vy;
      p.x += p.vx;
      p.rot += p.vrot;

      if (p.y > canvas.height) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }

      ctx.save();
      ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    requestAnimationFrame(animate);
  }
  animate();

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// ---- دکمه‌ی «دوباره ببین» ----
document.getElementById('replay-btn').addEventListener('click', () => {
  unlockAudio();
  document.getElementById('celebration-view').classList.remove('active');
  document.getElementById('excel-view').classList.add('active');

  document.getElementById('cell-ref').textContent = 'A1';
  document.getElementById('formula-input').textContent = '=TODAY()';

  const music = document.getElementById('bg-music');
  if (music) {
    music.pause();
    music.currentTime = 0;
  }

  runSequence();
});

// ---- صفحه‌ی اول (کلیک برای باز کردن فایل اکسل) ----
function createIntroScreen(onStart) {
  const overlay = document.createElement('div');
  overlay.id = 'intro-overlay';
  overlay.style.cssText = `
    position: fixed; inset: 0; z-index: 9999;
    background: #217346;
    display: flex; align-items: center; justify-content: center;
    font-family: Tahoma, sans-serif; direction: rtl;
  `;

  overlay.innerHTML = `
    <div style="
      background: #fff; padding: 30px 40px; border-radius: 12px;
      text-align: center; box-shadow: 0 10px 30px rgba(0,0,0,0.35);
      cursor: pointer; transition: transform 0.2s;
    " id="intro-card">
      <div style="font-size: 54px; margin-bottom: 10px;">📊</div>
      <div style="font-size: 18px; font-weight: bold; color: #1a5c3a; margin-bottom: 8px;">
        فایل اکسل محرمانه
      </div>
      <div style="font-size: 14px; color: #555; margin-bottom: 18px;">
        گزارش_تولد_منیره.xlsx
      </div>
      <div style="
        background: #217346; color: #fff; padding: 10px 22px;
        border-radius: 24px; font-size: 15px; font-weight: bold;
        display: inline-block;
      ">
        👆 برای باز کردن کلیک کنید
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const card = overlay.querySelector('#intro-card');
  card.addEventListener('mouseenter', () => { card.style.transform = 'scale(1.04)'; });
  card.addEventListener('mouseleave', () => { card.style.transform = 'scale(1)'; });

  overlay.addEventListener('click', () => {
    unlockAudio();
    overlay.remove();
    onStart();
  });
}

// ---- شروع با بارگذاری صفحه ----
window.addEventListener('load', () => {
  document.getElementById('celebration-view').classList.remove('active');
  document.getElementById('excel-view').classList.remove('active');

  createIntroScreen(() => {
    document.getElementById('excel-view').classList.add('active');
    runSequence();
  });
});