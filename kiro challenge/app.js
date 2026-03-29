// ===== SCREEN NAVIGATION =====
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) { target.classList.add('active'); target.scrollTop = 0; }
}

// ===== CLOCK =====
function updateClock() {
  const now = new Date();
  const h = now.getHours().toString().padStart(2, '0');
  const m = now.getMinutes().toString().padStart(2, '0');
  const el = document.getElementById('clock');
  if (el) el.textContent = `${h}:${m}`;
}
setInterval(updateClock, 1000);
updateClock();

// ===== SPLASH → HOME =====
window.addEventListener('load', () => {
  setTimeout(() => {
    showScreen('home');
  }, 2800);
});

// ===== SOS LOGIC =====
let sosTimer = null;
let sosCountdownInterval = null;

const sosBtn = document.getElementById('sosBtn');
if (sosBtn) {
  sosBtn.addEventListener('mousedown', startSOSHold);
  sosBtn.addEventListener('touchstart', startSOSHold, { passive: true });
  sosBtn.addEventListener('mouseup', cancelSOSHold);
  sosBtn.addEventListener('touchend', cancelSOSHold);
}

function startSOSHold() {
  sosBtn.style.transform = 'scale(0.95)';
  sosTimer = setTimeout(() => { triggerSOS(); }, 2000);
}

function cancelSOSHold() {
  sosBtn.style.transform = '';
  if (sosTimer) { clearTimeout(sosTimer); sosTimer = null; }
}

function triggerSOS() {
  showScreen('sos-active');
  runSOSSequence();
}

function runSOSSequence() {
  let count = 3;
  const countEl = document.getElementById('sosCountdown');
  const steps = ['step1', 'step2', 'step3', 'step4'];
  const stepTexts = [
    '✅ Location captured',
    '📡 Sending SMS alerts...',
    '🚨 Notifying Police',
    '📞 Calling emergency contact'
  ];

  // Reset steps
  steps.forEach((id, i) => {
    const el = document.getElementById(id);
    if (el) { el.className = 'alert-step'; el.textContent = stepTexts[i]; }
  });

  // Countdown
  sosCountdownInterval = setInterval(() => {
    count--;
    if (countEl) countEl.textContent = count;
    if (count <= 0) { clearInterval(sosCountdownInterval); if (countEl) countEl.textContent = '!'; }
  }, 1000);

  // Animate steps
  setTimeout(() => activateStep('step1', 'done'), 500);
  setTimeout(() => activateStep('step2', 'sending'), 1200);
  setTimeout(() => activateStep('step2', 'done'), 2500);
  setTimeout(() => activateStep('step3', 'sending'), 2800);
  setTimeout(() => activateStep('step3', 'done'), 4000);
  setTimeout(() => activateStep('step4', 'sending'), 4200);
  setTimeout(() => activateStep('step4', 'done'), 5500);
}

function activateStep(id, cls) {
  const el = document.getElementById(id);
  if (!el) return;
  el.className = 'alert-step ' + cls;
  if (cls === 'done') {
    const texts = {
      step1: '✅ Location captured',
      step2: '✅ SMS alerts sent',
      step3: '✅ Police notified',
      step4: '✅ Emergency contact called'
    };
    el.textContent = texts[id] || el.textContent;
  }
}

function cancelSOS() {
  clearInterval(sosCountdownInterval);
  showScreen('home');
  showToast('SOS Cancelled');
}

// ===== FAKE CALL =====
function triggerFakeCall() {
  showScreen('fakecall');
}

function acceptFakeCall() {
  showToast('Call connected – stay safe!');
  setTimeout(() => showScreen('home'), 2000);
}

// ===== SHARE LOCATION =====
function shareLocation() {
  showToast('📍 Live location shared with contacts!');
}

// ===== CALL PLACE =====
function callPlace(name) {
  showToast(`📞 Calling ${name}...`);
}

// ===== SEND SMS =====
function sendSMS(name) {
  showToast(`💬 Alert SMS sent to ${name}`);
}

// ===== NEARBY FILTER =====
function filterNearby(type, btn) {
  document.querySelectorAll('.ntab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.nearby-card').forEach(card => {
    card.style.display = (type === 'all' || card.dataset.type === type) ? 'flex' : 'none';
  });
}

// ===== OFFLINE TOGGLE =====
function toggleOffline() {
  const t = document.getElementById('offlineToggle');
  if (t) {
    t.classList.toggle('on');
    showToast(t.classList.contains('on') ? '📵 Offline SMS enabled' : '📵 Offline SMS disabled');
  }
}

// ===== TOGGLE CLICK =====
document.querySelectorAll('.toggle').forEach(t => {
  t.addEventListener('click', function () {
    this.classList.toggle('on');
  });
});

// ===== TOAST =====
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== VOICE SIMULATION =====
// Simulates AI voice detection triggering an alert
setTimeout(() => {
  if (document.getElementById('home')?.classList.contains('active')) {
    showToast('🎙️ Voice command "Help" detected!');
  }
}, 8000);

// ===== AI DANGER SIMULATION =====
// Simulates AI detecting unusual activity after 15s
setTimeout(() => {
  const safetyCard = document.getElementById('safetyCard');
  const safetyStatus = document.getElementById('safetyStatus');
  if (safetyCard && safetyStatus) {
    safetyCard.className = 'safety-card danger';
    safetyStatus.textContent = '⚠️ Unusual Activity Detected';
    showToast('🤖 AI Alert: Unusual sound detected!');
    setTimeout(() => {
      safetyCard.className = 'safety-card safe';
      safetyStatus.textContent = 'You are Safe';
    }, 5000);
  }
}, 15000);
