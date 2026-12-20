// User model
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    // Makes sure the password is hashed before saving to the database
    passwordHash: { type: String, required: true },
    // New accounts are always members, librarians are created by an admin
    role: { type: String, enum: ['member', 'librarian'], default: 'member' },
  },
  { timestamps: true }
);

// Never leak the hash when a user is sent as JSON
userSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret.passwordHash;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('User', userSchema);