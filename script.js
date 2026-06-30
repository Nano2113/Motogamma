// Конфигурация призов с вероятностями (сумма шансов должна составлять 100%)
const items = [
    { name: "20 000 сум", chance: 38, accent: "#5b7cff", glow: "rgba(91, 124, 255, 0.35)" },
    { name: "50 000 сум", chance: 20, accent: "#2ec7a6", glow: "rgba(46, 199, 166, 0.35)" },
    { name: "300 000 сум", chance: 5, accent: "#ffd54f", glow: "rgba(255, 213, 79, 0.35)" },
    { name: "Брелок", chance: 30, accent: "#f59e0b", glow: "rgba(245, 158, 11, 0.35)" },
    { name: "Шлем", chance: 4, accent: "#38bdf8", glow: "rgba(56, 189, 248, 0.35)" },
    { name: "Электровелосипед", chance: 2, accent: "#ec4899", glow: "rgba(236, 72, 153, 0.35)" },
    { name: "Электроскутер", chance: 0.7, accent: "#a855f7", glow: "rgba(168, 85, 247, 0.35)" },
    { name: "Tank Scooter", chance: 0.2, accent: "#8b5cf6", glow: "rgba(139, 92, 246, 0.35)" },
    { name: "QMax Scooter", chance: 0.1, accent: "#f43f5e", glow: "rgba(244, 63, 94, 0.35)" }
];

const eligibleItems = items.filter((item) => item.chance > 0);
const CARD_WIDTH_WITH_MARGIN = (typeof window !== 'undefined' && window.innerWidth > 600) ? 180 : 140;
const TOTAL_CARDS = 100;
const TARGET_INDEX = 85;

let tapeEl = null;
let openBtn = null;
let modal = null;
let openAgainBtn = null;
let winItemName = null;
let isSpinning = false;

function getEligibleItems() {
    return eligibleItems;
}

function getRandomWinner() {
    let rand = Math.random() * 100;
    let cumulative = 0;

    for (const item of getEligibleItems()) {
        cumulative += item.chance;
        if (rand <= cumulative) {
            return item;
        }
    }

    return getEligibleItems()[0];
}

function getRandomVisualItem() {
    const pool = getEligibleItems();
    return pool[Math.floor(Math.random() * pool.length)];
}

function createCardElement(item) {
    const card = document.createElement('div');
    card.className = 'card';

    if (item.accent) {
        card.style.background = `linear-gradient(135deg, ${item.accent} 0%, rgba(255,255,255,0.16) 100%)`;
        card.style.borderColor = item.accent;
        card.style.boxShadow = `0 8px 32px 0 ${item.glow || 'rgba(0, 0, 0, 0.3)'}`;
    }

    card.innerHTML = `<div class="item-name">${item.name}</div>`;
    return card;
}

function initTape(winnerItem) {
    if (!tapeEl) return;

    tapeEl.innerHTML = '';
    tapeEl.style.transition = 'none';
    tapeEl.style.transform = 'translateX(0)';

    for (let i = 0; i < TOTAL_CARDS; i++) {
        const item = (i === TARGET_INDEX) ? winnerItem : getRandomVisualItem();
        tapeEl.appendChild(createCardElement(item));
    }
}

function spinCase() {
    if (isSpinning || !openBtn || !tapeEl) return;

    isSpinning = true;
    openBtn.disabled = true;

    const winner = getRandomWinner();
    initTape(winner);

    setTimeout(() => {
        const containerWidth = document.querySelector('.roulette-window').offsetWidth;
        const randomOffset = Math.floor(Math.random() * (CARD_WIDTH_WITH_MARGIN - 40)) - (CARD_WIDTH_WITH_MARGIN / 2 - 20);
        const distance = (TARGET_INDEX * CARD_WIDTH_WITH_MARGIN) - (containerWidth / 2) + (CARD_WIDTH_WITH_MARGIN / 2) + randomOffset;

        tapeEl.style.transition = 'transform 6s cubic-bezier(0.15, 0.85, 0.2, 1)';
        tapeEl.style.transform = `translateX(-${distance}px)`;

        setTimeout(() => {
            showWinModal(winner);
        }, 6500);
    }, 100);
}

function showWinModal(winner) {
    if (!modal || !winItemName) return;

    winItemName.textContent = winner.name;
    modal.classList.add('active');
}

function resetCase() {
    if (!modal || !openBtn || !tapeEl) return;

    modal.classList.remove('active');
    isSpinning = false;
    openBtn.disabled = false;

    tapeEl.style.transition = 'none';
    tapeEl.style.transform = 'translateX(0)';
    initTape(getEligibleItems()[0]);
}

function initApp() {
    tapeEl = document.getElementById('rouletteTape');
    openBtn = document.getElementById('openCaseBtn');
    modal = document.getElementById('winModal');
    openAgainBtn = document.getElementById('openAgainBtn');
    winItemName = document.getElementById('winItemName');

    if (openBtn) {
        openBtn.addEventListener('click', spinCase);
    }

    if (openAgainBtn) {
        openAgainBtn.addEventListener('click', resetCase);
    }

    initTape(getEligibleItems()[0]);
}

if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initApp);
    } else {
        initApp();
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        items,
        eligibleItems,
        getEligibleItems,
        getRandomWinner,
        getRandomVisualItem,
        createCardElement
    };
}
