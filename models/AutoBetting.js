const mongoose = require('mongoose');

const AutoBettingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Types.ObjectId,
      ref: 'users'
    },
    game: {
      type: mongoose.Types.ObjectId,
      ref: 'games'
    }
  },
  { versionKey: false }
);

module.exports = AutoBetting = mongoose.model('autobetting', AutoBettingSchema);
