// ===== State =====
let noCount = 0;
const yesBtn = document.getElementById('btnYes');
const noBtn = document.getElementById('btnNo');
const hint = document.getElementById('hint');
const questionSection = document.getElementById('questionSection');
const celebrationSection = document.getElementById('celebrationSection');

// ===== Yes Button Messages =====
const yesMessages = [
  "Yes! 💖",
  "YES! 💕",
  "YES!! 🥰",
  "YES!!! 😍",
  "YES!!!! 💗",
  "YESSS!!!!! 🌹",
  "YESSSS!!!!!! 💝",
  "YES PLEASE!!!!!!!! 💖✨"
];

// ===== Hint Messages =====
const hintMessages = [
  "",
  "Are you sure? 🥺",
  "Really?? Think again... 💭",
  "The yes button is looking pretty good right now 👀",
  "You can't escape love! 😘",
  "Nice try! 😏",
  "I won't give up! 💪💕",
  "Come on Ice! 🥺💕"
];

// ===== Create Floating Hearts =====
function createFloatingHearts() {
  const heartsBg = document.getElementById('heartsBg');
  const hearts = ['💕', '❤️', '💗', '💖', '💘', '💝', '🩷', '🌹', '✨'];
  
  for (let i = 0; i < 25; i++) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (16 + Math.random() * 24) + 'px';
    heart.style.animationDuration = (8 + Math.random() * 12) + 's';
    heart.style.animationDelay = (Math.random() * 10) + 's';
    heartsBg.appendChild(heart);
  }
}

// ===== Handle No Click =====
let isEscaping = false;

function handleNo() {
  noCount++;

  // Update hint text
  const hintIndex = Math.min(noCount, hintMessages.length - 1);
  hint.textContent = hintMessages[hintIndex];
  hint.style.opacity = '1';

  // Grow yes button for first 3 clicks
  if (noCount <= 3) {
    const scale = 1 + noCount * 0.35;
    yesBtn.style.transform = `scale(${scale})`;
    yesBtn.style.zIndex = '100';
    
    // Update yes button text
    const textIndex = Math.min(noCount, yesMessages.length - 1);
    yesBtn.textContent = yesMessages[textIndex];
    
    // Add grow animation
    yesBtn.classList.add('growing');
    setTimeout(() => {
      yesBtn.classList.remove('growing');
      yesBtn.style.transform = `scale(${scale})`;
    }, 500);

    // Shake the no button
    noBtn.classList.add('shake');
    setTimeout(() => noBtn.classList.remove('shake'), 500);
  }

  // After 3 clicks, make No button escape on mouseover
  if (noCount >= 3 && !isEscaping) {
    startEscaping();
  }
}

// ===== Start Escape Mode =====
function startEscaping() {
  isEscaping = true;
  
  // Move button out of the card to document.body so position:fixed works correctly
  // (the card has a transform which breaks fixed positioning for children)
  document.body.appendChild(noBtn);
  
  noBtn.classList.add('escaping');
  moveNoButton();

  // Move on mouseover/touch
  noBtn.addEventListener('mouseover', moveNoButton);
  noBtn.addEventListener('touchstart', moveNoButton, { passive: true });
}

// ===== Move No Button to Random Visible Position =====
function moveNoButton() {
  // Use clientWidth/clientHeight for accurate visible viewport (excludes scrollbars)
  const vw = document.documentElement.clientWidth;
  const vh = document.documentElement.clientHeight;
  const margin = 60;
  const btnWidth = noBtn.offsetWidth || noBtn.getBoundingClientRect().width || 100;
  const btnHeight = noBtn.offsetHeight || noBtn.getBoundingClientRect().height || 44;

  // Safe boundaries: button must fit entirely within [margin, viewport - margin - btnSize]
  const minX = margin;
  const minY = margin;
  const maxX = vw - btnWidth - margin;
  const maxY = vh - btnHeight - margin;

  // Generate random position within safe zone
  const safeMaxX = Math.max(minX, maxX);
  const safeMaxY = Math.max(minY, maxY);
  const randomX = minX + Math.random() * (safeMaxX - minX);
  const randomY = minY + Math.random() * (safeMaxY - minY);

  noBtn.style.left = Math.round(randomX) + 'px';
  noBtn.style.top = Math.round(randomY) + 'px';
}

// ===== Handle Yes Click =====
function handleYes() {
  // Hide question section
  questionSection.classList.add('hidden');
  
  // Remove escaped no button if it exists
  if (noBtn.classList.contains('escaping')) {
    noBtn.style.display = 'none';
  }

  // Show celebration
  celebrationSection.classList.remove('hidden');

  // Fire confetti! 🎉
  fireConfetti();
}

// ===== Confetti Celebration =====
function fireConfetti() {
  // Initial burst
  const duration = 4000;
  const end = Date.now() + duration;

  const colors = ['#ff6b8a', '#ff2d6a', '#e91e63', '#ffb6c1', '#ff69b4', '#ffd700'];

  // Side cannons
  (function frame() {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 70,
      origin: { x: 0, y: 0.6 },
      colors: colors,
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 70,
      origin: { x: 1, y: 0.6 },
      colors: colors,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();

  // Big center burst
  setTimeout(() => {
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: colors,
    });
  }, 300);

  // Heart-shaped confetti (using star shapes)
  setTimeout(() => {
    confetti({
      particleCount: 50,
      spread: 160,
      origin: { y: 0.5 },
      colors: ['#ff2d6a', '#ff69b4'],
      shapes: ['circle'],
      scalar: 1.5,
    });
  }, 800);

  // Extra bursts
  setTimeout(() => {
    confetti({
      particleCount: 80,
      spread: 120,
      origin: { y: 0.7 },
      colors: colors,
    });
  }, 1500);
}

// ===== Initialize =====
createFloatingHearts();
