// Backend API URL - Update this with your Render backend URL
const API_URL = 'https://capstone-backend.onrender.com'; // Replace with your actual Render URL

const buttons = document.querySelectorAll('button.primary-button, button.secondary-button');

buttons.forEach((button) => {
  if (button.type === 'submit' && button.closest('form')) {
    return;
  }

  button.addEventListener('click', () => {
    const message = button.classList.contains('secondary-button')
      ? 'Thanks for your interest! Learn more is coming soon.'
      : 'Action received.';
    window.alert(message);
  });
});

const drawerToggle = document.getElementById('drawerToggle');
const sidebarDrawer = document.querySelector('.sidebar-drawer');
const drawerClose = document.querySelector('.drawer-close');
const drawerLinks = document.querySelectorAll('.drawer-link');

if (drawerToggle && sidebarDrawer && drawerClose) {
  const closeDrawer = () => {
    sidebarDrawer.classList.remove('open');
    sidebarDrawer.setAttribute('aria-hidden', 'true');
  };

  drawerToggle.addEventListener('click', () => {
    sidebarDrawer.classList.add('open');
    sidebarDrawer.setAttribute('aria-hidden', 'false');
  });

  drawerClose.addEventListener('click', closeDrawer);

  drawerLinks.forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });
}

// Dashboard search: filter tables and stat cards
(function setupDashboardSearch(){
  const searchInput = document.querySelector('.search-box input');
  if (!searchInput) return;

  function normalize(s){ return (s||'').toString().toLowerCase(); }

  function applySearch(){
    const q = normalize(searchInput.value).trim();

    // filter table rows
    const tables = document.querySelectorAll('.dashboard-main .table-card table');
    tables.forEach(table => {
      const tbody = table.tBodies[0];
      if (!tbody) return;
      Array.from(tbody.rows).forEach(row => {
        const rowText = normalize(row.textContent);
        row.style.display = q === '' || rowText.includes(q) ? '' : 'none';
      });
    });

    // filter stat cards
    const stats = document.querySelectorAll('.dashboard-main .stat-card');
    stats.forEach(card => {
      const text = normalize(card.textContent);
      card.style.display = q === '' || text.includes(q) ? '' : 'none';
    });
  }

  searchInput.addEventListener('input', applySearch);
})();

function showAuthMessage(message, isError = false) {
  const title = isError ? 'Error' : 'Success';
  window.alert(`${title}: ${message}`);
}

async function handleSignupForm() {
  const signupForm = document.getElementById('signupForm');
  if (!signupForm) return;

  signupForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(signupForm);
    const payload = {
      fullName: formData.get('fullName')?.toString().trim(),
      email: formData.get('email')?.toString().trim(),
      phone: formData.get('phone')?.toString().trim(),
      organization: formData.get('organization')?.toString().trim(),
      role: formData.get('role')?.toString().trim(),
      state: formData.get('state')?.toString().trim(),
      password: formData.get('password')?.toString(),
      confirmPassword: formData.get('confirmPassword')?.toString(),
      terms: formData.get('terms') === 'on'
    };

    try {
      const response = await fetch(`${API_URL}/api/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      if (!response.ok) {
        showAuthMessage(result.message || 'Signup failed.', true);
        return;
      }

      showAuthMessage(result.message || 'Account created successfully.');
      window.location.href = 'login.html';
    } catch (error) {
      showAuthMessage('Unable to reach the server. Please try again.', true);
    }
  });
}

async function handleLoginForm() {
  const loginForm = document.getElementById('loginForm');
  if (!loginForm) return;

  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(loginForm);
    const payload = {
      email: formData.get('email')?.toString().trim(),
      password: formData.get('password')?.toString()
    };

    try {
      const response = await fetch(`${API_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      if (!response.ok) {
        showAuthMessage(result.message || 'Login failed.', true);
        return;
      }

      showAuthMessage(result.message || 'Login successful.');
      window.location.href = 'dashboard.html';
    } catch (error) {
      showAuthMessage('Unable to reach the server. Please try again.', true);
    }
  });
}

handleSignupForm();
handleLoginForm();
