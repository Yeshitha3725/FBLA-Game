// --- 1. INITIAL STATE & CONSTANTS ---
let health = 100, hunger = 100, energy = 100, happiness = 100, balance = 50.00;
let gameRunning = false, chosenImg = "", chosenType = "", currentRoomType = "play";
let mathAns = 0, mathCount = 0;

// Vet Game Variables
let heartTaps = 0;
let shotTimer = null;
let shotProgress = 0;

const items = [
    // Feed options
    { type: 'feed', name: '🍎 Apple', cost: 8, hea: 5, h: 20, eng: 5, hap: 5, color: '#4CAF50' },
    { type: 'feed', name: '🍕 Pizza', cost: 5, hea: -20, h: 30, eng: -15, hap: 20, color: '#4CAF50' },
    { type: 'feed', name: '🥗 Salad', cost: 12, hea: 10, h: 30, eng: 10, hap: 10, color: '#4CAF50' },
    { type: 'feed', name: '🎂 Cake', cost: 10, hea: -25, h: 20, eng: -25, hap: 35, color: '#4CAF50' },

    // Play options
    { type: 'play', name: '🥎 Ball', cost: 5, h: -5, eng: -10, hap: 10, color: '#2196F3' },
    { type: 'play', name: '🦴 Bone', cost: 10, h: -5, eng: -5, hap: 30, color: '#2196F3' },
    { type: 'play', name: '🥏 Frisbee', cost: 8, h: -5, eng: -15, hap: 20, color: '#2196F3' },
    { type: 'play', name: '🏞️ Park', cost: 20, h: -5, eng: -25, hap: 40, color: '#2196F3' },

    // Sleep options
    { type: 'rest', name: '💤 Nap', cost: 0, h: 5, eng: 10, hap: 5, color: '#FF9800' },
    { type: 'rest', name: '🛋️ Sofa', cost: 0, h: 5, eng: 15, hap: 10, color: '#FF9800' },
    { type: 'rest', name: '🛏️ Bed', cost: 0, h: 5, eng: 15, hap: 10, color: '#FF9800' },
    { type: 'rest', name: '🚗 Car', cost: 10, h: 10, eng: 20, hap: 20, color: '#FF9800' },

    // Clean options
    { type: 'clean', name: '🪥 Brush Teeth', cost: 0, h: 5, eng: 5, hap: -5, color: '#00BCD4' },
    { type: 'clean', name: '🛀 Bubble Bath', cost: 10, h: 5, eng: 5, hap: 10, color: '#00BCD4' },
    { type: 'clean', name: '✂️ Hair Cut', cost: 20, h: 5, eng: 5, hap: 10, color: '#00BCD4' },
    { type: 'clean', name: '🪮 Brush Hair', cost: 0, h: 5, eng: 5, hap: 10, color: '#00BCD4' }
];

const badges = [
    { id: 1, icon: '🐾', title: 'Adopted', description: 'You adopted a new best friend!', unlocked: true },
    { id: 2, icon: '💰', title: 'Wealthy', description: 'Save up $100 in your wallet.', unlocked: false },
    { id: 3, icon: '🍔', title: 'Full Belly', description: 'Fill your pet\'s hunger bar completely.', unlocked: false },
    { id: 4, icon: '🏥', title: 'Healthy', description: 'Take your pet to the vet to get healed.', unlocked: false },
    { id: 5, icon: '🧠', title: 'Genius', description: 'Ace the Math Lab mini-game.', unlocked: false },
    { id: 6, icon: '⚡', title: 'Energizer', description: 'Max out your pet\'s energy bar.', unlocked: false },
    { id: 7, icon: '🧸', title: 'Playful', description: 'Max out your pet\'s happiness bar.', unlocked: false },
    { id: 8, icon: '🍎', title: 'Apple Lover', description: 'Feed your pet a healthy apple.', unlocked: false },
    { id: 9, icon: '🍕', title: 'Pizza Party', description: 'Treat your pet to a slice of pizza.', unlocked: false },
    { id: 10, icon: '🥎', title: 'Fetch Champ', description: 'Play with the bouncy ball.', unlocked: false },
    { id: 11, icon: '💤', title: 'Sleepyhead', description: 'Let your pet take a nice long nap.', unlocked: false },
    { id: 12, icon: '🧼', title: 'Squeaky Clean', description: 'Give your pet a much-needed bath.', unlocked: false },
    { id: 13, icon: '💎', title: 'Super Rich', description: 'Save up a massive $500!', unlocked: false },
    { id: 14, icon: '🎓', title: 'Math Wizard', description: 'Win the Math Lab 5 times.', unlocked: false },
    { id: 15, icon: '👑', title: 'Ultimate VIP', description: 'Unlock every other badge in the game.', unlocked: false },
    { id: 16, icon: '🧩', title: 'Memory Master', description: 'Beat the Memory Game.', unlocked: false }
];

