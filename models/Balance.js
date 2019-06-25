const mongoose = require('mongoose');

const BalanceSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Types.ObjectId,
      ref: 'users'
    },
    value: {
      type: Number,
      default: 0
    }
  },
  { versionKey: false }
);

module.exports = Balance = mongoose.model('balance', BalanceSchema);
