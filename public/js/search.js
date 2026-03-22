// public/js/search.js
// Handles Search Form logic and makes queries to the backend

const SEARCH_API_URL = '/api/jobs/search';

document.addEventListener('DOMContentLoaded', () => {
  const searchForm = document.getElementById('search-form');
  const resultsInfo = document.getElementById('results-info');
  const jobsContainer = document.getElementById('jobs-container');

  if (searchForm) {
    searchForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const keyword = document.getElementById('keyword').value.trim();
      const location = document.getElementById('location').value.trim();
      const jobType = document.getElementById('job-type').value;

      // Show loading
      jobsContainer.innerHTML = `
        <div class="loading-state">
          <div class="large-spinner"></div>
          <p>Searching for jobs...</p>
        </div>
      `;
      resultsInfo.classList.add('hidden');

      // Build query string dynamically based on provided inputs
      const queryParams = new URLSearchParams();
      if (keyword) queryParams.append('keyword', keyword);
      if (location) queryParams.append('location', location);
      if (jobType) queryParams.append('jobType', jobType);

      try {
        const response = await fetch(`${SEARCH_API_URL}?${queryParams.toString()}`);
        const data = await response.json();

        if (data.success) {
          // Use the renderJobs function from jobs.js
          if (typeof window.renderJobs === 'function') {
            window.renderJobs(data.data, 'jobs-container');
            
            // Update results info text
            resultsInfo.textContent = `Found ${data.count} job${data.count === 1 ? '' : 's'}`;
            resultsInfo.classList.remove('hidden');
          } else {
            console.error('renderJobs function not found globally');
          }
        } else {
          jobsContainer.innerHTML = `<div class="error-msg">Search failed: ${data.message}</div>`;
        }
      } catch (error) {
        console.error('Error searching jobs:', error);
        jobsContainer.innerHTML = `<div class="error-msg">Network error during search. Please try again.</div>`;
      }
    });

    // Optionally: trigger empty search on page load to show all jobs initially on the search page
    searchForm.dispatchEvent(new Event('submit'));
  }
});
