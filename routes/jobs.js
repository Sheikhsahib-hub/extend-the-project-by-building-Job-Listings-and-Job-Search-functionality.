// routes/jobs.js
// Job matching and creation routes definition

const express = require('express');
const router = express.Router();
const { createJob, getJobs, searchJobs } = require('../controllers/jobController');
const { protect } = require('../middleware/authMiddleware');

// Define API routes
router.get('/', getJobs);                    // Public: Get all jobs
router.get('/search', searchJobs);           // Public: Search and filter jobs
router.post('/', protect, createJob);        // Private: Create a new job (must be logged in)

module.exports = router;
