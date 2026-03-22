// routes/auth.js
// Authentication routes definition

const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');

// Clean syntax for mapping routes to controllers
router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;
