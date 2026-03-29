// app.js - Dynamic User Dashboard Logic

// --- SYSTEM CONFIG ---
const XP_PER_MISSION = 25;
const LEVEL_DIVISOR = 200;

const AVATARS = [
  { minLevel: 1, icon: '🧑‍🚀', name: 'Beginner' },
  { minLevel: 2, icon: '🤖', name: 'Intermediate' },
  { minLevel: 4, icon: '🦸', name: 'Advanced' }
];

const MAP_NODES = [
  { id: 'node-start', reqXp: 0, label: '🌱 Start', tooltip: 'The journey begins' },
  { id: 'node-build', reqXp: 50, label: '⚙️ Build', tooltip: 'First steps in creation' },
  { id: 'node-ai', reqXp: 200, label: '🤖 AI', tooltip: 'Unlocking Intelligence' },
  { id: 'node-creator', reqXp: 400, label: '🎬 Creator', tooltip: 'Mastering Content' },
  { id: 'node-boss', reqXp: 700, label: '🏆 Boss', tooltip: 'Final Trial' },
];

const BADGES = [
  { id: 'badge-starter', reqXp: 100, icon: '🌟', tooltip: 'Starter - 100 XP' },
  { id: 'badge-builder', reqXp: 300, icon: '🧱', tooltip: 'Builder - 300 XP' },
  { id: 'badge-master', reqXp: 600, icon: '👑', tooltip: 'Master - 600 XP' },
  { id: 'badge-innovator', reqXp: 900, icon: '💡', tooltip: 'Innovator - 900 XP' },
  { id: 'badge-visionary', reqXp: 1200, icon: '👁️', tooltip: 'Visionary - 1200 XP' },
  { id: 'badge-champion', reqXp: 1500, icon: '🏆', tooltip: 'Champion - 1500 XP' },
  { id: 'badge-legend', reqXp: 2000, icon: '🐉', tooltip: 'Legend - 2000 XP' },
  { id: 'badge-mythic', reqXp: 2500, icon: '✨', tooltip: 'Mythic - 2500 XP' }
];

// Reference to current user profile
let profile = null; 
let pendingMission = null; // Stores modal state

// Initialized by auth.js upon successful login and onboarding
function initDashboard() {
  profile = USERS[CURRENT_USER];
  
  document.getElementById('dashboard-username').innerText = CURRENT_USER;
  document.getElementById('log-username').innerText = CURRENT_USER.toUpperCase();
  document.getElementById('calendar-title-days').innerText = profile.settings.duration;

  if (!profile.accomplishments) profile.accomplishments = {};

  renderMap();
  renderBadges();
  renderMissions();
  renderCalendarLegend();
  renderCalendar();
  renderGallery();
  
  recalculateXP(); 
  
  setupModalListeners();
  
  // Terminal clear button
  document.getElementById('clear-log-btn').onclick = () => {
    profile.logs = [];
    saveUsersDb();
    updateUI();
  };
}

// --- LOGGING ---
function addLog(message, type = 'default') {
  const time = new Date().toLocaleTimeString([], { hour12: false });
  const logEntry = { time, message, type };
  profile.logs.unshift(logEntry); 
  if (profile.logs.length > 50) profile.logs.pop(); 
  saveUsersDb();
  renderLogs(); 
}

function renderLogs() {
  const logsContainer = document.getElementById('log-entries');
  logsContainer.innerHTML = '';
  
  profile.logs.forEach(log => {
    const el = document.createElement('div');
    el.className = `log-entry ${log.type === 'event-xp' ? 'event-xp' : log.type === 'event-level' ? 'event-level' : ''}`;
    el.innerHTML = `<span class="timestamp">[${log.time}]</span> <span class="log-text">${log.message}</span>`;
    logsContainer.appendChild(el);
  });
}

