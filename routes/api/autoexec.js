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

const autoexec = async () => {
  let toProcessing = [];
  // выемка из базы
  const allAutobettings = await AutoBetting.find();
  const allGames = await Games.find();
  // console.log("toProcessing", toProcessing);
  if (isMainThread) {
    // This code is executed in the main thread and not in the worker.
    console.log("MAIN THREAD");

    const allAutobettingsCnt = allAutobettings.length;
    const allGamesCnt = allGames.length;

    for (var ag = 0; ag < allGamesCnt; ag++) {
      // console.log("ag", ag);
      for (var g = 0; g < allAutobettingsCnt; g++) {
        // console.log("g", g);
        if (allAutobettings[g]["game"] == allGames[ag]["_id"]) {
          // console.log("allAutobettings[g][game] == allGames[ag][_id]");
          if (allGames[ag]["status"] == "opened") {
            // console.log("status == opened");
            const currentDate = Date.now();
            if (
              allAutobettings[g]["clickTime"] * 1000 +
                allGames[ag]["lastClick"] <
              currentDate
            ) {
              // console.log("<");
              const userId = allAutobettings[g]["user"];
              const currentUser = await User.findById(userId);
              if (allGames[ag]["winnerId"] != currentUser["humanId"]) {
                const balance = currentUser["balance"];
                const newValue = balance - allGames[ag]["betSize"];
                if (newValue > 0) {
                  let shuttle = [];
                  shuttle = [allGames[ag], currentUser];
                  var idx = toProcessing.indexOf(shuttle);
                  if (idx < 0) {
                    console.log(
                      "push",
                      idx,
                      allGames[ag]["winnerId"],
                      currentUser["humanId"]
                    );

                    toProcessing.push(shuttle);
                  }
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

    // Create the worker.

    var bigShuttle = [];
    var start = 0;
    var range = toProcessing.length / threadCount;

    // распределние по ядрам
    for (var i = 0; i < threadCount; i++) {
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

      if (bigShuttle.length > 0) {
        console.log("testShuttle before worker: ", testShuttle);
        const worker = new Worker(__filename, {
          workerData: { number: i, load: bigShuttle }
        });

        // Listen for messages from the worker and print them.
        worker.on("exit", () => {
          console.log("process exited");
        });

        worker.on("message", msg => {
          console.log("result: ", msg.result);
          let gtr = msg.gamesToRefresh;
          if (gtr.length > 0) {
            socket.emit("playgroundRefresh", gtr);
          }
        });
      }
      start = start + range;
    }
  } else {
    // console.log("WORKER THREAD");
    console.log("WORKER THREAD number: ", workerData.number);
    let gamesToRefresh = [];
    let landedShuttle = [].slice.call(workerData.load);
    if (landedShuttle.length > 0) {
      for (var w = 0; w < landedShuttle.length; w++) {
        const userPre = landedShuttle[w]["user"];
        const currentUser = userPre["_doc"];
        const gamePre = landedShuttle[w]["game"];
        let singleGame = gamePre["_doc"];

        const currentDate = Date.now();

        let leftHandReactorStuff = [
          "Dyatlov",
          "Andrew87",
          "MaminSibiryak",
          "Helen99",
          "ElenaGolubeva",
          "Semen_Protasov",
          "Ark",
          "Sveta",
          "Princess2019",
          "Zara1",
          "Sanek_Arm",
          "iPhonka_kiss",
          "ManInBlack"
        ];

        let rightHandReactorStuff = [
          "77Москвич",
          "Арбузик",
          "Шпана19",
          "ДядяФедор",
          "Шопен",
          "Костян",
          "Земфира1994",
          "Атос",
          "Принц",
          "Пупырка",
          "Стасик",
          "Россиянин",
          "Шоколадка"
        ];

        let currentUserNick = currentUser["nick"];

        let totalIncomeParam = singleGame.totalIncome + singleGame.betSize;

        if (currentUser["stuff"] == "yes") {
          if (currentUserNick == "Chmod") {
            console.log("CHMOD");
            nickValue = Math.floor(Math.random() * leftHandReactorStuff.length);
            currentUserNick = leftHandReactorStuff[nickValue];
          }

          if (currentUserNick == "Peresmeshnick") {
            console.log("REPESMESHNIK");
            nickValue = Math.floor(
              Math.random() * rightHandReactorStuff.length
            );
            currentUserNick = rightHandReactorStuff[nickValue];
          }

          totalIncomeParam = singleGame.totalIncome;
        }

        // contribute

        var test_totalIncome = totalIncomeParam;
        var test_currentPrice = singleGame.currentPrice + singleGame.singleStep;
        var test_winner = currentUserNick;
        var test_winnerId = currentUser["humanId"];
        var test_lastClick = currentDate;

        console.log("test_totalIncome", test_totalIncome);
        console.log("test_currentPrice", test_currentPrice);
        console.log("test_winner", test_winner);
        console.log("test_winnerId", test_winnerId);
        console.log("test_lastClick", test_lastClick);

        if (test_totalIncome !== 0) {
          await Games.findOneAndUpdate(
            { humanId: singleGame.humanId },
            {
              $set: {
                totalIncome: totalIncomeParam,
                currentPrice: singleGame.currentPrice + singleGame.singleStep,
                winner: currentUserNick,
                winnerId: currentUser["humanId"],
                lastClick: currentDate
              }
            },
            { new: false }
          );

          const userContribution = singleGame.betSize;
          const userDiscount = (userContribution - singleGame.singleStep) / 4;
          const userOverallContribution = currentUser.contribution;
          const userOverallDiscount = currentUser.discount;
          const userOverallBalance = currentUser.balance;

          await User.findOneAndUpdate(
            { email: currentUser["email"] },
            {
              $set: {
                contribution: userOverallContribution + userContribution,
                discount: userOverallDiscount + userDiscount,
                balance: userOverallBalance - userContribution
              }
            },
            { new: false }
          );

          gamesToRefresh.push(singleGame);
        } else {
          console.log("==========================================> fake");
        }
      }
    }
    parentPort.postMessage({
      gamesToRefresh,
      result: "done"
    });
    landedShuttle = [];
    gamesToRefresh = [];
    process.exit();
  }
};

setTimeout(() => {
  setInterval(() => {
    autoexec();
  }, 3000);
}, 5000);

module.exports = autoexec;
