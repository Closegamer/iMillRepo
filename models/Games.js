const mongoose = require('mongoose');

const GamesSchema = new mongoose.Schema(
  {
    humanId: {
      type: String,
      required: false
    },
    marketPrice: {
      type: Number,
      required: false
    },
    currentPrice: {
      type: Number,
      required: false
    },
    totalIncome: {
      type: Number
    },
    status: {
      type: String,
      required: false
    },
    caption: {
      type: String,
      required: false
    },
    description: {
      type: String,
      required: false
    },
    duration: {
      type: String,
      required: false
    },
    autoBetting: {
      type: String,
      required: false
    },
    linkToBigPicture: {
      type: String,
      required: false
    },
    linkToSmallPicture: {
      type: String,
      required: false
    }
  },
  { versionKey: false }
);

module.exports = Games = mongoose.model('games', GamesSchema);
