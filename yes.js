/* =========================================
   YES Page — Celebration Script
   ========================================= */

// ── Emoji Burst — Floating emojis rising from bottom ──
const emojiBurst = document.getElementById('emoji-burst');
const loveEmojis = [
    '💖', '💗', '💓', '💕', '💞', '💘', '❤️', '🧡', '💛', '💚',
    '💙', '💜', '🤎', '🖤', '🤍', '❤️‍🔥', '💝',
    '🌹', '🌷', '🌸', '💐', '🌺', '🌻', '🌼', '💮', '🏵️',
    '✨', '⭐', '🌟', '💫', '🦋', '🎀', '🎉', '🥰', '😍'
];

function createFloatingEmoji() {
    const emoji = document.createElement('span');
    emoji.classList.add('emoji-float');
    emoji.textContent = loveEmojis[Math.floor(Math.random() * loveEmojis.length)];
    emoji.style.left = Math.random() * 100 + '%';
    emoji.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
    emoji.style.animationDuration = (Math.random() * 4 + 4) + 's';
    emoji.style.animationDelay = Math.random() * 2 + 's';
    emojiBurst.appendChild(emoji);

    // Remove after animation
    setTimeout(() => emoji.remove(), 10000);
}

// Create initial burst
for (let i = 0; i < 30; i++) {
    setTimeout(() => createFloatingEmoji(), i * 100);
}

// Keep creating
setInterval(createFloatingEmoji, 300);


// ── Confetti Canvas ──
const confettiCanvas = document.getElementById('confetti-canvas');
const confCtx = confettiCanvas.getContext('2d');

function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}
resizeConfetti();
window.addEventListener('resize', resizeConfetti);

class ConfettiPiece {
    constructor() {
        this.reset(true);
    }

    reset(initial = false) {
        this.x = Math.random() * confettiCanvas.width;
        this.y = initial ? Math.random() * confettiCanvas.height * -1 : -20;
        this.width = Math.random() * 8 + 4;
        this.height = Math.random() * 5 + 3;
        this.speedY = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 2;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 8;
        this.opacity = Math.random() * 0.6 + 0.4;
        this.color = [
            '#ff4081', '#ff80ab', '#e040fb', '#ea80fc',
            '#ff6090', '#f48fb1', '#f8bbd0', '#fce4ec',
            '#ff1744', '#f50057', '#c51162',
            '#69f0ae', '#b9f6ca', '#00e676',
            '#ffd740', '#ffe57f', '#ffab40'
        ][Math.floor(Math.random() * 17)];
    }

    draw() {
        confCtx.save();
        confCtx.translate(this.x, this.y);
        confCtx.rotate((this.rotation * Math.PI) / 180);
        confCtx.globalAlpha = this.opacity;
        confCtx.fillStyle = this.color;
        confCtx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
        confCtx.restore();
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y / 50) * 0.5;
        this.rotation += this.rotationSpeed;
        if (this.y > confettiCanvas.height + 20) this.reset();
    }
}

const confetti = Array.from({ length: 100 }, () => new ConfettiPiece());

function animateConfetti() {
    confCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confetti.forEach(c => { c.update(); c.draw(); });
    requestAnimationFrame(animateConfetti);
}
animateConfetti();


// ── Random click-anywhere emoji explosions ──
document.addEventListener('click', function (e) {
    for (let i = 0; i < 8; i++) {
        const emoji = document.createElement('span');
        emoji.classList.add('float-emoji');
        emoji.textContent = loveEmojis[Math.floor(Math.random() * loveEmojis.length)];
        emoji.style.left = e.clientX + (Math.random() - 0.5) * 60 + 'px';
        emoji.style.top = e.clientY + 'px';
        emoji.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        emoji.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
        document.getElementById('floating-emojis').appendChild(emoji);
        setTimeout(() => emoji.remove(), 4000);
    }
});
