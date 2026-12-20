// Auth logic kept separate from Express so its easy to unit test
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const SALT_ROUNDS = 10;

// Makes the same password produce a different hash each time
function hashPassword(plain) {
  return bcrypt.hash(plain, SALT_ROUNDS);
}

// Compare a login attempt with the stored hash
function verifyPassword(plain, hash) {
  return bcrypt.compare(plain, hash);
}

// Create a signed JWT carrying the user id and role
function signToken(user, secret = process.env.JWT_SECRET, expiresIn = '1h') {
  return jwt.sign({ sub: String(user._id), role: user.role }, secret, { expiresIn });
}

// Raises an error if the token is invalid or expired
function verifyToken(token, secret = process.env.JWT_SECRET) {
  return jwt.verify(token, secret);
}

module.exports = { hashPassword, verifyPassword, signToken, verifyToken };