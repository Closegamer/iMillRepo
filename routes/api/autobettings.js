const express = require('express');
const router = express.Router();
const config = require('config');
const AutoBetting = require('../../models/AutoBetting');

console.log('AutoBetting control is here');

autobettingExec = async () => {
  // Сбор всех ир с автобеттингом

  let size = 2;
  const autobetsOrdered = [];
  let result = [];

  let autobettings = await AutoBetting.find();
  if (autobettings.length > 0) {
    autobettings.forEach(async record => {
      let userOfAutobetting = await User.findOne({ _id: record.user });
      let userOfAutobettingGame = await Games.findOne({ _id: record.game });
      if (!!userOfAutobettingGame) {
        result.push(userOfAutobetting, userOfAutobettingGame);
      }
    });
  }
  setTimeout(
    result => {
      if (result.length > 0) {
        console.log('autoexec has result');

        // Переформирование массива с результатами

        for (let i = 0; i < Math.ceil(result.length / size); i++) {
          autobetsOrdered[i] = result.slice(i * size, i * size + size);
        }

        // console.log('autoexec autobetsOrdered: ', autobetsOrdered);

        if (autobetsOrdered == []) return;

        if (autobetsOrdered.length > 0) {
          autobetsOrdered.forEach(async element => {
            const user = element[0];
            const singleGame = element[1];

            // contribute
            console.log('api autobetting contribute by autoexec ');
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
                      currentPrice:
                        chosenGame.currentPrice + chosenGame.singleStep,
                      winner: user.nick,
                      lastClick: lastClick
                    }
                  );

                  // const updatedGame = await Games.findById(singleGame);

                  await Balance.updateOne(
                    { user },
                    {
                      value: newValue
                    }
                  );

                  const userContribution =
                    chosenGame.betSize - chosenGame.singleStep;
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

          // дернуть сокет отсюда

          return autobetsOrdered;
        }
      } else {
        console.log('autobetting collection is empty');
      }
    },
    3000,
    result
  );
};

// первичный сбор данных по автобеттингу при загрузке playground и передача данных для выставления свитчей

updateAutobettings = async () => {
  try {
    let autobettings = await AutoBetting.find();
    if (autobettings.length > 0) {
      let result = [];

      autobettings.forEach(async record => {
        let userOfAutobetting = await User.findOne({ _id: record.user });
        let userOfAutobettingGame = await Games.findOne({ _id: record.game });
        if (!!userOfAutobettingGame) {
          result.push(userOfAutobetting, userOfAutobettingGame);
        } else {
          console.log('updateAutobettings tick-tack');
        }
      });
    }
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
    const game = req.body.game;
    const gameList = await Games.find({ status: 'opened' });
    let gameToChange = [];

    gameList.forEach(element => {
      if (element.humanId === game.humanId) {
        gameToChange = element;
      }
    });
    res.json({ success: true, game: gameToChange });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
