const express = require('express');
const router = express.Router();
const config = require('config');

const AutoBetting = require('../../models/AutoBetting');

console.log('AutoBetting control is here');

// Initial autobetting grab

initialAutobettings = async () => {
  try {
    let autobettings = await AutoBetting.find();
    if (autobettings.length < 1) {
      return res.status(400).json({
        success: false,
        error: 'No autobettings in collection'
      });
    } else {
      let result = [];

      autobettings.forEach(async record => {
        let userOfAutobetting = await User.findOne({ _id: record.user });
        let userOfAutobettingGame = await Games.findOne({ _id: record.game });
        // console.log('userOfAutobettingGame: ', userOfAutobettingGame);
        if (!!userOfAutobettingGame) {
          let gameHumanId = userOfAutobettingGame.humanId;
          let gameDuration = userOfAutobettingGame.duration;
          let gameTimer = userOfAutobettingGame.timer;
          result.push(
            userOfAutobetting.nick,
            gameHumanId,
            gameDuration,
            gameTimer
          );
        } else {
          console.log('Wrong game');
        }
      });
      setTimeout(
        result => {
          console.log('result: ', result);
        },
        3000,
        result
      );
    }

    // console.log('initialAutobettings: ' + autobettings);
  } catch (err) {
    console.error(err.message);
  }
};

initialAutobettings();

// Routes
router.post('/', async (req, res) => {
  // const game = req.body.game._id;
  const user = req.body.user._id;
  // console.log('server: game: ', game);
  // console.log('server:user: ', user);

  try {
    let userAutobettingGames = await AutoBetting.find({ user });
    let gamePool = [];
    // console.log('userAutobettingGames: ', userAutobettingGames);
    // if (userAutobettingGames.length < 1) {
    //   return res.status(400).json({
    //     success: false,
    //     error: 'No game found in autobettings collection for this user'
    //   });
    // }
    // console.log('userAutobettingGames: ', userAutobettingGames);
    // console.log('game: ', game);
    for (var i = 0; i < userAutobettingGames.length; i++) {
      gamePool.push(userAutobettingGames[i]);
    }
    // console.log('gamePool: ', gamePool);
    res.json({ success: true, games: gamePool });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
