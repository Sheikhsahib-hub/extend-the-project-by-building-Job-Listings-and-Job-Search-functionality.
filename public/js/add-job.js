// public/js/add-job.js
// Handles the Add Job form submission

document.addEventListener('DOMContentLoaded', () => {
  const addJobForm = document.getElementById('add-job-form');
  const API_URL = '/api/jobs';

  if (addJobForm) {
    // Check if logged in, redirect if not
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = 'login.html';
      return;
    }

    addJobForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const btn = document.getElementById('submit-btn');
      const errorMsg = document.getElementById('error-message');
      const successMsg = document.getElementById('success-message');
      
      // Hide messages
      errorMsg.classList.add('hidden');
      successMsg.classList.add('hidden');
      
      // Get values
      const title = document.getElementById('title').value;
      const company = document.getElementById('company').value;
      const location = document.getElementById('location').value;
      const salary = document.getElementById('salary').value;
      const jobType = document.getElementById('job-type').value;
      const description = document.getElementById('description').value;

      // Loading state
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner"></span> Posting...';

      try {
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` // Provide JWT token
          },
          body: JSON.stringify({
            title,
            company,
            location,
            salary,
            jobType,
            description
          })
        });

        const data = await response.json();

        if (data.success) {
          // Success
          successMsg.textContent = 'Job posted successfully! Redirecting to jobs page...';
          successMsg.classList.remove('hidden');
          addJobForm.reset();
          
          setTimeout(() => {
            window.location.href = 'jobs.html';
          }, 2000);
        } else {
          // Error 
          errorMsg.textContent = data.message || 'Failed to post job';
          errorMsg.classList.remove('hidden');
          
          // Clear token and redirect if unauthorized
          if (response.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            setTimeout(() => { window.location.href = 'login.html'; }, 2000);
          }
        }
      } catch (error) {
        console.error('Error posting job:', error);
        errorMsg.textContent = 'Network error. Please try again later.';
        errorMsg.classList.remove('hidden');
      } finally {
        if (!successMsg.classList.contains('hidden')) {
          // If success, keep button disabled while redirecting
        } else {
          btn.disabled = false;
          btn.textContent = 'Post Job Listing';
        }
      }
    });
  }
});
