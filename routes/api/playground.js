const express = require('express');
const router = express.Router();
const config = require('config');

const Games = require('../../models/Games');
const Balance = require('../../models/Balance');
const User = require('../../models/User');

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
  const targetGame = req.body;
  const { singleGame, user } = req.body;
  const lastClick = Date.now();

  try {
    const chosenGame = await Games.findById(singleGame);

    if (chosenGame.status == 'opened') {
      const balance = await Balance.findOne({ user });
      const value = balance.value;
      const newValue = value - chosenGame.betSize;
      if (newValue > 0) {
        await Games.updateOne(
          { _id: singleGame },
          {
            totalIncome: chosenGame.totalIncome + chosenGame.betSize,
            currentPrice: chosenGame.currentPrice + chosenGame.singleStep,
            winner: user.nick,
            lastClick: lastClick
          }
        );

        const updatedGame = await Games.findById(singleGame);

        await Balance.updateOne(
          { user },
          {
            value: newValue
          }
        );

        const userContribution = chosenGame.betSize - chosenGame.singleStep;
        console.log('userContribution: ', userContribution);

        const updatedUser = await User.findOne({ _id: user._id });
        console.log('userOverallContribution: ', updatedUser);

        const userOverallContribution = updatedUser.contribution;
        console.log('userOverallContribution: ', userOverallContribution);

        await User.updateOne(
          { _id: user._id },
          { contribution: userOverallContribution + userContribution }
        );

        res.json({ success: true, updatedGame, balance: newValue });
      } else {
        res.status(401).json({ error: 'No money' });
      }
    } else {
      res.json({ success: false, updatedGame });
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
