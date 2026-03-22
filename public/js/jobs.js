// public/js/jobs.js
// Handles fetching jobs and rendering job cards

const JOBS_API_URL = '/api/jobs';

// ─── Utility: Check Auth State ───────────────────────────────────────────────
const checkAuth = () => {
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  
  const loginNav = document.getElementById('nav-login');
  const registerNav = document.getElementById('nav-register');
  const postJobNav = document.getElementById('nav-post-job');
  const logoutNav = document.getElementById('nav-logout');

  if (token && userStr) {
    // User is logged in
    if(loginNav) loginNav.classList.add('hidden');
    if(registerNav) registerNav.classList.add('hidden');
    if(postJobNav) postJobNav.classList.remove('hidden');
    if(logoutNav) logoutNav.classList.remove('hidden');
  } else {
    // User not logged in
    if(loginNav) loginNav.classList.remove('hidden');
    if(registerNav) registerNav.classList.remove('hidden');
    if(postJobNav) postJobNav.classList.add('hidden');
    if(logoutNav) logoutNav.classList.add('hidden');
  }
};

// Handle logout
const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'index.html';
  });
}

// ─── Render Job Cards ────────────────────────────────────────────────────────
const renderJobs = (jobs, containerId = 'jobs-container') => {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = ''; // Clear loading/existing states

  if (!jobs || jobs.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>No jobs found</h3>
        <p>Try adjusting your search filters or check back later.</p>
      </div>
    `;
    return;
  }

  jobs.forEach(job => {
    // Format date (e.g., "Oct 24, 2023")
    const date = new Date(job.createdAt).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });

    const jobCard = document.createElement('div');
    jobCard.className = 'job-card';
    
    // Safely parse description length
    const shortDesc = job.description.length > 150 
      ? job.description.substring(0, 150) + '...' 
      : job.description;

    jobCard.innerHTML = `
      <div class="job-header">
        <div>
          <h3 class="job-title">${job.title}</h3>
          <div class="job-company">${job.company}</div>
        </div>
        <span class="job-type-badge">${job.jobType}</span>
      </div>
      
      <div class="job-details">
        <div class="job-detail-item">
          <svg class="job-detail-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
          ${job.location}
        </div>
        <div class="job-detail-item">
          <svg class="job-detail-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          ${job.salary || 'Not specified'}
        </div>
      </div>
      
      <p class="job-desc">${shortDesc}</p>
      
      <div class="job-footer">
        <span class="job-date">Posted on ${date}</span>
        <button class="btn btn-outline" onclick="alert('Apply functionality coming soon!')">Apply Now</button>
      </div>
    `;

    container.appendChild(jobCard);
  });
};

// ─── Fetch All Jobs ──────────────────────────────────────────────────────────
const fetchJobs = async () => {
  const container = document.getElementById('jobs-container');
  // Only attempt to fetch on jobs page where there's no search form handled actively by this script directly
  if (!container || window.location.pathname.includes('search.html')) return; 

  try {
    const response = await fetch(JOBS_API_URL);
    const data = await response.json();

    if (data.success) {
      renderJobs(data.data);
    } else {
      container.innerHTML = `<div class="error-msg">Failed to load jobs: ${data.message}</div>`;
    }
  } catch (error) {
    console.error('Error fetching jobs:', error);
    container.innerHTML = `<div class="error-msg">Network error while loading jobs. Please try again.</div>`;
  }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  
  // Expose renderJobs to window scope so search.js can use it
  window.renderJobs = renderJobs;
  
  if (window.location.pathname.endsWith('jobs.html') || window.location.pathname === '/') {
    fetchJobs();
  }
});
