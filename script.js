// ==========================================
// EDIT YOUR PERSONAL DETAILS HERE
// ==========================================
// Your relationship start date: April 20th, 2026
const RELATIONSHIP_START_DATE = new Date("2026-04-20T00:00:00"); 

const reasons = [
    "Your smile lights up my darkest days.",
    "The way you care for everyone around you.",
    "How beautiful you look when you first wake up.",
    "Your laugh is my favourite sound in the world.",
    "You make even the most boring days an adventure.",
    "The way you fit perfectly in my arms.",
    "Your kindness and your gentle heart.",
    "How you always believe in me.",
    "The way you look at me when you think I'm not watching.",
    "You are my best friend.",
    "Your cute little habits.",
    "The way you say my name.",
    "How safe I feel when I'm with you.",
    "Your endless support.",
    "The way you steal my hoodies.",
    "You make me want to be a better man.",
    "Your beautiful eyes.",
    "How you never give up on us.",
    "The way you hold my hand.",
    "Because you are Niru Manika, and you are perfect."
];

const loveMessages = [
    "You are my everything ❤️",
    "I love you to the moon and back 🌙",
    "My heart beats for you 💓",
    "Forever isn't long enough with you ♾️",
    "You are my dream come true ✨",
    "The best part of my day is you 🌸",
    "I fall for you more every day 🥰",
    "You are my favourite person 💜"
];

// ==========================================
// 1. INTRO & CONFETTI
// ==========================================
document.getElementById('open-btn').addEventListener('click', () => {
    document.getElementById('intro-screen').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('intro-screen').classList.add('hidden');
        document.getElementById('main-content').classList.remove('hidden');
        fireConfetti();
        startFloatingHearts();
    }, 800);
});

// ==========================================
// 2. MUSIC PLAYER
// ==========================================
const audio = document.getElementById('audio-player');
const playBtn = document.getElementById('play-btn');
const pauseBtn = document.getElementById('pause-btn');
const stopBtn = document.getElementById('stop-btn');
const visualizer = document.getElementById('visualizer');

playBtn.addEventListener('click', () => {
    audio.play();
    visualizer.classList.add('playing');
});
pauseBtn.addEventListener('click', () => {
    audio.pause();
    visualizer.classList.remove('playing');
});
stopBtn.addEventListener('click', () => {
    audio.pause();
    audio.currentTime = 0;
    visualizer.classList.remove('playing');
});

// ==========================================
// 3. GALLERY LIGHTBOX
// ==========================================
function openLightbox(src, caption) {
    document.getElementById('lightbox-img').src = src;
    document.getElementById('lightbox-caption').innerText = caption;
    document.getElementById('lightbox').classList.remove('hidden');
}
function closeLightbox() {
    document.getElementById('lightbox').classList.add('hidden');
}

// ==========================================
// 4. LOVE LETTER
// ==========================================
function openEnvelope() {
    document.getElementById('envelope').classList.toggle('open');
}

// ==========================================
// 5. SEND KISSES
// ==========================================
const kissEmojis = ['💋', '❤️', '💖', '💘', '😘', '💕', '🥰'];
document.getElementById('kiss-btn').addEventListener('click', (e) => {
    const rect = e.target.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;
    
    for(let i=0; i<50; i++) {
        setTimeout(() => createKiss(startX, startY), i * 20);
    }
    setTimeout(() => {
        alert("Unlimited kisses for my favourite girl! 💋💖");
    }, 1500);
});

function createKiss(x, y) {
    const el = document.createElement('div');
    el.classList.add('kiss-particle');
    el.innerText = kissEmojis[Math.floor(Math.random() * kissEmojis.length)];
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    
    const tx = (Math.random() - 0.5) * window.innerWidth;
    const ty = (Math.random() - 0.5) * window.innerHeight;
    const tr = (Math.random() - 0.5) * 360;
    
    el.style.setProperty('--tx', tx + 'px');
    el.style.setProperty('--ty', ty + 'px');
    el.style.setProperty('--tr', tr + 'deg');
    
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2000);
}

// ==========================================
// 6. MAKE A WISH (CAKE)
// ==========================================
function blowCandle(candle) {
    candle.classList.add('blown');
    checkCandles();
}
function checkCandles() {
    const blown = document.querySelectorAll('.candle.blown').length;
    if(blown === 3) {
        document.getElementById('wish-message').classList.remove('hidden');
        fireConfetti();
    }
}