// --- 2. NAVIGATION & UI ---
function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function showOverlay(id) { document.getElementById(id).style.display = 'flex'; }
function closeOverlay(id) { document.getElementById(id).style.display = 'none'; }
function showAlert(msg) { document.getElementById('alert-text').innerText = msg; document.getElementById('global-alert').style.display = 'flex'; }
function closeAlert() { document.getElementById('global-alert').style.display = 'none'; }
function showToast(msg) { const t = document.getElementById('toast'); t.innerText = msg; t.style.display = 'block'; setTimeout(() => t.style.display = 'none', 2000); }

// --- 3. SETUP & ADOPTION ---
function setTheme(bg, border, shadow) {
    document.documentElement.style.setProperty('--bg-color', bg);
    document.documentElement.style.setProperty('--border-color', border);
    document.documentElement.style.setProperty('--shadow-color', shadow);
}

function goToAdoption() { showScreen('screen-adopt'); }

function selectPet(img, type) {
    chosenImg = img;
    chosenType = type;
    const typeLabel = document.getElementById('pet-type-label');
    const previewImg = document.getElementById('preview-pet-img');
    if (typeLabel) typeLabel.innerText = type;
    if (previewImg) previewImg.src = img;
    showScreen('screen-name');
}

function startGame() {
    document.getElementById('display-name').innerText = document.getElementById('name-input').value || "Buddy";
    document.getElementById('main-pet-img').src = chosenImg;
    showScreen('screen-game'); 
    gameRunning = true;
    generateButtons(); 
    renderBadges(); 
    switchTab(chosenType);
    addToLog("Initial Funds", 50);
    setInterval(tick, 3000);
}

// --- 4. CORE GAME ENGINE ---
function tick() {
    if (!gameRunning) return;
    health -= 0.5; hunger -= 1; energy -= 1; happiness -= 1;
    if (hunger <= 0 || energy <= 0) health -= 2;
    updateUI();
}

function updateUI() {
    document.getElementById('health-fill').style.width = Math.max(0, health) + "%";
    document.getElementById('hunger-fill').style.width = Math.max(0, hunger) + "%";
    document.getElementById('energy-fill').style.width = Math.max(0, energy) + "%";
    document.getElementById('happy-fill').style.width = Math.max(0, happiness) + "%";
    
    document.getElementById('health-text').innerText = Math.round(Math.max(0, health)) + "%";
    document.getElementById('hunger-text').innerText = Math.round(Math.max(0, hunger)) + "%";
    document.getElementById('energy-text').innerText = Math.round(Math.max(0, energy)) + "%";
    document.getElementById('happy-text').innerText = Math.round(Math.max(0, happiness)) + "%";

    document.getElementById('balance').innerText = balance.toFixed(2);

    if (balance >= 100) unlockBadge(2);
    if (balance >= 500) unlockBadge(13);
    if (hunger >= 100) unlockBadge(3);
    if (energy >= 100) unlockBadge(6);
    if (happiness >= 100) unlockBadge(7);

    const vetBtn = document.getElementById('vet-btn-main');
    if (vetBtn) {
        if (health < 50) vetBtn.classList.add('danger-flash');
        else vetBtn.classList.remove('danger-flash');
    }
}

