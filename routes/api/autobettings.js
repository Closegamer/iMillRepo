const express = require('express');
const router = express.Router();
const config = require('config');
const AutoBetting = require('../../models/AutoBetting');
const socketIOClient = require('socket.io-client');
const configClient = require('../../client/src/config.json');
const cron = require('node-cron');

console.log('AutoBetting control is here');

// autoexec
autoexec = async (user, game, clickTime) => {
  if (user == null && game == null && clickTime == null) {
    console.log('autoexec null params');

    // запуск автобеттинга без параметра
    let result = [];

    let allGames = await AutoBetting.find();

    for (var i = 0; i < allGames.length; i++) {
      let preUser = allGames[i].user;
      let preGame = allGames[i].game;
      let clickTime = allGames[i].time;

      let postUser = await User.findOne({ _id: preUser });
      let postGame = await Games.findOne({ _id: preGame });

      if (!postUser || !postGame) {
        console.log('autoexec has problems with user or game');
      } else {
        const shuttle = [postUser, postGame, clickTime];
        result.push(shuttle);
      }
    }

    console.log('autoexec has ' + result.length + ' games to click');

    if (result.length > 0) {
      cron.schedule('*/2 * * * * *', async () => {
        console.log('cron is running on server');
        const gamesToRefresh = [];

        for (var q = 0; q < result.length; q++) {
          const currentUser = result[q][0];
          const singleGame = result[q][1];
          const clickTime = result[q][2];
          const lastClick = singleGame.lastClick;
          const timeToClick = lastClick + clickTime * 1000;
          const currentDate = Date.now();

          console.log('singleGame.winner: ', singleGame.winner);
          console.log('currentUser.nick: ', currentUser.nick);
          if (
            currentDate >= timeToClick &&
            singleGame.winner != currentUser.nick
          ) {
            gamesToRefresh.push(singleGame);

            // contribute
            console.log('api autobetting contribute by autoexec ');

            try {
              const chosenGame = await Games.findOne({ _id: singleGame._id });

              if (chosenGame.status == 'opened') {
                const balance = await Balance.findOne({
                  user: currentUser._id
                });
                const value = balance.value;
                const newValue = value - chosenGame.betSize;

                if (newValue > 0) {
                  await Games.updateOne(
                    { _id: singleGame._id },
                    {
                      totalIncome: chosenGame.totalIncome + chosenGame.betSize,
                      currentPrice:
                        chosenGame.currentPrice + chosenGame.singleStep,
                      winner: currentUser.nick,
                      lastClick: currentDate
                    }
                  );

                  await Balance.updateOne(
                    { user: currentUser._id },
                    {
                      value: newValue
                    }
                  );

                  const userContribution =
                    chosenGame.betSize - chosenGame.singleStep;
                  const updatedUser = await User.findOne({
                    _id: currentUser._id
                  });
                  const userOverallContribution = updatedUser.contribution;

                  await User.updateOne(
                    { _id: currentUser._id },
                    { contribution: userOverallContribution + userContribution }
                  );
                } else {
                  console.log('user ' + currentUser.nick + ' is out of money');
                }
              } else {
                console.log('wrong game status to autoexec');
              }
            } catch (err) {
              console.error('some error with autoexe contrinute');
            }
          }
        }

        // дернуть сокет отсюда
        const socket = socketIOClient('http://localhost:4001');
        socket.emit('playgroundRefresh', gamesToRefresh);
        // console.log(gamesToRefresh);
        return;
      });
    } else {
      console.log('autoexec has no result');
    }
  }
};
// Routes
router.post('/', async (req, res) => {
  const user = req.body.user._id;

  try {
    let userAutobettingGames = await AutoBetting.find({ user });
    let gamePool = [];

    for (var i = 0; i < userAutobettingGames.length; i++) {
      gamePool.push(userAutobettingGames[i]);
    }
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
    console.log('route refresh');
    const games = req.body.games;
    const gameList = await Games.find({ status: 'opened' });
    let gamesToChange = [];

    gameList.forEach(element => {
      for (var i = 0; i < games.length; i++) {
        if (element.humanId === games[i].humanId) {
          gamesToChange.push(element);
        }
      }
    });
    res.json({ success: true, games: gamesToChange });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
