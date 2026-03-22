// public/js/auth.js
// Handles Registration and Login functionality

const API_URL = '/api/auth';

// Utility to show error message
const showError = (message) => {
  const errorEl = document.getElementById('error-message');
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.remove('hidden');
    
    // Hide after 4 seconds
    setTimeout(() => {
      errorEl.classList.add('hidden');
    }, 4000);
  }
};

// Toggle button loading state
const toggleLoading = (button, isLoading, text = 'Submit') => {
  if (isLoading) {
    button.disabled = true;
    button.innerHTML = '<span class="spinner"></span>';
  } else {
    button.disabled = false;
    button.textContent = text;
  }
};

// ─── Registration Handler ────────────────────────────────────────────────────
const registerForm = document.getElementById('register-form');

if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('submit-btn');
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    toggleLoading(btn, true);

    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, password })
      });

      const data = await response.json();

      if (data.success) {
        // Save token & user data to localStorage
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        // Redirect to jobs page
        window.location.href = 'jobs.html';
      } else {
        showError(data.message || 'Registration failed');
      }
    } catch (error) {
      showError('Network error. Please try again later.');
    } finally {
      toggleLoading(btn, false, 'Create Account');
    }
  });
}

// ─── Login Handler ───────────────────────────────────────────────────────────
const loginForm = document.getElementById('login-form');

if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('submit-btn');
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    toggleLoading(btn, true);

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (data.success) {
        // Save token & user data
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        // Redirect to jobs page
        window.location.href = 'jobs.html';
      } else {
        showError(data.message || 'Login failed');
      }
    } catch (error) {
      showError('Network error. Please try again later.');
    } finally {
      toggleLoading(btn, false, 'Login');
    }
  });
}
