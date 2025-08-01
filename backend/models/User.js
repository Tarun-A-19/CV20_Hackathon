const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true, match: [/.+\@.+\..+/, 'Please fill a valid email address'] },
  password: { type: String, required: true },
  phone: { type: String },
  address: { type: String },
  dob: { type: Date },
  rewardPoints: { // Add this field
    type: Number,
    default: 0,
  },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', UserSchema);