// --- RENDERING VIEWS ---
function renderMissions() {
  const container = document.getElementById('mission-carousel');
  container.innerHTML = '';
  
  // Only show missions for categories the user selected
  const userCats = profile.settings.categories;
  const filteredMissions = ALL_MISSIONS.filter(m => userCats.includes(m.category));
  
  // Optional: Shuffle the array so users see different missions when reloading
  const shuffled = filteredMissions.sort(() => 0.5 - Math.random());
  
  // Take top 20 to prevent overwhelming scrolling
  shuffled.slice(0, 20).forEach(m => {
    const card = document.createElement('div');
    card.className = 'mission-card glass-panel';
    let stepsHtml = m.steps.map(s => `<li>${s}</li>`).join('');
    
    // Assign generic colors based on index for variety
    const colorIndex = (Math.abs(hashString(m.category)) % 5) + 1;
    card.style.borderTop = `3px solid var(--neon-blue)`; // Default fallback
    
    // Apply basic category color classes if available
    let bgCol = "rgba(255,255,255,0.1)";
    if(m.category === 'Architect') bgCol = 'rgba(0, 240, 255, 0.2)';
    if(m.category === 'Maker') bgCol = 'rgba(255, 170, 0, 0.2)';
    if(m.category === 'AI') bgCol = 'rgba(138, 43, 226, 0.2)';
    if(m.category === 'Physical') bgCol = 'rgba(0, 255, 102, 0.2)';

    card.innerHTML = `
      <h3>
        <span>${m.icon} ${m.title}</span>
        <span class="mission-badge" style="background:${bgCol}">${m.category}</span>
      </h3>
      <ol class="mission-steps">
        ${stepsHtml}
      </ol>
      <div class="mission-output">
        <strong>Goal:</strong> ${m.output}
      </div>
    `;
    container.appendChild(card);
  });
}

function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  grid.innerHTML = '';
  
  if (!profile.accomplishments) return;
  
  Object.values(profile.accomplishments).forEach(acc => {
    const img = document.createElement('img');
    img.className = 'gallery-item';
    img.src = acc.image;
    img.title = `${acc.catName} Mission - Day ${acc.dayIndex + 1}\nCompleted: ${acc.dateCompleted}`;
    grid.appendChild(img);
  });
}

// Simple string hasher for color assignment
function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return hash;
}

function renderMap() {
  const container = document.getElementById('map-path');
  container.innerHTML = '';
  MAP_NODES.forEach((node) => {
    const el = document.createElement('div');
    el.className = 'map-node';
    el.id = node.id;
    el.innerHTML = `
      <div class="node-icon" title="${node.tooltip}">${node.label.split(' ')[0]}</div>
      <div class="node-label">${node.label.split(' ')[1]}</div>
      <div class="node-xp">${node.reqXp} XP</div>
    `;
    container.appendChild(el);
  });
}

function renderBadges() {
  const container = document.getElementById('badge-grid');
  container.innerHTML = '';
  BADGES.forEach(badge => {
    const el = document.createElement('div');
    el.className = 'badge-item';
    el.id = badge.id;
    el.setAttribute('data-tooltip', badge.tooltip);
    el.innerText = badge.icon;
    container.appendChild(el);
  });
}

function renderCalendarLegend() {
  const container = document.getElementById('calendar-legend');
  container.innerHTML = '';
  
  profile.settings.categories.forEach((cat, index) => {
    // Generate a color dynamically or from a map
    const color = getCategoryColor(cat);
    container.innerHTML += `<span class="legend-item"><div class="mission-dot" style="background:${color}; box-shadow: 0 0 5px ${color}"></div> ${cat}</span>`;
  });
}