// ==========================================
// 7. RELATIONSHIP TIMER (UPDATED FOR APRIL 20, 2026)
// ==========================================
function updateTimer() {
    const now = new Date();
    const diff = now - RELATIONSHIP_START_DATE;
    
    // If the date is in the future, show how much time is left
    if (diff < 0) {
        const timeUntil = Math.abs(diff);
        document.getElementById('days').innerText = Math.floor(timeUntil / (1000 * 60 * 60 * 24));
        document.getElementById('hours').innerText = Math.floor((timeUntil / (1000 * 60 * 60)) % 24);
        document.getElementById('minutes').innerText = Math.floor((timeUntil / 1000 / 60) % 60);
        document.getElementById('seconds').innerText = Math.floor((timeUntil / 1000) % 60);
    } else {
        // Once the date arrives, it counts up normally
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        
        document.getElementById('days').innerText = days;
        document.getElementById('hours').innerText = hours;
        document.getElementById('minutes').innerText = minutes;
        document.getElementById('seconds').innerText = seconds;
    }
}
setInterval(updateTimer, 1000);
updateTimer();

// ==========================================
// 8. SCRATCH CARD
// ==========================================
const canvas = document.querySelector('.scratch-canvas');
const ctx = canvas.getContext('2d');
ctx.fillStyle = '#c869f5';
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.fillStyle = '#fff';
ctx.font = '20px Poppins';
ctx.fillText('Scratch Me', 90, 80);

let isDrawing = false;
canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', endDrawing);
canvas.addEventListener('touchstart', startDrawing);
canvas.addEventListener('touchmove', draw);
canvas.addEventListener('touchend', endDrawing);

function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
}

function startDrawing(e) { isDrawing = true; draw(e); }
function endDrawing() { isDrawing = false; }
function draw(e) {
    if (!isDrawing) return;
    e.preventDefault();
    const pos = getPos(e);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 20, 0, Math.PI * 2);
    ctx.fill();
}

// ==========================================
// 9. OPEN WHEN LETTERS
// ==========================================
function openWhen(el, message) {
    if(el.classList.contains('opened')) return;
    el.classList.add('opened');
    el.innerText = message;
}

// ==========================================
// 10. INFINITE LOVE
// ==========================================
document.getElementById('love-btn').addEventListener('click', () => {
    const msg = loveMessages[Math.floor(Math.random() * loveMessages.length)];
    document.getElementById('love-message').innerText = msg;
    
    // Create floating heart
    const heart = document.createElement('div');
    heart.innerText = '❤️';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.top = window.innerHeight + 'px';
    heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
    heart.style.pointerEvents = 'none';
    heart.style.transition = 'transform 2s ease-out, opacity 2s';
    heart.style.zIndex = '999';
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.style.transform = `translateY(-${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`;
        heart.style.opacity = '0';
    }, 10);
    setTimeout(() => heart.remove(), 2100);
});

// ==========================================
// BACKGROUND EFFECTS
// ==========================================
function startFloatingHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart-bg');
        heart.innerText = ['❤️', '💖', '💜', '✨'][Math.floor(Math.random() * 4)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 7000);
    }, 800);
}

// ==========================================
// CONFETTI & FIREWORKS
// ==========================================
const confettiCanvas = document.getElementById('confetti-canvas');
const cCtx = confettiCanvas.getContext('2d');
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;
let particles = [];

function fireConfetti() {
    for (let i = 0; i < 100; i++) {
        particles.push({
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
            vx: (Math.random() - 0.5) * 15,
            vy: (Math.random() - 0.5) * 15,
            size: Math.random() * 8 + 4,
            color: ['#ff5e9c', '#c869f5', '#e0bfb8', '#fff'][Math.floor(Math.random() * 4)],
            life: 1
        });
    }
}

function triggerFireworks() {
    for (let i = 0; i < 200; i++) {
        particles.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * (window.innerHeight / 2),
            vx: (Math.random() - 0.5) * 10,
            vy: (Math.random() - 0.5) * 10,
            size: Math.random() * 6 + 2,
            color: ['#ff5e9c', '#c869f5', '#e0bfb8', '#fff', '#ffcc00'][Math.floor(Math.random() * 5)],
            life: 1
        });
    }
}

function animateConfetti() {
    requestAnimationFrame(animateConfetti);
    cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    
    particles.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.1; // gravity
        p.life -= 0.01;
        p.vx *= 0.98;
        
        if (p.life > 0) {
            cCtx.globalAlpha = p.life;
            cCtx.fillStyle = p.color;
            cCtx.beginPath();
            cCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            cCtx.fill();
        } else {
            particles.splice(index, 1);
        }
    });
}
animateConfetti();

// Resize canvas on rotation
window.addEventListener('resize', () => {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
});