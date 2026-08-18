const mongoose = require("mongoose");

const AutoBettingSchema = new mongoose.Schema(
  {
    user: {
      type: String,
      required: true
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

module.exports = AutoBetting = mongoose.model("autobetting", AutoBettingSchema);
