const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  nick: {
    type: String,
    required: true
  },
  role: {
    type: String,
    required: true
  },
  balance: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'balance'
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = User = mongoose.model('user', UserSchema);
