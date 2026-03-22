// controllers/jobController.js
// Core logic for Job listing and search

const Job = require('../models/Job');

/**
 * @desc    Create a new job
 * @route   POST /api/jobs
 * @access  Private
 */
const createJob = async (req, res) => {
  try {
    // Add the user ID from the protected route middleware to the request body
    const jobData = { ...req.body, postedBy: req.user._id };
    
    const job = await Job.create(jobData);
    res.status(201).json({ success: true, data: job });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Get all jobs
 * @route   GET /api/jobs
 * @access  Public
 */
const getJobs = async (req, res) => {
  try {
    // Return all jobs, sorted by newest first
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: jobs.length, data: jobs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Search jobs with filters (keyword, location, jobType)
 * @route   GET /api/jobs/search
 * @access  Public
 */
const searchJobs = async (req, res) => {
  try {
    const { keyword, location, jobType } = req.query;
    let query = {};

    // 1. Partial match for keyword in title OR description (case-insensitive regex)
    if (keyword) {
      query.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } }
      ];
    }

    // 2. Exact match (or regex match) for location
    if (location && location.trim() !== '') {
      query.location = { $regex: location, $options: 'i' };
    }

    // 3. Exact match for jobType
    if (jobType && jobType.trim() !== '') {
      query.jobType = jobType;
    }

    const jobs = await Job.find(query).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: jobs.length, data: jobs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createJob,
  getJobs,
  searchJobs,
};