// --- 5. ACTION SYSTEM ---
function generateButtons() {
    ['feed', 'play', 'rest', 'clean'].forEach(t => {
        const m = document.getElementById(t + '-menu'); 
        if (!m) return;
        m.innerHTML = '';
        items.filter(i => i.type === t).forEach(item => {
            let b = document.createElement('button');
            b.className = 'main-btn';
            b.innerText = `${item.name} ($${item.cost})`;
            if (item.color) b.style.backgroundColor = item.color;
            
            b.onclick = () => {
                if(balance < item.cost){ showToast("No money!"); return; }
                balance -= item.cost; 
                hunger = Math.min(100, hunger + (item.h || 0)); 
                energy = Math.min(100, energy + (item.eng || 0)); 
                happiness = Math.min(100, happiness + (item.hap || 0)); 
                health = Math.min(100, health + (item.hea || 0));

                if (item.name.includes('Apple')) unlockBadge(8);
                if (item.name.includes('Pizza')) unlockBadge(9);
                if (item.name.includes('Ball')) unlockBadge(10);
                if (item.name.includes('Nap')) unlockBadge(11);
                if (item.name.includes('Bath')) unlockBadge(12);

                addToLog(item.name, -item.cost); 
                updateUI();
            };
            m.appendChild(b);
        });
    });
}

// --- 6. MINI-GAMES (Vet, Memory, Math) ---

// VET MINI-GAME
function openVet() { 
    if (balance < 50) { showToast("Need $50 for the Vet!"); return; } 
    heartTaps = 0;
    shotProgress = 0;
    document.getElementById('vet-heart-text').innerText = "Tap 5x (0/5)";
    document.getElementById('shot-progress-fill').style.width = "0%";
    const petView = document.getElementById('vet-pet-view');
    if (petView) petView.innerText = (chosenType === 'Cat') ? '🐱' : '🐶';
    showOverlay('vet-overlay'); 
}

function tapHeart() {
    if (heartTaps < 5) {
        heartTaps++;
        document.getElementById('vet-heart-text').innerText = `Tap 5x (${heartTaps}/5)`;
        checkVetWin();
    }
}

function startShot() {
    shotTimer = setInterval(() => {
        if (shotProgress < 100) {
            shotProgress += 2; 
            document.getElementById('shot-progress-fill').style.width = shotProgress + "%";
        } else {
            clearInterval(shotTimer);
            checkVetWin();
        }
    }, 40);
}

function stopShot() {
    clearInterval(shotTimer);
    if (shotProgress < 100) {
        shotProgress = 0; 
        document.getElementById('shot-progress-fill').style.width = "0%";
    }
}

function checkVetWin() {
    if (heartTaps >= 5 && shotProgress >= 100) {
        finishVetVisit();
    }
}

function finishVetVisit() {
    balance -= 50; health = 100; 
    addToLog("Vet Bill", -50); updateUI(); 
    closeOverlay('vet-overlay'); showAlert("HEALED! 🏥✨"); unlockBadge(4); 
}

// MEMORY MINI-GAME
let memoryIcons = ['🐶', '🐱', '🦊', '🐸', '🐼', '🐷'];
let flippedCards = [], matchesFound = 0, isFlipping = false;

function startMemoryJob() {
    matchesFound = 0; flippedCards = []; isFlipping = false;
    document.getElementById('memory-progress').innerText = `Matches: 0/6 🧩`;
    closeOverlay('job-menu'); showOverlay('memory-overlay');
    let deck = [...memoryIcons, ...memoryIcons].sort(() => Math.random() - 0.5);
    const grid = document.getElementById('memory-grid'); grid.innerHTML = '';
    deck.forEach(icon => {
        let card = document.createElement('div');
        card.className = 'memory-card'; card.dataset.icon = icon;
        card.innerHTML = `<span class="hidden-icon">${icon}</span>`;
        card.onclick = () => flipCard(card);
        grid.appendChild(card);
    });
}

function flipCard(card) {
    if (isFlipping || card.classList.contains('flipped') || card.classList.contains('matched')) return;
    card.classList.add('flipped'); flippedCards.push(card);
    if (flippedCards.length === 2) {
        isFlipping = true;
        let [c1, c2] = flippedCards;
        if (c1.dataset.icon === c2.dataset.icon) {
            c1.classList.add('matched'); c2.classList.add('matched');
            matchesFound++;
            document.getElementById('memory-progress').innerText = `Matches: ${matchesFound}/6 🧩`;
            flippedCards = []; isFlipping = false;
            if (matchesFound === 6) {
                balance += 40; addToLog("Memory Game", 40); updateUI();
                closeOverlay('memory-overlay'); showAlert("WON $40! 🧠"); unlockBadge(16);
            }
        } else {
            setTimeout(() => { c1.classList.remove('flipped'); c2.classList.remove('flipped'); flippedCards = []; isFlipping = false; }, 800);
        }
    }
}