function renderCalendar() {
  const grid = document.getElementById('calendar-grid');
  grid.innerHTML = '';
  
  const totalDays = profile.settings.duration || 30;
  const userCats = profile.settings.categories;
  
  // Set rows dynamically based on selected categories (flex wrap is handled in css, but let's size the box)
  grid.style.gridTemplateRows = `repeat(${Math.ceil(userCats.length / 2)}, 1fr)`;
  
  for (let i = 0; i < totalDays; i++) {
    const dayBox = document.createElement('div');
    dayBox.className = 'cal-day-box';
    if(userCats.length > 5) dayBox.style.width = '60px'; // Grow to fit toggles
    
    const dayTitle = document.createElement('div');
    dayTitle.className = 'cal-day-title';
    dayTitle.innerText = `D${i+1}`;
    dayBox.appendChild(dayTitle);
    
    const togglesGrid = document.createElement('div');
    togglesGrid.className = 'cal-toggles';
    
    // Only generate buttons for selected categories
    userCats.forEach(cat => {
      const btn = document.createElement('button');
      btn.className = `toggle-btn`;
      btn.title = `Toggle ${cat} XP (Day ${i+1})`;
      btn.dataset.category = cat;
      
      const col = getCategoryColor(cat);
      // Hover effects via JS inline logic since css is dynamic
      btn.addEventListener('mouseenter', () => btn.style.borderColor = col);
      btn.addEventListener('mouseleave', () => { if(!btn.classList.contains('active')) btn.style.borderColor = 'rgba(255,255,255,0.1)' });
      
      // Preset
      if (profile.completedMissions[i] && profile.completedMissions[i].includes(cat)) {
        btn.classList.add('active');
        btn.style.background = col;
        btn.style.borderColor = col;
      }
      
      btn.addEventListener('click', () => handleToggle(i, cat, btn, col));
      togglesGrid.appendChild(btn);
    });
    
    dayBox.appendChild(togglesGrid);
    grid.appendChild(dayBox);
  }
}

function getCategoryColor(categoryName) {
  const fixed = {
    'Architect': '#00f0ff',
    'Maker': '#ffaa00',
    'AI': '#8a2be2',
    'Physical': '#00ff66',
    'Culinary': '#ff99cc',
    'Board Games': '#ffff00',
    'Music': '#ff0055',
    'Coding': '#33ccff',
    'Arts': '#cc99ff',
    'Reading': '#a3b1c6',
    'Gardening': '#33cc33',
    'Languages': '#ff6600',
    'Photography': '#dddddd',
    'Finance': '#00cc99'
  };
  return fixed[categoryName] || '#ffffff';
}

// --- INTERACTION LOGIC ---
function handleToggle(dayIndex, catName, btnEl, hexColor) {
  if (typeof playBgMusic === 'function') playBgMusic();
  
  const dayMissions = profile.completedMissions[dayIndex] || [];
  const isActive = dayMissions.includes(catName);
  
  if (isActive) {
    // Untoggle
    profile.completedMissions[dayIndex] = dayMissions.filter(t => t !== catName);
    btnEl.classList.remove('active');
    btnEl.style.background = 'transparent';
    btnEl.style.borderColor = 'rgba(255,255,255,0.1)';
    
    if (profile.completedMissions[dayIndex].length === 0) {
      delete profile.completedMissions[dayIndex]; 
    }
    
    // Remove accomplishment if it exists
    if (profile.accomplishments && profile.accomplishments[`${dayIndex}-${catName}`]) {
      delete profile.accomplishments[`${dayIndex}-${catName}`];
      renderGallery();
    }
    
    addLog(`Reverted: ${catName} mission on Day ${dayIndex+1}`);
    recalculateXP(); 
  } else {
    // Toggle ON -> Open modal instead of immediately finishing
    openModal(dayIndex, catName, btnEl, hexColor);
  }
}

// --- MODAL & IMAGE UPLOAD LOGIC ---
function setupModalListeners() {
  const uploadArea = document.getElementById('upload-area');
  const fileInput = document.getElementById('mission-photo-upload');
  const preview = document.getElementById('upload-preview');

  uploadArea.onclick = () => fileInput.click();

  fileInput.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 500;
        let scaleSize = 1;
        if (img.width > MAX_WIDTH) {
          scaleSize = MAX_WIDTH / img.width;
        }
        
        canvas.width = img.width * scaleSize;
        canvas.height = img.height * scaleSize;
        
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        if (pendingMission) pendingMission.base64Image = dataUrl;
        
        preview.src = dataUrl;
        preview.classList.remove('hidden');
        uploadArea.style.display = 'none';
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  document.getElementById('modal-cancel-btn').onclick = () => closeModal();
  document.getElementById('modal-complete-btn').onclick = () => {
    commitMission();
    closeModal();
  };
}

