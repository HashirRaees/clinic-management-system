const express = require('express');
const User = require('../models/User');
const RefreshToken = require('../models/RefreshToken');
const { generateToken, generateRefreshToken, verifyRefreshToken } = require('../utils/tokenUtils');
const auth = require('../middleware/auth');

// Manual validation helpers
function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateRegisterBody(body) {
  const errors = [];
  if (!body.name || typeof body.name !== 'string' || !body.name.trim()) {
    errors.push({ msg: 'Name is required', param: 'name' });
  }
  if (!body.email || !isValidEmail(body.email)) {
    errors.push({ msg: 'Valid email is required', param: 'email' });
  }
  if (!body.password || typeof body.password !== 'string' || body.password.length < 6) {
    errors.push({ msg: 'Password must be at least 6 characters', param: 'password' });
  } else {
    const pwd = body.password;
    const hasLower = /[a-z]/.test(pwd);
    const hasUpper = /[A-Z]/.test(pwd);
    const hasSpecial = /[^A-Za-z0-9]/.test(pwd);
    if (!hasLower) errors.push({ msg: 'Password must include at least one lowercase letter', param: 'password' });
    if (!hasUpper) errors.push({ msg: 'Password must include at least one uppercase letter', param: 'password' });
    if (!hasSpecial) errors.push({ msg: 'Password must include at least one special character', param: 'password' });
  }
  if (body.role && !['Admin', 'Doctor', 'Receptionist', 'Patient'].includes(body.role)) {
    errors.push({ msg: 'Invalid role', param: 'role' });
  }
  return errors;
}

function validateLoginBody(body) {
  const errors = [];
  if (!body.email || !isValidEmail(body.email)) {
    errors.push({ msg: 'Valid email is required', param: 'email' });
  }
  if (!body.password || typeof body.password !== 'string' || !body.password.length) {
    errors.push({ msg: 'Password is required', param: 'password' });
  }
  return errors;
}

const router = express.Router();

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', async (req, res) => {
  const errors = validateRegisterBody(req.body);
  if (errors.length) return res.status(400).json({ success: false, errors });
  try {
    const { name, email, password, role } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and password',
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User already exists with this email',
      });
    }

    // Create new user
    const user = await User.create({
      name,
      email,
      password,
      role: role || 'Patient',
    });

    // Generate token
    const token = generateToken(user._id, user.role);
    // Create refresh token and persist
    const refresh = generateRefreshToken(user._id);
    const expiresDays = parseInt(process.env.REFRESH_TOKEN_EXPIRE_DAYS, 10) || 30;
    const expiresAt = new Date(Date.now() + expiresDays * 24 * 60 * 60 * 1000);
    await RefreshToken.create({ userId: user._id, token: refresh, expiresAt });

    // Remove password from response
    user.password = undefined;

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      refreshToken: refresh,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error registering user',
      error: error.message,
    });
  }
});

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', async (req, res) => {
  const errors = validateLoginBody(req.body);
  if (errors.length) return res.status(400).json({ success: false, errors });
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password',
      });
    }

    // Check for user and get password field
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    // Generate token and refresh token
    const token = generateToken(user._id, user.role);
    const refresh = generateRefreshToken(user._id);
    const expiresDays = parseInt(process.env.REFRESH_TOKEN_EXPIRE_DAYS, 10) || 30;
    const expiresAt = new Date(Date.now() + expiresDays * 24 * 60 * 60 * 1000);
    await RefreshToken.create({ userId: user._id, token: refresh, expiresAt });

    // Remove password from response
    user.password = undefined;

    res.status(200).json({
      success: true,
      message: 'User logged in successfully',
      token,
      refreshToken: refresh,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error logging in user',
      error: error.message,
    });
  }
});

// @route   GET /api/auth/me
// @desc    Get current logged in user
// @access  Private
router.get('/me', auth, async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      user: req.user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user',
      error: error.message,
    });
  }
});

// @route POST /api/auth/refresh
// @desc  Rotate refresh token and return new access token
// @access Public
router.post('/refresh', async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(400).json({ success: false, message: 'Refresh token required' });

    // Verify JWT signature
    const payload = verifyRefreshToken(refreshToken);
    if (!payload) return res.status(401).json({ success: false, message: 'Invalid refresh token' });

    // Find stored token
    const stored = await RefreshToken.findOne({ token: refreshToken });
    if (!stored || stored.revoked) return res.status(401).json({ success: false, message: 'Refresh token revoked or not found' });
    if (stored.expiresAt < new Date()) return res.status(401).json({ success: false, message: 'Refresh token expired' });

    // Generate new tokens (rotate)
    const userId = payload.id || payload._id || payload.id;
    const user = await User.findById(userId);
    if (!user) return res.status(401).json({ success: false, message: 'User not found' });

    // Revoke old token
    stored.revoked = true;
    await stored.save();

    const newAccess = generateToken(user._id, user.role);
    const newRefresh = generateRefreshToken(user._id);
    const expiresDays = parseInt(process.env.REFRESH_TOKEN_EXPIRE_DAYS, 10) || 30;
    const expiresAt = new Date(Date.now() + expiresDays * 24 * 60 * 60 * 1000);
    await RefreshToken.create({ userId: user._id, token: newRefresh, expiresAt });

    res.status(200).json({ success: true, token: newAccess, refreshToken: newRefresh });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error refreshing token', error: err.message });
  }
});

// @route POST /api/auth/logout
// @desc  Revoke a refresh token
// @access Public
router.post('/logout', async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(400).json({ success: false, message: 'Refresh token required' });
    const stored = await RefreshToken.findOne({ token: refreshToken });
    if (stored) {
      stored.revoked = true;
      await stored.save();
    }
    res.status(200).json({ success: true, message: 'Logged out' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error logging out', error: err.message });
  }
});

module.exports = router;
