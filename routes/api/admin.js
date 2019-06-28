const express = require('express');
const router = express.Router();
const config = require('config');

const Games = require('../../models/Games');
const Users = require('../../models/User');

// @route    POST api/games
// @desc     Create new game
// @access   Public
router.post('/games/create', async (req, res) => {
  console.log('api admin games create');
  const {
    humanId,
    marketPrice,
    currentPrice,
    totalIncome,
    status,
    duration,
    caption,
    description,
    autoBetting
  } = req.body;

  try {
    let game = await Games.findOne({ humanId });
    if (game) {
      return res.status(400).json({
        success: false,
        error: 'Game with this HumanId already exists'
      });
    }

    humanId = '12334534';
    marketPrice = 30000;
    currentPrice = 50;
    totalIncome = 5000000;
    status = 'active';
    duration = 30;
    caption = 'Соковыжималка';
    description = 'Очень здоровская соковыжималска';
    autoBetting = false;

    game = new Games({
      humanId,
      marketPrice,
      currentPrice,
      totalIncome,
      status,
      duration,
      caption,
      description,
      autoBetting
    });

    await game.save();

    res.json({ success: true, game: humanId });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route    GET api/admin/games/list
// @desc     Game list
// @access   Public
router.get('/games/list', async (req, res) => {
  try {
    let games = await Games.find();
    if (games.length < 1) {
      return res.status(400).json({
        success: false,
        error: 'No games in collection'
      });
    }

    res.json({ success: true, games: games });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route    GET api/admin/users/list
// @desc     Users list
// @access   Public
router.get('/users/list', async (req, res) => {
  try {
    let users = await Users.find().populate('balance', ['value']);
    if (users.length < 1) {
      return res.status(400).json({
        success: false,
        error: 'No users in collection'
      });
    }

    res.json({ success: true, users: users });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