function openModal(dayIndex, catName, btnEl, hexColor) {
  pendingMission = { dayIndex, catName, btnEl, hexColor, base64Image: null };
  document.getElementById('upload-modal').classList.add('active');
  document.getElementById('modal-title').innerText = `${catName} Mission Complete!`;
  
  // Reset fields
  document.getElementById('upload-preview').classList.add('hidden');
  document.getElementById('upload-preview').src = '';
  document.getElementById('upload-area').style.display = 'flex';
  document.getElementById('mission-photo-upload').value = '';
}

function closeModal() {
  document.getElementById('upload-modal').classList.remove('active');
  pendingMission = null;
}

function commitMission() {
  if (!pendingMission) return;
  const { dayIndex, catName, btnEl, hexColor, base64Image } = pendingMission;
  
  if (!profile.completedMissions[dayIndex]) {
    profile.completedMissions[dayIndex] = [];
  }
  
  profile.completedMissions[dayIndex].push(catName);
  btnEl.classList.add('active');
  btnEl.style.background = hexColor;
  btnEl.style.borderColor = hexColor;
  addLog(`Completed: ${catName} task on Day ${dayIndex+1}!`, 'event-xp');
  
  if (base64Image) {
    if (!profile.accomplishments) profile.accomplishments = {};
    const key = `${dayIndex}-${catName}`;
    profile.accomplishments[key] = {
      image: base64Image,
      catName,
      dayIndex,
      dateCompleted: new Date().toLocaleDateString()
    };
    addLog(`Uploaded photo proof for ${catName}.`);
    renderGallery();
  }
  
  recalculateXP();
}

// --- CORE XP ENGINE ---
function recalculateXP() {
  const oldLevel = getLevelFromXP(profile.xp);
  
  let totalXP = 0;
  for (const day in profile.completedMissions) {
    totalXP += (profile.completedMissions[day].length * XP_PER_MISSION);
  }
  
  profile.xp = totalXP;
  const newLevel = getLevelFromXP(profile.xp);
  
  if (newLevel > oldLevel) {
    addLog(`LEVEL UP! Reached Level ${newLevel}!`, 'event-level');
  } else if (newLevel < oldLevel) {
    addLog(`Level dropped to ${newLevel}.`, 'warning');
  }
  
  saveUsersDb();
  updateUI();
}

function getLevelFromXP(xp) {
  return Math.floor(xp / LEVEL_DIVISOR) + 1;
}

// --- UI UPDATES ---
function updateUI() {
  const level = getLevelFromXP(profile.xp);
  
  // 1. Update Topbar
  document.getElementById('xp-text').innerText = `${profile.xp} XP`;
  
  const nextLevelParams = level * LEVEL_DIVISOR;
  const currentLevelBase = (level - 1) * LEVEL_DIVISOR;
  const xpIntoLevel = profile.xp - currentLevelBase;
  const requiredForNext = nextLevelParams - currentLevelBase;
  const fillPercentage = Math.min(100, Math.max(0, (xpIntoLevel / requiredForNext) * 100));
  document.getElementById('xp-fill').style.width = `${fillPercentage}%`;
  
  let currentAvatar = AVATARS[0];
  for (let i = AVATARS.length - 1; i >= 0; i--) {
    if (level >= AVATARS[i].minLevel) {
      currentAvatar = AVATARS[i];
      break;
    }
  }
  
  document.getElementById('avatar-icon').innerText = currentAvatar.icon;
  document.getElementById('level-display').innerText = `Level ${level}: ${currentAvatar.name}`;
  
  // 2. Update Map Nodes
  MAP_NODES.forEach(node => {
    const el = document.getElementById(node.id);
    if (el) {
      if (profile.xp >= node.reqXp) el.classList.add('unlocked');
      else el.classList.remove('unlocked');
    }
  });
  
  // 3. Update Badges
  BADGES.forEach(badge => {
    const el = document.getElementById(badge.id);
    if (el) {
      if (profile.xp >= badge.reqXp) el.classList.add('unlocked');
      else el.classList.remove('unlocked');
    }
  });

  renderLogs();
}
