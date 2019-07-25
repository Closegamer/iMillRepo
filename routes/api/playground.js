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
    let games = await Games.find().select('-totalIncome');
    if (games.length < 1) {
      return res.status(400).json({
        success: false,
        error: 'No games in collection'
      });
    }

    res.json({ success: true, playground: games });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route    POST api/playground/contribute
// @desc     Contributing a game
// @access   Public

router.post('/contribute', async (req, res) => {
  console.log('api playground contribute ');
  const targetGame = req.body.singleGame;

  try {
    const chosenGame = await Games.findOne({ humanId: targetGame.humanId });
    console.log('chosenGame: ', chosenGame.humanId);
    console.log('currentPrice: ', chosenGame.currentPrice);
    console.log('totalIncome: ', chosenGame.totalIncome);
    console.log('betSize: ', chosenGame.betSize);
    console.log('singleStep: ', chosenGame.singleStep);
    if (chosenGame.status == 'opened') {
      await Games.updateOne(
        { humanId: chosenGame.humanId },
        {
          totalIncome: chosenGame.totalIncome + chosenGame.betSize,
          currentPrice: chosenGame.currentPrice + chosenGame.singleStep
        }
      );

      const updatedGame = await Games.findOne({ humanId: chosenGame.humanId });

      res.json({ success: true, updatedGame: updatedGame });
    } else {
      res.json({ success: false, updatedGame: updatedGame });
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
