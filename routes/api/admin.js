const express = require('express');
const router = express.Router();
const config = require('config');

const Games = require('../../models/Games');
const Users = require('../../models/User');

// @route    POST api/admin/games/create
// @desc     Create new game
// @access   Public
router.post('/games/create', async (req, res) => {
  console.log('api admin games create');
  console.log(req);

  let {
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
    let game = await Games.findOne({ humanId: humanId });
    if (game) {
      return res.status(400).json({
        success: false,
        error: 'Game with this HumanId already exists'
      });
    }

    let humanId = '000';
    let currentPrice = 0;
    let totalIncome = 0;
    let status = 'active';
    let autoBetting = false;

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

    res.json({ success: true, game: game });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route    GET api/admin/games/create/:humanId
// @desc     Load game
// @access   Public
router.get('/games/create/:humanId', async (req, res) => {
  try {
    let humId = req.params.humanId;
    console.log(humId);
    let game = await Games.findOne({ humanId: humId });
    if (!game) {
      return res.status(400).json({
        success: false,
        error: 'No game found'
      });
    }

    res.json({ success: true, loadedGame: game });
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
