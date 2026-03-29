// auth.js - Multi-User System

// Data Structure:
// users = {
//    "username1": { password: "123", xp: 0, logs: [], completedMissions: {}, settings: { duration: 30, categories: [] }, setupComplete: true },
// }

let USERS = {};
let CURRENT_USER = null;

document.addEventListener('DOMContentLoaded', () => {
  loadUsersDb();
  setupAuthListeners();
  setupOnboardingListeners();

  // Check if someone is already logged in
  const session = sessionStorage.getItem('ro_current_user');
  if (session && USERS[session]) {
    loginSession(session);
  } else {
    showView('auth-view');
  }
});

function loadUsersDb() {
  const data = localStorage.getItem('rishiOdyssey_V2_Users');
  if (data) {
    try {
      USERS = JSON.parse(data);
    } catch(e) { USERS = {}; }
  }
}

function saveUsersDb() {
  localStorage.setItem('rishiOdyssey_V2_Users', JSON.stringify(USERS));
}

function showView(viewId) {
  document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
  document.getElementById(viewId).classList.add('active');
}

// ========== AUTHTENTICATION LOGIC ========== //
function setupAuthListeners() {
  const tabLogin = document.getElementById('tab-login');
  const tabReg = document.getElementById('tab-register');
  const formLogin = document.getElementById('login-form');
  const formReg = document.getElementById('register-form');

  tabLogin.addEventListener('click', () => {
    tabLogin.classList.add('active'); tabReg.classList.remove('active');
    formLogin.classList.add('active'); formReg.classList.remove('active');
  });
  tabReg.addEventListener('click', () => {
    tabReg.classList.add('active'); tabLogin.classList.remove('active');
    formReg.classList.add('active'); formLogin.classList.remove('active');
  });

  formLogin.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('login-username').value.trim();
    const pass = document.getElementById('login-password').value.trim();
    const errorEl = document.getElementById('login-error');

    if (!USERS[user]) {
      errorEl.innerText = 'User does not exist.'; return;
    }
    if (USERS[user].password !== pass) {
      errorEl.innerText = 'Incorrect password.'; return;
    }

    errorEl.innerText = '';
    loginSession(user);
  });

  formReg.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('register-username').value.trim();
    const pass = document.getElementById('register-password').value.trim();
    const errorEl = document.getElementById('register-error');

    if (user.length < 3) { errorEl.innerText = 'Username too short.'; return; }
    if (USERS[user]) { errorEl.innerText = 'Username already taken.'; return; }

    // Init new profile
    USERS[user] = {
      password: pass,
      xp: 0,
      logs: [],
      completedMissions: {},
      settings: { duration: 30, categories: [] },
      setupComplete: false
    };

    saveUsersDb();
    errorEl.innerText = '';
    // Auto login
    loginSession(user);
  });

  document.getElementById('logout-btn').addEventListener('click', () => {
    sessionStorage.removeItem('ro_current_user');
    CURRENT_USER = null;
    showView('auth-view');
  });
}

function loginSession(username) {
  CURRENT_USER = username;
  sessionStorage.setItem('ro_current_user', username);
  
  if (USERS[username].setupComplete) {
    launchDashboard();
  } else {
    launchOnboarding();
  }
}

// ========== ONBOARDING LOGIC ========== //
function setupOnboardingListeners() {
  const grid = document.getElementById('category-selection-grid');
  
  // Render Categories
  CATEGORIES_LIST.forEach(cat => {
    const icon = CATEGORY_ICONS[cat];
    const safeCat = cat.replace(/\s+/g, '-').toLowerCase();
    const html = `
      <label>
        <input type="checkbox" class="cat-checkbox" value="${cat}" id="chk-${safeCat}">
        <div class="cat-label">
          <div class="icon">${icon}</div>
          <div class="name">${cat}</div>
        </div>
      </label>
    `;
    grid.innerHTML += html;
  });

  // Handle Start
  document.getElementById('start-odyssey-btn').addEventListener('click', () => {
    const errorEl = document.getElementById('category-error');
    
    // Get Duration
    let duration = 30;
    const durRadios = document.getElementsByName('duration');
    for(let i=0; i<durRadios.length; i++) {
      if(durRadios[i].checked) duration = parseInt(durRadios[i].value);
    }

    // Get Categories
    const selectedCats = [];
    document.querySelectorAll('.cat-checkbox:checked').forEach(cb => {
      selectedCats.push(cb.value);
    });

    if (selectedCats.length < 4) {
      errorEl.innerText = 'Please select at least 4 interests to generate enough missions.';
      return;
    }

    // Save configuration
    USERS[CURRENT_USER].settings = {
      duration: duration,
      categories: selectedCats
    };
    USERS[CURRENT_USER].setupComplete = true;
    saveUsersDb();
    
    // Log initial system entry
    const time = new Date().toLocaleTimeString([], { hour12: false });
    USERS[CURRENT_USER].logs = [{ time, message: `System Configured: ${duration} Days, ${selectedCats.length} focuses.`, type: 'system'}];
    saveUsersDb();

    launchDashboard();
  });
}

function launchOnboarding() {
  document.getElementById('onboarding-user').innerText = CURRENT_USER;
  document.getElementById('category-error').innerText = '';
  document.querySelectorAll('.cat-checkbox').forEach(cb => cb.checked = false);
  showView('onboarding-view');
}

function launchDashboard() {
  showView('dashboard-view');
  
  // Trigger main app intialization defined in app.js
  if (typeof initDashboard === 'function') {
    initDashboard();
  }
}
