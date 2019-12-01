const { parentPort, workerData } = require("worker_threads");
const connectDB = require("../../config/db");
const Games = require("../../models/Games");
const User = require("../../models/User");
const socketIOClient = require("socket.io-client");

const socket = socketIOClient("http://localhost:4001");
const processPid = process.pid;

const autoexecByWorker = async (workerData, processPid) => {
  await connectDB();
  let gamesToRefresh = [];

  // const { gameCount, thread, bigShuttle } = workerData;

  const gameCount = workerData.gameCount;
  const thread = workerData.thread;
  const bigShuttle = workerData.load;

  bigShuttle.forEach(async shuttle => {
    const user = shuttle['user'];
    const game = shuttle['game'];
    let clickTime = shuttle['clickTime'];

    let reactorStuff = [
      "Dyatlov",
      "Andrew",
      "MaminSibiryak",
      "Paustovskiy",
      "BredPitt",
      "Semen",
      "Arkadiy",
      "Sveta",
      "Persefona",
      "Zara",
      "Bershka",
      "iPhonka",
      "ManInBlack"
    ];

    let lastClick = null;
    const singleGame = await Games.findById({ _id: game });
    const currentUser = await User.findById({ _id: user });
    if(singleGame){
      if (!singleGame.lastClick) {
        lastClick = 1574877398854;
      } else {
        lastClick = singleGame.lastClick;
      }

      function getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }

      if (currentUser.stuff == "yes") {
        nickValue = Math.floor(Math.random() * reactorStuff.length);
        currentUser.nick = reactorStuff[nickValue];
        clickTime = getRandomInt(2, 13);
      }

      const timeToClick = lastClick + clickTime * 1000;
      const currentDate = Date.now();

      if (singleGame.winner != currentUser.nick) {
        if (currentDate >= timeToClick) {
          // contribute
          try {
            if (singleGame.status == "opened") {
              const balance = currentUser.balance;
              const newValue = balance - singleGame.betSize;
              if (newValue > 0) {
                await Games.updateOne(
                  { _id: singleGame._id },
                  {
                    totalIncome: singleGame.totalIncome + singleGame.betSize,
                    currentPrice: singleGame.currentPrice + singleGame.singleStep,
                    winner: currentUser.nick,
                    lastClick: currentDate
                  }
                );
                const userContribution = singleGame.betSize;
                const userDiscount = (userContribution - singleGame.singleStep) / 4;
                const userOverallContribution = currentUser.contribution;
                const userOverallDiscount = currentUser.discount;
                const userOverallBalance = currentUser.balance;

                await User.updateOne(
                  { _id: currentUser._id },
                  {
                    contribution: userOverallContribution + userContribution,
                    discount: userOverallDiscount + userDiscount,
                    balance: userOverallBalance - userContribution
                  }
                );
                gamesToRefresh.push(singleGame);
                console.log('game '+singleGame.humanId+' for user ' + currentUser.nick + ' as gameCount ' + gameCount + ' and thread ' + thread +' is done at ' + currentDate);
                socket.emit("playgroundRefresh", gamesToRefresh);
              } else {
                console.log("user " + currentUser.nick + " is out of money");
              }
            } else {
              console.log("wrong game status to autoexec");
            }
          } catch (err) {
            console.error("some error with autoexec contrinute");
          }
        } 
      } else {
        // console.log("same user - hold turn");
      }

      if (gamesToRefresh.length > 0) {
        parentPort.postMessage({
          pid: processPid,
          gameCount,
          result: "done"
        });
        
        process.exit();
      }
    }
  });
};

autoexecByWorker(workerData, processPid);
