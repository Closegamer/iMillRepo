const express = require('express');
const router = express.Router();
const config = require('config');

const AutoBetting = require('../../models/AutoBetting');

console.log('AutoBetting control is here');

// Initial autobetting grab

autobettingExec = result => {
  let size = 4;
  const autobetsOrdered = [];

  for (let i = 0; i < Math.ceil(result.length / size); i++) {
    autobetsOrdered[i] = result.slice(i * size, i * size + size);
  }

  console.log('autobetsOrdered: ', autobetsOrdered);

  autobetsOrdered.forEach(element => {
    let shuttle = [element[0], element[1]];

    // вызов сокета
  });
};

updateAutobettings = async () => {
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
          autobettingExec(result);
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

updateAutobettings();

// Routes
router.post('/', async (req, res) => {
  const user = req.body.user._id;

  try {
    let userAutobettingGames = await AutoBetting.find({ user });
    let gamePool = [];

    for (var i = 0; i < userAutobettingGames.length; i++) {
      gamePool.push(userAutobettingGames[i]);
    }

    updateAutobettings();

    res.json({ success: true, games: gamePool });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

router.post('/get-timers', async (req, res) => {
  try {
    let status = req.body.status;
    let allGames = await Games.find({ status });
    let timers = [];
    let timerUpdated = null;

    for (var i = 0; i < allGames.length; i++) {
      if (allGames[i].lastClick) {
        timerUpdated = (Date.now() - allGames[i].lastClick) / 1000;
        timers.push({ game: allGames[i]._id, timer: timerUpdated });
      }
    }
    // console.log('timers', timers);
    res.json({ success: true, timers: timers });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
