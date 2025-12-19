// ================= AI CHAT =================
function askAI() {
  const input = document.getElementById('userInput');
  const chatBox = document.getElementById('chatBox');
  const question = input.value.trim().toLowerCase();

  if (!question) return;

  chatBox.innerHTML += `<p><strong>You:</strong> ${input.value}</p>`;

  let reply = "Please contact the school office for more details.";

  if (question.includes('admission')) {
    reply = "Admissions are open from March to June. Visit the Admissions page for details.";
  } else if (question.includes('fees')) {
    reply = "Fee details are available at the school office or parent portal.";
  } else if (question.includes('contact')) {
    reply = "You can contact us at Irisenglishrapti@gamil.com or call the school office.";
  } else if (question.includes('timing')) {
    reply = "School timings are from 10:00 AM to 4:00 PM.";
  }

  setTimeout(() => {
    chatBox.innerHTML += `<p><strong>AI:</strong> ${reply}</p>`;
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 500);

  input.value = '';
}

window.onload = () => {
  const chatBox = document.getElementById('chatBox');
  chatBox.innerHTML += "<p><strong>AI:</strong> Hello 👋 I’m the School Assistant. Ask me about admissions, fees, or timings.</p>";
};

// ================= COUNTERS =================
const counters = document.querySelectorAll('.counter h2');

counters.forEach(counter => {
  const update = () => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const inc = target / 120; // faster

    if (count < target) {
      counter.innerText = Math.ceil(count + inc);
      setTimeout(update, 15);
    } else {
      counter.innerText = target;
    }
  };
  update();
});

// ================= MENU =================
function toggleMenu() {
  document.querySelector('.nav').classList.toggle('active');
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  const nav = document.querySelector('.nav');
  const menuBtn = document.querySelector('.menu-btn');

  if (!nav.contains(e.target) && !menuBtn.contains(e.target)) {
    nav.classList.remove('active');
  }
});

document.addEventListener('click', (e) => {
  const particleCount = 8;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('span');
    particle.className = 'particle';

    const angle = (Math.PI * 2 / particleCount) * i;
    const distance = 40 + Math.random() * 20;

    particle.style.left = e.pageX + 'px';
    particle.style.top = e.pageY + 'px';
    particle.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
    particle.style.setProperty('--y', `${Math.sin(angle) * distance}px`);

    document.body.appendChild(particle);

    particle.addEventListener('animationend', () => particle.remove());
  }
});
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});
document.addEventListener('click', (e) => {
  // Ripple
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.left = `${e.pageX - 10}px`;
  ripple.style.top = `${e.pageY - 10}px`;
  document.body.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());

  // Particle burst
  const particleCount = 8;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('span');
    particle.className = 'particle';
    const angle = (Math.PI * 2 / particleCount) * i;
    const distance = 30 + Math.random() * 20;
    particle.style.left = `${e.pageX}px`;
    particle.style.top = `${e.pageY}px`;
    particle.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
    particle.style.setProperty('--y', `${Math.sin(angle) * distance}px`);
    document.body.appendChild(particle);
    particle.addEventListener('animationend', () => particle.remove());
  }
});

function aiSparkAnimation(clickSpeed) {
  const chatBox = document.getElementById('chatBox');
  const sparks = clickSpeed < 200 ? 15 : clickSpeed < 400 ? 10 : 5;

  for (let i = 0; i < sparks; i++) {
    const spark = document.createElement('span');
    spark.className = 'particle';
    const rect = chatBox.getBoundingClientRect();
    const angle = (Math.PI * 2 / sparks) * i;
    const distance = 20 + Math.random() * 15;
    spark.style.left = `${rect.right}px`;
    spark.style.top = `${rect.top + 20}px`;
    spark.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
    spark.style.setProperty('--y', `${Math.sin(angle) * distance}px`);
    document.body.appendChild(spark);
    spark.addEventListener('animationend', () => spark.remove());
  }

  const audio = new Audio('spark.mp3');
  audio.volume = 0.15;
  audio.play();
}
  
