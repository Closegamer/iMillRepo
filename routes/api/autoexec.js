const connectDB = require("../../config/db");
const Games = require("../../models/Games");
const User = require("../../models/User");
const AutoBetting = require("../../models/AutoBetting");
const socketIOClient = require("socket.io-client");
const os = require("os");
const socket = socketIOClient("http://localhost:4001");
const processPid = process.pid;
const request = require("request");
const threadCount = os.cpus().length;
const mongoose = require("mongoose");
mongoose.Promise = Promise;

const {
  Worker,
  isMainThread,
  parentPort,
  workerData
} = require("worker_threads");
// const allGames = await AutoBetting.find();

const autoexec = async () => {
  // console.log("autoexec - threadCount: ", threadCount);

  if (isMainThread) {
    // This code is executed in the main thread and not in the worker.
    console.log("MAIN THREAD");
    const allGames = await AutoBetting.find();
    const allGamesCnt = allGames.length;

    var start = 0;
    var range = allGamesCnt / threadCount;

    // Create the worker.

    var bigShuttle = [];

    console.log("allGamesCnt: ", allGamesCnt);
    console.log("threadCount: ", threadCount);
    console.log("range: ", range);

    for (var i = 0; i < threadCount - 3; i++) {
      console.log("thread: ", i);
      console.log("start: ", start);
      bigShuttle = [];
      for (var q = start; q < allGamesCnt; q++) {
        if (allGames[q] && bigShuttle.length < range) {
          // console.log("push: ", q);
          bigShuttle.push({
            user: allGames[q]["user"],
            game: allGames[q]["game"],
            clickTime: allGames[q]["clickTime"]
          });
        }
      }

      // console.log("bigShuttle before worker: ", bigShuttle);
      const worker = new Worker(__filename, {
        workerData: { number: i, load: bigShuttle }
      });

      // Listen for messages from the worker and print them.
      worker.on("exit", () => {
        console.log("process exited");
      });
      worker.on("message", msg => {
        console.log("gamesToRefresh: ", msg.gamesToRefresh);
        console.log("result: ", msg.result);

        const gtr = msg.gamesToRefresh;

        if (gtr.length > 0) {
          console.log("refreshing games...");
          socket.emit("playgroundRefresh", gtr);
        }
      });

      start = start + range;
    }
  } else {
    // console.log("WORKER THREAD");
    // console.log("WORKER THREAD number: ", workerData.number);
    const landedShuttle = workerData.load;
    // console.log("WORKER THREAD landedShuttle", landedShuttle);
    let gamesToRefresh = [];

    for (var w = 0; w < landedShuttle.length; w++) {
      const user = landedShuttle[w]["user"];
      const game = landedShuttle[w]["game"];
      let clickTime = landedShuttle[w]["clickTime"];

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
      // console.log("before promise");

      const findGame = async game => {
        try {
          return await Games.findOne({ _id: game });
        } catch (error) {
          console.log(e);
        }
      };

      const singleGame = findGame(game);

      const findUser = async user => {
        try {
          return await User.findOne({ _id: user });
        } catch (error) {
          console.log(e);
        }
      };

      const currentUser = findUser(user);

      console.log("sg: ", singleGame);
      console.log("cu: ", currentUser);

      // if (singleGame) {
      //   if (!singleGame.lastClick) {
      //     lastClick = 1574877398854;
      //   } else {
      //     lastClick = singleGame.lastClick;
      //   }

      //   function getRandomInt(min, max) {
      //     return Math.floor(Math.random() * (max - min + 1)) + min;
      //   }

      //   if (currentUser.stuff == "yes") {
      //     nickValue = Math.floor(Math.random() * reactorStuff.length);
      //     currentUser.nick = reactorStuff[nickValue];
      //     clickTime = getRandomInt(2, 13);
      //   }

      //   const timeToClick = lastClick + clickTime * 1000;
      //   const currentDate = Date.now();

      //   if (singleGame.winner != currentUser.nick) {
      //     if (currentDate >= timeToClick) {
      //       // contribute
      //       try {
      //         if (singleGame.status == "opened") {
      //           const balance = currentUser.balance;
      //           const newValue = balance - singleGame.betSize;
      //           if (newValue > 0) {
      //             await Games.updateOne(
      //               { _id: singleGame._id },
      //               {
      //                 totalIncome: singleGame.totalIncome + singleGame.betSize,
      //                 currentPrice:
      //                   singleGame.currentPrice + singleGame.singleStep,
      //                 winner: currentUser.nick,
      //                 lastClick: currentDate
      //               }
      //             );
      //             const userContribution = singleGame.betSize;
      //             const userDiscount =
      //               (userContribution - singleGame.singleStep) / 4;
      //             const userOverallContribution = currentUser.contribution;
      //             const userOverallDiscount = currentUser.discount;
      //             const userOverallBalance = currentUser.balance;

      //             await User.updateOne(
      //               { _id: currentUser._id },
      //               {
      //                 contribution: userOverallContribution + userContribution,
      //                 discount: userOverallDiscount + userDiscount,
      //                 balance: userOverallBalance - userContribution
      //               }
      //             );
      //             gamesToRefresh.push(singleGame);
      //             console.log("game " + singleGame.humanId + " done");
      //           } else {
      //             console.log("user " + currentUser.nick + " is out of money");
      //           }
      //         } else {
      //           console.log("wrong game status to autoexec");
      //         }
      //       } catch (err) {
      //         console.error("some error with autoexec contrinute");
      //       }
      //     }
      //   } else {
      //     console.log("same user - hold turn");
      //   }
      // }
    }

    parentPort.postMessage({
      gamesToRefresh,
      result: "done"
    });

    process.exit();
  }
};

setInterval(async () => {
  // const allGames = await AutoBetting.find();
  autoexec();
}, 5000);

module.exports = autoexec;
