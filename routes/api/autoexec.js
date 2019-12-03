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

// Connect Database
const dbConnect = async () => {
  await connectDB();
};

dbConnect();

let currentDate = Date.now();

const autoexec = async () => {
  // console.log("autoexec - threadCount: ", threadCount);

  if (isMainThread) {
    // This code is executed in the main thread and not in the worker.
    console.log("MAIN THREAD");
    console.log("threadCount: ", threadCount);

    // выемка из базы
    const allAutobettings = await AutoBetting.find();
    const allGames = await Games.find();

    const allAutobettingsCnt = allAutobettings.length;
    const allGamesCnt = allGames.length;
    let toProcessing = [];

    for (var ag = 0; ag < allGamesCnt; ag++) {
      for (var g = 0; g < allAutobettingsCnt; g++) {
        if (allAutobettings[g]["game"] == allGames[ag]["_id"]) {
          if (allGames[ag]["status"] == "opened") {
            console.log("pretender found");
            if (
              allAutobettings[g]["clickTime"] * 1000 +
                allGames[ag]["lastClick"] <
              currentDate
            ) {
              console.log("its time to click");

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

              function getRandomInt(min, max) {
                return Math.floor(Math.random() * (max - min + 1)) + min;
              }

              const userId = allAutobettings[g]["user"];
              const currentUser = await User.findById(userId);

              let currentUserNick = currentUser["nick"];

              if (currentUser["stuff"] == "yes") {
                nickValue = Math.floor(Math.random() * reactorStuff.length);
                currentUserNick = reactorStuff[nickValue];
              }

              console.log('allGames[ag]["winner"]: ', allGames[ag]["winner"]);
              console.log("currentUserNick: ", currentUserNick);

              if (allGames[ag]["winner"] != currentUserNick) {
                const balance = currentUser["balance"];
                const newValue = balance - allGames[ag]["betSize"];
                if (newValue > 0) {
                  let shuttle = [];
                  shuttle = [allGames[ag], currentUser];
                  toProcessing.push(shuttle);
                } else {
                  console.log("not enough money for autobetting");
                }
              } else {
                console.log("same user - hold turn");
              }
            } else {
              console.log("its not the time yet");
            }
          } else {
            console.log("wrong game status");
          }
        }
      }
    }

    console.log("games are ready for processing: ", toProcessing.length);
    // console.log("games are ready for processing: ", toProcessing);

    // Create the worker.

    var bigShuttle = [];
    var start = 0;
    var range = toProcessing.length / threadCount;

    // распределние по ядрам
    for (var i = 0; i < threadCount; i++) {
      console.log("thread: ", i);
      console.log("start: ", start);
      console.log("range: ", range);
      console.log("allAutobettingsCnt: ", allAutobettingsCnt);
      console.log("toProcessing.length: ", toProcessing.length);
      bigShuttle = [];
      testShuttle = [];
      for (var q = start; q < start + range; q++) {
        if (toProcessing[q] && bigShuttle.length < range) {
          testShuttle.push(q);
          bigShuttle.push({
            user: toProcessing[q][1],
            game: toProcessing[q][0]
          });
        }
      }

      console.log("testShuttle before worker: ", testShuttle);
      // console.log("bigShuttle before worker: ", bigShuttle);
      const worker = new Worker(__filename, {
        workerData: { number: i, load: bigShuttle }
      });

      // Listen for messages from the worker and print them.
      worker.on("exit", () => {
        console.log("process exited");
      });

      worker.on("message", msg => {
        // console.log("gamesToRefresh: ", msg.gamesToRefresh);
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
    console.log("WORKER THREAD number: ", workerData.number);
    let gamesToRefresh = [];
    const landedShuttle = [].slice.call(workerData.load);
    if (landedShuttle.length > 0) {
      for (var w = 0; w < landedShuttle.length; w++) {
        const userPre = landedShuttle[w]["user"];
        const currentUser = userPre["_doc"];
        // console.log("WORKER: currentUser: ", currentUser.email);

        const gamePre = landedShuttle[w]["game"];
        const singleGame = gamePre["_doc"];
        // console.log("WORKER: singleGame: ", singleGame.humanId);

        // contribute
        Games.updateOne(
          { humanId: singleGame.humanId },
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

        User.updateOne(
          { email: currentUser.email },
          {
            contribution: userOverallContribution + userContribution,
            discount: userOverallDiscount + userDiscount,
            balance: userOverallBalance - userContribution
          }
        );

        gamesToRefresh.push(singleGame);

        // console.log("game " + singleGame.humanId + " done");
      }
    }
    parentPort.postMessage({
      gamesToRefresh,
      result: "done"
    });
    process.exit();
  }
};

setInterval(async () => {
  autoexec();
}, 5000);

module.exports = autoexec;
