const mongoose = require('mongoose');

const GamesSchema = new mongoose.Schema(
  {
    uuid: {
      type: String,
      required: true,
      unique: true
    },
    humanId: {
      type: Number,
      required: true
    },
    marketPrice: {
      type: Number,
      required: true
    },
    currentPrice: {
      type: Number,
      required: true
    },
    totalIncome: {
      type: Number
    },
    status: {
      type: String,
      required: true
    },
    caption: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    duration: {
      type: Number,
      required: true
    },
    autoBetting: {
      type: Boolean,
      required: true
    }
  },
  { versionKey: false }
);

module.exports = Games = mongoose.model('games', GamesSchema);
