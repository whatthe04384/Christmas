const garland = document.getElementById('garland');
for (let i = 0; i < 20; i++) {
    const bulb = document.createElement('div');
    bulb.className = 'bulb';
    garland.appendChild(bulb);
}

function createSnowflake() {
    const snow = document.createElement('div');
    snow.className = 'snowflake';
    snow.innerText = '❄';
    snow.style.left = Math.random() * 100 + 'vw';
    snow.style.fontSize = (Math.random() * 15 + 10) + 'px';
    snow.style.opacity = Math.random();
    snow.style.animationDuration = (Math.random() * 3 + 4) + 's';
    document.body.appendChild(snow);
    setTimeout(() => snow.remove(), 7000);
}
setInterval(createSnowflake, 250);

function updateTimer() {
    const now = new Date();
    const nextYear = now.getFullYear() + 1;
    const newYearDate = new Date(`January 1, ${nextYear} 00:00:00`);
    const diff = newYearDate - now;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    const s = Math.floor((diff / 1000) % 60);

    document.getElementById('days').innerText = String(d).padStart(2, '0');
    document.getElementById('hours').innerText = String(h).padStart(2, '0');
    document.getElementById('minutes').innerText = String(m).padStart(2, '0');
    document.getElementById('seconds').innerText = String(s).padStart(2, '0');
}
setInterval(updateTimer, 1000);
updateTimer();

function personalizeCard() {
    const name = document.getElementById('nameInput').value.trim();
    const title = document.getElementById('card-title');
    title.innerText = name ? `🎄 С Новым Годом, ${name}! 🎄` : '🎄 С Новым Годом! 🎄';
}

const wishes = [
    "Желаю крепкого здоровья, неиссякаемой энергии и новых побед в новом году!",
    "Пусть в доме всегда царят уют, тепло, любовь и звонкий смех близких!",
    "Пусть каждый день нового года приносит приятные сюрпризы и поводы для улыбки!",
    "Желаю финансового благополучия, крутых путешествий и ярких впечатлений!"
];
let wishIndex = 0;

function changeGreeting() {
    wishIndex = (wishIndex + 1) % wishes.length;
    document.getElementById('greeting').innerText = wishes[wishIndex];
}

function launchConfetti() {
    const colors = ['#ffd700', '#ff4d4d', '#00e676', '#00b0ff', '#ff4081'];
    for (let i = 0; i < 45; i++) {
        const conf = document.createElement('div');
        conf.className = 'confetti';
        conf.style.left = Math.random() * 100 + 'vw';
        conf.style.top = '-10px';
        conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        conf.style.animationDuration = (Math.random() * 1.5 + 1.5) + 's';
        document.body.appendChild(conf);
        setTimeout(() => conf.remove(), 3000);
    }
}

let giftOpened = false;
function openGift() {
    const gift = document.getElementById('gift');
    const msg = document.getElementById('gift-msg');
    if (!giftOpened) {
        gift.innerText = '🧸';
        msg.innerText = 'Ваш подарок: +100 к удаче и настроению на весь год!';
        launchConfetti();
        giftOpened = true;
    } else {
        gift.innerText = '🎁';
        msg.innerText = 'Нажми на подарок, чтобы открыть!';
        giftOpened = false;
    }
}
// --- ПОДБИТЬ ДЕДА МОРОЗА КЛИКОМ МЫШКИ ---
function hitSanta() {
    const santa = document.getElementById('flying-santa');
    const rect = santa.getBoundingClientRect();
    const items = ['🎁', '🧸', '🍬', '🍊', '⭐', '🎄'];

    // Эффект попадания по саням
    santa.style.filter = 'drop-shadow(0 0 15px #ffd700)';
    setTimeout(() => santa.style.filter = 'none', 400);

    // Сыпятся подарки из места клика
    for (let i = 0; i < 12; i++) {
        const drop = document.createElement('div');
        drop.className = 'santa-drop';
        drop.innerText = items[Math.floor(Math.random() * items.length)];
        drop.style.left = (rect.left + Math.random() * 80) + 'px';
        drop.style.top = (rect.top + 20) + 'px';
        drop.style.animationDuration = (Math.random() * 1 + 1.5) + 's';
        document.body.appendChild(drop);
        setTimeout(() => drop.remove(), 2500);
    }
}


