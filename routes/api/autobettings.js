const express = require('express');
const router = express.Router();
const config = require('config');
const AutoBetting = require('../../models/AutoBetting');
const socketIOClient = require('socket.io-client');
const configClient = require('../../client/src/config.json');

console.log('AutoBetting control is here');

// autoexec
autoexec = async (user, game, clickTime) => {
  if (user == null && game == null && clickTime == null) {
    console.log('autoexec null params');

autobettingExec = async result => {
  let size = 2;
  const autobetsOrdered = [];

  for (let i = 0; i < Math.ceil(result.length / size); i++) {
    autobetsOrdered[i] = result.slice(i * size, i * size + size);
  }

  // console.log('autobetsOrdered: ', autobetsOrdered);

  if (autobetsOrdered == []) return;

  function getRandomArbitary(min, max) {
    return Math.random() * (max - min) + min;
  }

  autobetsOrdered => {
    autobetsOrdered.forEach(async element => {
      const user = element[0];
      const singleGame = element[1];

      // contribute
      console.log('api autobetting contribute ');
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
            const updatedUser = await User.findOne({ _id: user._id });
            const userOverallContribution = updatedUser.contribution;

            await User.updateOne(
              { _id: user._id },
              { contribution: userOverallContribution + userContribution }
            );
          } else {
            console.log('no money');
          }
        } else {
          console.log('bad end');
        }
      } catch (err) {
        console.error('some error');
      }
    });
  };
};

updateAutobettings = async () => {
  console.log('get updateAutobettings function');
  try {
    let autobettings = await AutoBetting.find();
    if (autobettings.length > 0) {
      let result = [];

      autobettings.forEach(async record => {
        let userOfAutobetting = await User.findOne({ _id: record.user });
        let userOfAutobettingGame = await Games.findOne({ _id: record.game });
        // console.log('userOfAutobettingGame: ', userOfAutobettingGame);
        if (!!userOfAutobettingGame) {
          let game = userOfAutobettingGame;

          result.push(userOfAutobetting, game);
        } else {
          console.log('tick-tack');
        }
      });

      const intervalAutobet = null;

      if (result.length > 0) {
        intervalAutobet = setTInterval(
          result => {
            // console.log('result: ', result);
            autobettingExec(result);
          },
          10000,
          result
        );
      } else {
        clearInterval(intervalAutobet);
        console.log('no autobetting games');
      }
    }

      // дернуть сокет отсюда
      const socket = socketIOClient('http://localhost:4001');
      socket.emit('playgroundRefresh', gamesToRefresh);
      // console.log(gamesToRefresh);
      return;
    } else {
      console.log('autoexec has no result');
    }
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

router.post('/refresh-game', async (req, res) => {
  try {
    const autobettingList = req.body.autobettingList;
    const gameList = await Games.find({ status: 'opened' });
    let gamePool = [];

    autobettingList.forEach(element => {
      for (var i = 0; i < gameList.length; i++) {
        if (element.game === gameList[i].id) {
          gamePool.push(gameList[i]);
        }
      }
    });

    res.json({ success: true, games: gamePool });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
