const autobettings = require("./autobettings");
const connectDB = require("../../config/db");
const Games = require("../../models/Games");
const User = require("../../models/User");
const socketIOClient = require("socket.io-client");
const configClient = require("../../client/src/config.json");

// Connect Database
const dbConnect = async () => {
  await connectDB();
};

dbConnect();

console.log("child process started: ", process.pid);

process.on("message", async message => {
  const shuttle = message.package;
  const shuttle2 = String(shuttle);
  const shuttle3 = shuttle2.split(",");

  const user = shuttle3[0];
  const game = shuttle3[1];
  const hash = shuttle3[2];
  let clickTime = shuttle3[3];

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

  let foundGame = await Games.findById({ _id: game });

  // console.log("foundGame: ", foundGame);
  const gamesToRefresh = [];

  const currentUser = await User.findById({ _id: user });
  // console.log("currentUser: ", currentUser);
  const singleGame = foundGame;
  // console.log("singleGame: ", singleGame);

  const lastClick = singleGame.lastClick;
  // console.log("lastClick: ", lastClick);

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
      gamesToRefresh.push(singleGame);
      // console.log("gamesToRefresh: ", gamesToRefresh);
      // contribute
      // console.log("api autobetting contribute by autoexec ");

      try {
        const chosenGame = await Games.findOne({ _id: singleGame._id });

        if (chosenGame.status == "opened") {
          const balance = currentUser.balance;

          const newValue = balance - chosenGame.betSize;

          if (newValue > 0) {
            await Games.updateOne(
              { _id: singleGame._id },
              {
                totalIncome: chosenGame.totalIncome + chosenGame.betSize,
                currentPrice: chosenGame.currentPrice + chosenGame.singleStep,
                winner: currentUser.nick,
                lastClick: currentDate
              }
            );

            const userContribution = chosenGame.betSize;

            const userDiscount = (userContribution - chosenGame.singleStep) / 4;

            const updatedUser = await User.findOne({
              _id: currentUser._id
            });

            const userOverallContribution = updatedUser.contribution;

            const userOverallDiscount = updatedUser.discount;

            const userOverallBalance = updatedUser.balance;

            console.log("userContribution", userContribution);
            await User.updateOne(
              { _id: currentUser._id },
              {
                contribution: userOverallContribution + userContribution,
                discount: userOverallDiscount + userDiscount,
                balance: userOverallBalance - userContribution
              }
            );
          } else {
            console.log("user " + currentUser.nick + " is out of money");
          }
        } else {
          console.log("wrong game status to autoexec");
        }
      } catch (err) {
        console.error("some error with autoexe contrinute");
      }
    }
  } else {
    console.log("same user - hold turn");
  }

  // const socket = socketIOClient("http://localhost:4001");
  // socket.emit("playgroundRefresh", gamesToRefresh);

  process.send({
    foo: gamesToRefresh,
    arg: process.argv[2]
  });

  process.exit(process.pid);
  return;
});