// Call this after AI reply
setTimeout(() => {
  chatBox.innerHTML += `<p><strong>AI:</strong> ${reply}</p>`;
  aiSparkAnimation();
  chatBox.scrollTop = chatBox.scrollHeight;
}, 500);

document.addEventListener('click', (e) => {
  // Play click sound
  const audio = new Audio('click.mp3');
  audio.volume = 0.2; // subtle
  audio.play();

  // Ripple
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.left = `${e.pageX - 10}px`;
  ripple.style.top = `${e.pageY - 10}px`;
  document.body.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());

  // Particle burst
  const particleCount = 8;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('span');
    particle.className = 'particle';
    const angle = (Math.PI * 2 / particleCount) * i;
    const distance = 30 + Math.random() * 20;
    particle.style.left = `${e.pageX}px`;
    particle.style.top = `${e.pageY}px`;
    particle.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
    particle.style.setProperty('--y', `${Math.sin(angle) * distance}px`);
    document.body.appendChild(particle);
    particle.addEventListener('animationend', () => particle.remove());
  }
});
setTimeout(() => {
  chatBox.innerHTML += `<p><strong>AI:</strong> ${reply}</p>`;
  aiSparkAnimation();
  chatBox.scrollTop = chatBox.scrollHeight;
}, 500);

let lastClick = 0;

document.addEventListener('click', (e) => {
  const now = Date.now();
  const diff = now - lastClick; // ms since last click
  lastClick = now;

  // Determine particle count based on speed
  let particleCount = 8;
  if (diff < 200) particleCount = 15;  // fast clicks = more particles
  else if (diff < 400) particleCount = 10;

  createClickEffect(e.pageX, e.pageY, particleCount);
});

function createClickEffect(x, y, particleCount) {
  // Ripple
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.left = `${x - 10}px`;
  ripple.style.top = `${y - 10}px`;
  document.body.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());

  // Particles
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('span');
    particle.className = 'particle';
    const angle = (Math.PI * 2 / particleCount) * i;
    const distance = 30 + Math.random() * 20;
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
    particle.style.setProperty('--y', `${Math.sin(angle) * distance}px`);
    document.body.appendChild(particle);
    particle.addEventListener('animationend', () => particle.remove());
  }

  // Optional: subtle click sound
  const audio = new Audio('click.mp3');
  audio.volume = 0.2;
  audio.play();
}

function aiSparkAnimation(clickSpeed) {
  const chatBox = document.getElementById('chatBox');
  const sparks = clickSpeed < 200 ? 10 : clickSpeed < 400 ? 6 : 3;

  for (let i = 0; i < sparks; i++) {
    const spark = document.createElement('span');
    spark.className = 'particle';
    const rect = chatBox.getBoundingClientRect();
    const angle = (Math.PI * 2 / sparks) * i;
    const distance = 20 + Math.random() * 10;
    spark.style.left = `${rect.right}px`;
    spark.style.top = `${rect.top + 20}px`;
    spark.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
    spark.style.setProperty('--y', `${Math.sin(angle) * distance}px`);
    document.body.appendChild(spark);
    spark.addEventListener('animationend', () => spark.remove());
  }

  const audio = new Audio('spark.mp3');
  audio.volume = 0.15;
  audio.play();
}

const trailElements = [];
for (let i = 0; i < 8; i++) {
  const dot = document.createElement('div');
  dot.className = 'cursor-trail';
  document.body.appendChild(dot);
  trailElements.push(dot);
}

let mouseX = 0, mouseY = 0;
document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

let positions = Array(trailElements.length).fill({x: 0, y:0});
function animateTrail() {
  let x = mouseX, y = mouseY;
  trailElements.forEach((el, index) => {
    const pos = positions[index];
    pos.x += (x - pos.x) * 0.3;
    pos.y += (y - pos.y) * 0.3;
    el.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
    x = pos.x;
    y = pos.y;
  });
  requestAnimationFrame(animateTrail);
}
animateTrail();


if (Date.now() - lastClick < 200) { // fast click
  const wave = document.createElement('div');
  wave.className = 'wave';
  document.body.appendChild(wave);
  wave.addEventListener('animationend', () => wave.remove());
}
