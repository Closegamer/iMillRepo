const express = require('express');
const router = express.Router();
const config = require('config');

const Games = require('../../models/Games');

// @route    POST api/games
// @desc     Create new game
// @access   Public
router.post('/game-create', [], async (req, res) => {
  const {
    humanId,
    marketPrice,
    currentPrice,
    status,
    duration,
    autoBetting
  } = req.body;

  try {
    let game = await Games.findOne({ humanId });
    if (game) {
      return res
        .status(400)
        .json({ success: false, error: 'HumanId already exists' });
    }

    let humanId = '234534';
    let marketPrice = 30000;
    let currentPrice = 50;
    let status = 'active';
    let duration = 30;
    let autoBetting = false;

    game = new Games({
      humanId,
      marketPrice,
      currentPrice,
      status,
      duration,
      autoBetting
    });

    await game.save();

    res.json({ success: true, game: humanId });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
