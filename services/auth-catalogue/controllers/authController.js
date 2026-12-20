// Controller handles the HTTP request and response
const User = require('../models/User');
const authService = require('../services/authService');

async function register(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password || password.length < 8) {
    return res.status(400).json({ error: 'Name, email and a password of 8+ characters are required' });
  }

  try {
    if (await User.findOne({ email: email.toLowerCase() })) {
      return res.status(409).json({ error: 'Email already registered' });
    }
    const passwordHash = await authService.hashPassword(password);
    const user = await User.create({ name, email, passwordHash });
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: 'Registration failed' });
  }
}

async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    const user = await User.findOne({ email: email.toLowerCase() });
    // Same message for wrong email/password so attackers can't tell which
    if (!user || !(await authService.verifyPassword(password, user.passwordHash))) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    res.json({ token: authService.signToken(user), user });
  } catch (err) {
    res.status(500).json({ error: 'Login failed' });
  }
}

// Returns the logged in user
async function me(req, res) {
  const user = await User.findById(req.user.sub);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
}

module.exports = { register, login, me };