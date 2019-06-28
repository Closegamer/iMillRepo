const express = require('express');
const router = express.Router();
const config = require('config');

const Games = require('../../models/Games');
const Users = require('../../models/User');

// @route    GET api/playground
// @desc     Game list for playground
// @access   Public
router.get('/', async (req, res) => {
  try {
    let games = await Games.find();
    if (games.length < 1) {
      return res.status(400).json({
        success: false,
        error: 'No games in collection'
      });
    }

    console.log(games);
    res.json({ success: true, playground: games });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