// MATH MINI-GAME
function startMathJob() { mathCount = 0; closeOverlay('job-menu'); showOverlay('math-overlay'); generateMath(); }
function generateMath() {
    document.getElementById('math-progress').innerText = `${mathCount}/5 ⭐`;
    let n1 = Math.floor(Math.random()*10)+1, n2 = Math.floor(Math.random()*10)+1;
    mathAns = n1 + n2;
    document.getElementById('math-display').innerText = `${n1} + ${n2}`;
    let opts = [mathAns, mathAns+1, mathAns-1, mathAns+2].sort(() => Math.random() - 0.5);
    const container = document.getElementById('math-options'); container.innerHTML = '';
    opts.forEach(o => {
        let b = document.createElement('button'); b.className = 'math-choice-btn'; b.style.backgroundColor = (o % 2 === 0) ? '#4CAF50' : '#2196F3'; b.innerText = o;
        b.onclick = () => {
            if(o === mathAns) {
                mathCount++;
                if(mathCount >= 5) { balance += 25; updateUI(); closeOverlay('math-overlay'); showAlert("WON $25! 💰"); unlockBadge(5); }
                else generateMath();
            } else showToast("Wrong!");
        };
        container.appendChild(b);
    });
}

// --- 7. BADGE & INFO SYSTEM ---
function renderBadges() {
    const list = document.getElementById('badge-list'); 
    if (!list) return;
    list.innerHTML = '';
    badges.forEach(b => {
        let d = document.createElement('div'); 
        d.className = `badge-item ${b.unlocked ? 'unlocked' : ''}`;
        d.innerHTML = b.unlocked ? b.icon : '❓';
        d.onclick = () => showBadgeInfo(b);
        list.appendChild(d);
    });
}

function showBadgeInfo(b) {
    const infoBox = document.getElementById('badge-info-box');
    if (!infoBox) return;
    if (b.unlocked) {
        infoBox.innerHTML = `<h3 style="margin:0; color:#0288D1;">${b.icon} ${b.title}</h3><p style="margin:5px 0 0 0; font-size:14px; color:#333;"><b>Earned:</b> ${b.description}</p>`;
    } else {
        infoBox.innerHTML = `<h3 style="margin:0; color:#9E9E9E;">❓ Locked</h3><p style="margin:5px 0 0 0; font-size:14px; color:#777;"><b>How to unlock:</b> ${b.description}</p>`;
    }
}

function unlockBadge(id) {
    const b = badges.find(x => x.id === id);
    if(b && !b.unlocked){ 
        b.unlocked = true; 
        showToast(`Trophy Unlocked: ${b.title}! 🏆`); 
        renderBadges(); 
        const allOthersUnlocked = badges.filter(x => x.id !== 15).every(x => x.unlocked);
        if (allOthersUnlocked) unlockBadge(15);
    }
}

// --- 8. HELPERS ---
function autoTravel(url, roomType, menuId) {
    const bg = document.getElementById('room-bg'); bg.classList.add('fade-out');
    document.querySelectorAll('.grid-menu').forEach(x => x.style.display = 'none');
    setTimeout(() => {
        bg.src = url; currentRoomType = roomType; bg.classList.remove('fade-out');
        const menu = document.getElementById(menuId); if (menu) menu.style.display = 'grid';
    }, 400);
}

function addToLog(action, amount) {
    const item = document.createElement('div'); item.className = 'log-item';
    item.innerHTML = `<span>${action}</span><span class="${amount >= 0 ? 'earn' : 'spend'}">${amount >= 0 ? '+' : '-'}$${Math.abs(amount).toFixed(2)}</span>`;
    const logContainer = document.getElementById('money-log');
    if (logContainer) logContainer.prepend(item);
}

function switchTab(type) {
    const facts = { Dog: { guide: "Dogs love to play in the Backyard! 🌳" }, Cat: { guide: "Cats like sleeping in the Bedroom! 😴" } };
    const d = facts[type] || facts.Dog;
    const handbook = document.getElementById('handbook-content');
    if (handbook) handbook.innerHTML = `<p><b>Info:</b> ${d.guide}</p>`;
}