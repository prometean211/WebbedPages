const USERS_STORAGE_KEY = 'webbed_news_users_v1';
const SESSION_STORAGE_KEY = 'webbed_news_session_v1';

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_STORAGE_KEY)) || null;
  } catch {
    return null;
  }
}

function setSession(user) {
  if (user) {
    localStorage.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify({
        name: user.name,
        email: user.email,
        signedInAt: new Date().toISOString()
      })
    );
  } else {
    localStorage.removeItem(SESSION_STORAGE_KEY);
  }
  renderSessionBanner();
}

async function hashSecret(value) {
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

function showAlert(targetId, message, variant = 'danger') {
  const container = document.getElementById(targetId);
  if (!container) return;
  container.innerHTML = `
    <div class="alert alert-${variant} py-2 px-3 small mb-3" role="alert">
      ${message}
    </div>
  `;
}

function clearAlerts() {
  ['loginAlert', 'registerAlert'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = '';
  });
}

function switchAuthPanel(mode) {
  const loginPanel = document.getElementById('loginPanel');
  const registerPanel = document.getElementById('registerPanel');
  const showLoginBtn = document.getElementById('showLoginBtn');
  const showRegisterBtn = document.getElementById('showRegisterBtn');

  const isLogin = mode === 'login';
  clearAlerts();

  if (loginPanel) {
    loginPanel.hidden = !isLogin;
    loginPanel.classList.toggle('d-none', !isLogin);
    loginPanel.style.display = isLogin ? '' : 'none';
  }

  if (registerPanel) {
    registerPanel.hidden = isLogin;
    registerPanel.classList.toggle('d-none', isLogin);
    registerPanel.style.display = isLogin ? 'none' : '';
  }

  if (showLoginBtn) {
    showLoginBtn.classList.toggle('btn-primary', isLogin);
    showLoginBtn.classList.toggle('btn-outline-primary', !isLogin);
    showLoginBtn.classList.toggle('active', isLogin);
  }

  if (showRegisterBtn) {
    showRegisterBtn.classList.toggle('btn-primary', !isLogin);
    showRegisterBtn.classList.toggle('btn-outline-primary', isLogin);
    showRegisterBtn.classList.toggle('active', !isLogin);
  }
}

async function handleRegisterSubmit(event) {
  event.preventDefault();
  clearAlerts();

  const nameInput = document.getElementById('regName');
  const emailInput = document.getElementById('regEmail');
  const passwordInput = document.getElementById('regPassword');
  const confirmInput = document.getElementById('regConfirmPassword');

  const name = (nameInput?.value || '').trim();
  const email = (emailInput?.value || '').trim().toLowerCase();
  const password = passwordInput?.value || '';
  const confirmPassword = confirmInput?.value || '';

  if (name.length < 2) {
    showAlert('registerAlert', 'Please enter your full name (at least 2 characters).');
    return;
  }
  if(name.length > 30) {
    showAlert('registerAlert', 'Name must be less than 31 characters.');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showAlert('registerAlert', 'Please enter a valid email address.');
    return;
  }
  if (password.length < 6) {
    showAlert('registerAlert', 'Password must be at least 6 characters.');
    return;
  }
  if (password.length > 20){
    showAlert('registerAlert', 'Password must be less than or equal to 20 characters.');
    return;
  }
  if (password !== confirmPassword) {
    showAlert('registerAlert', 'Passwords do not match.');
    return;
  }

  const users = getUsers();
  if (users.some((u) => u.email === email)) {
    showAlert('registerAlert', 'This email is already registered. Please log in instead.');
    return;
  }

  const passwordHash = await hashSecret(password);
  const newUser = {
    id: `u_${Date.now()}`,
    name,
    email,
    passwordHash,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers(users);
  setSession(newUser);
  event.target.reset();
  showAlert('loginAlert', `Account created for ${newUser.name}. You are now signed in.`, 'success');
  switchAuthPanel('login');
  showAlert('loginAlert', `Signed in as <strong>${newUser.name}</strong> (${newUser.email}).`, 'success');
}

async function handleLoginSubmit(event) {
  event.preventDefault();
  clearAlerts();

  const emailInput = document.getElementById('loginEmail');
  const passwordInput = document.getElementById('loginPassword');

  const email = (emailInput?.value || '').trim().toLowerCase();
  const password = passwordInput?.value || '';

  if (!email || !password) {
    showAlert('loginAlert', 'Please enter both your email and password.');
    return;
  }

  const users = getUsers();
  const passwordHash = await hashSecret(password);
  const matched = users.find((u) => u.email === email && u.passwordHash === passwordHash);

  if (!matched) {
    showAlert('loginAlert', 'Invalid email or password.');
    return;
  }

  setSession(matched);
  event.target.reset();
  showAlert('loginAlert', `Welcome back, <strong>${matched.name}</strong>!`, 'success');
}

function handleSignOut() {
  setSession(null);
  clearAlerts();
}

function renderSessionBanner() {
  const banner = document.getElementById('sessionStatusBanner');
  if (!banner) return;

  const session = getSession();
  if (session) {
    banner.innerHTML = `
      <div class="alert alert-info d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4" role="status">
        <div>
          Signed in as <strong>${session.name}</strong> <span class="text-muted small">(${session.email})</span>
        </div>
        <div class="d-flex gap-2">
          <a href="index.html" class="btn btn-sm btn-primary">Go to News Feed</a>
          <button type="button" class="btn btn-sm btn-outline-secondary" id="signOutBtn">Sign out</button>
        </div>
      </div>
    `;
    document.getElementById('signOutBtn')?.addEventListener('click', handleSignOut);
  } else {
    banner.innerHTML = '';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderSessionBanner();

  const params = new URLSearchParams(window.location.search);
  const initialMode = params.get('mode') === 'register' ? 'register' : 'login';
  switchAuthPanel(initialMode);

  document.getElementById('showLoginBtn')?.addEventListener('click', () => switchAuthPanel('login'));
  document.getElementById('showRegisterBtn')?.addEventListener('click', () => switchAuthPanel('register'));
  document.getElementById('loginForm')?.addEventListener('submit', handleLoginSubmit);
  document.getElementById('registerForm')?.addEventListener('submit', handleRegisterSubmit);
});