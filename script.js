/* =========================================
   Valentine Page — Main Interactive Script
   ========================================= */

// ── Floating Hearts Background ──
const canvas = document.getElementById('hearts-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Heart {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 20;
        this.size = Math.random() * 14 + 6;
        this.speedY = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.opacity = Math.random() * 0.4 + 0.1;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.03;
        this.color = [
            '#ff4081', '#ff80ab', '#f48fb1',
            '#ff6090', '#e91e63', '#ff1744',
            '#f50057', '#c51162', '#ff5252'
        ][Math.floor(Math.random() * 9)];
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        const s = this.size;
        ctx.moveTo(0, s * 0.3);
        ctx.bezierCurveTo(-s * 0.5, -s * 0.3, -s, s * 0.1, 0, s);
        ctx.bezierCurveTo(s, s * 0.1, s * 0.5, -s * 0.3, 0, s * 0.3);
        ctx.fill();
        ctx.restore();
    }

    update() {
        this.y -= this.speedY;
        this.x += this.speedX + Math.sin(this.y / 80) * 0.3;
        this.rotation += this.rotationSpeed;
        if (this.y < -30) this.reset();
    }
}

const hearts = Array.from({ length: 35 }, () => new Heart());

function animateHearts() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach(h => { h.update(); h.draw(); });
    requestAnimationFrame(animateHearts);
}
animateHearts();


// ── Button Logic ──
const btnNo = document.getElementById('btn-no');
const btnYes = document.getElementById('btn-yes');
const subtitle = document.getElementById('subtitle');

let noClickCount = 0;
let yesScale = 1;
let noScale = 1;
let isRunaway = false;

const subtitleMessages = [
    "Really? Are you sure? 🤔",
    "Think again, Guluuuu... 🥺",
    "My heart is breaking... 💔😢",
    "Okay the button is running away now!! 😤",
    "You can't escape love! 💕🏃‍♀️",
    "Just click YES already! 😩💗",
    "The YES button is calling youuu 💖✨",
    "Resistance is futile 😏💘",
];

btnNo.addEventListener('click', handleNo);
btnNo.addEventListener('touchstart', function (e) {
    e.preventDefault();
    handleNo();
}, { passive: false });

function handleNo() {
    noClickCount++;

    // Update subtitle message
    const msgIndex = Math.min(noClickCount - 1, subtitleMessages.length - 1);
    subtitle.textContent = subtitleMessages[msgIndex];
    subtitle.style.color = 'rgba(255, 150, 180, 0.8)';

    // YES button grows
    yesScale += 0.15;
    btnYes.style.transform = `scale(${yesScale})`;
    btnYes.style.zIndex = '100';

    if (noClickCount <= 4) {
        // Phase 1: NO button shrinks
        noScale *= 0.7;
        btnNo.style.transform = `scale(${noScale})`;
        btnNo.style.fontSize = `${Math.max(0.5, 1.1 - noClickCount * 0.15)}rem`;
        btnNo.style.padding = `${Math.max(4, 14 - noClickCount * 2.5)}px ${Math.max(10, 40 - noClickCount * 7)}px`;
    } else {
        // Phase 2: NO button runs away
        if (!isRunaway) {
            isRunaway = true;
            btnNo.classList.add('runaway');

            // Position it at its current location first
            const rect = btnNo.getBoundingClientRect();
            btnNo.style.left = rect.left + 'px';
            btnNo.style.top = rect.top + 'px';
            btnNo.style.transform = `scale(${noScale})`;
        }
        moveNoButton();
    }
}

function moveNoButton() {
    const maxX = window.innerWidth - btnNo.offsetWidth - 20;
    const maxY = window.innerHeight - btnNo.offsetHeight - 20;
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;
    btnNo.style.left = newX + 'px';
    btnNo.style.top = newY + 'px';
}

// Make NO button dodge cursor on hover (after runaway mode)
document.addEventListener('mousemove', function (e) {
    if (!isRunaway) return;

    const rect = btnNo.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;
    const dist = Math.hypot(e.clientX - btnCenterX, e.clientY - btnCenterY);

    if (dist < 120) {
        moveNoButton();
    }
});

// Touch dodge for mobile
document.addEventListener('touchmove', function (e) {
    if (!isRunaway) return;
    const touch = e.touches[0];
    const rect = btnNo.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;
    const dist = Math.hypot(touch.clientX - btnCenterX, touch.clientY - btnCenterY);

    if (dist < 100) {
        moveNoButton();
    }
}, { passive: true });


// ── YES Handler ──
function handleYes() {
    // Little celebration before redirect
    document.body.style.transition = 'all 0.5s ease';
    document.body.style.background = 'radial-gradient(circle, #ff4081, #2d0a1e)';

    btnYes.textContent = '💖 YESSSS! 💖';
    btnYes.style.transform = `scale(${yesScale * 1.3})`;
    btnYes.style.boxShadow = '0 0 60px rgba(0, 200, 83, 0.6), 0 0 120px rgba(0, 200, 83, 0.3)';

    subtitle.textContent = 'I knew it! 🥹💖';
    subtitle.style.fontSize = '1.2rem';
    subtitle.style.color = '#ff80ab';

    // Hide NO button
    if (btnNo) btnNo.style.display = 'none';

    // Redirect after a beat
    setTimeout(() => {
        window.location.href = 'yes.html';
    }, 1200);
}
