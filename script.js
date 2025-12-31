document.addEventListener('DOMContentLoaded', () => {
    initDecorations();
    // initCountdown(); // Original call commented out
    // If updateCountdown is meant to be called, it should be added here.
    // For now, based on the edit, the countdown functionality is effectively disabled.
});

// Countdown Logic
function updateCountdown() {
    return; // Countdown removed
    /*
    const now = new Date();
    const currentYear = now.getFullYear();
    const nextYear = currentYear + 1;
    const newYear = new Date(`January 1, ${nextYear} 00:00:00`);
    const diff = newYear - now;

    if (diff <= 0) {
        document.getElementById('countdown').innerHTML = "00:00:00:00";
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('countdown').innerHTML =
        `<span>${String(days).padStart(2, '0')}</span>:<span>${String(hours).padStart(2, '0')}</span>:<span>${String(minutes).padStart(2, '0')}</span>:<span>${String(seconds).padStart(2, '0')}</span>`;
    */
}

// The original initCountdown function is replaced by updateCountdown as per the instruction.
// If the intention was to keep initCountdown and introduce updateCountdown, the instruction was ambiguous.
// Assuming initCountdown is being replaced/disabled.
function initCountdown() {
    // This function is now effectively disabled or replaced by updateCountdown.
    // The original content of initCountdown is commented out or removed based on the user's edit.
    // If updateCountdown is meant to be called periodically, a setInterval would be needed here
    // or within updateCountdown itself, but the current updateCountdown just returns.
    // For now, the countdown will not run.
    /*
    const countdownEl = document.getElementById('countdown');
    const targetDate = new Date('January 1, 2026 00:00:00').getTime();

    setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownEl.innerHTML = `<span>${days.toString().padStart(2, '0')}</span>:<span>${hours.toString().padStart(2, '0')}</span>:<span>${minutes.toString().padStart(2, '0')}</span>:<span>${seconds.toString().padStart(2, '0')}</span>`;
    }, 1000);
    */
}


function initDecorations() {
    const sparklesContainer = document.getElementById('sparkles');
    const floatingContainer = document.getElementById('floating-items');
    const snowContainer = document.getElementById('snow');

    // Create Snowflakes
    for (let i = 0; i < 30; i++) {
        const snow = document.createElement('div');
        snow.className = 'snowflake';
        snow.innerHTML = '❄';
        snow.style.left = Math.random() * 100 + '%';
        snow.style.animationDelay = Math.random() * 10 + 's';
        snow.style.opacity = Math.random();
        snowContainer.appendChild(snow);
    }

    // Create sparkles
    for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        sparklesContainer.appendChild(sparkle);
    }

    // Create floating items
    const items = ['🎉', '💖', '✨', '🌸', '💓', '💗', '💕', '🎊', '🎀'];
    setInterval(() => {
        const item = document.createElement('div');
        item.className = 'floating-item';
        item.innerText = items[Math.floor(Math.random() * items.length)];

        const startX = Math.random() * window.innerWidth;
        const startY = window.innerHeight + 50;

        item.style.left = startX + 'px';
        item.style.top = startY + 'px';
        item.style.pointerEvents = 'auto';
        item.style.cursor = 'pointer';

        const tx = (Math.random() - 0.5) * 200;
        const ty = -(window.innerHeight + 100);

        item.style.setProperty('--tx', `${tx}px`);
        item.style.setProperty('--ty', `${ty}px`);

        // Interactive click
        item.onclick = (e) => {
            const msgs = ["Special ✨", "Smile 😊", "Love 💗", "New Year! 🥂"];
            showMiniMessage(msgs[Math.floor(Math.random() * msgs.length)], e.clientX, e.clientY);
            item.remove();
        };

        floatingContainer.appendChild(item);

        setTimeout(() => {
            if (item.parentNode) item.remove();
        }, 10000);
    }, 1200);

    // Mouse Trail
    document.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.85) {
            const trail = document.createElement('div');
            trail.className = 'trail-sparkle';
            trail.style.left = e.clientX + 'px';
            trail.style.top = e.clientY + 'px';
            document.body.appendChild(trail);
            setTimeout(() => trail.remove(), 800);
        }
    });
}

function showMiniMessage(text, x, y) {
    const msg = document.createElement('div');
    msg.className = 'heart-bubble mini-bubble';
    msg.style.left = x + 'px';
    msg.style.top = y + 'px';
    msg.style.transform = 'translate(-50%, -50%) scale(1)';
    msg.style.opacity = '1';
    msg.style.position = 'fixed';
    msg.style.zIndex = '1000';
    msg.innerText = text;
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 1200);
}

function revealSecret() {
    const screen1 = document.getElementById('screen-1');
    const screen2 = document.getElementById('screen-2');

    screen1.classList.remove('active');
    setTimeout(() => {
        screen1.style.display = 'none';
        screen2.classList.add('active');
    }, 500);
}

function shareGreeting() {
    if (navigator.share) {
        navigator.share({
            title: 'Happy New Year ✨',
            text: 'I have a little secret for you...',
            url: window.location.href
        }).catch(console.error);
    } else {
        alert("Copy and share this link: " + window.location.href);
    }
}

// Heart character wink
document.addEventListener('mouseover', (e) => {
    if (e.target.closest('.shy-heart-wrapper')) {
        const eyes = document.querySelectorAll('.eye');
        if (eyes.length >= 2) {
            eyes[1].style.height = '2px';
            eyes[1].style.marginTop = '2px';
        }
    }
});

document.addEventListener('mouseout', (e) => {
    if (e.target.closest('.shy-heart-wrapper')) {
        const eyes = document.querySelectorAll('.eye');
        if (eyes.length >= 2) {
            eyes[1].style.height = '5px';
            eyes[1].style.marginTop = '0';
        }
    }
});
