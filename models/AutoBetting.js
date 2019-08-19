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
    },
    time: {
      type: Number,
      required: true
    }
  },
  { versionKey: false }
);

module.exports = AutoBetting = mongoose.model('autobetting', AutoBettingSchema);
