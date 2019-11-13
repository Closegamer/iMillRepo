const express = require("express");
const router = express.Router();
const config = require("config");
const AutoBetting = require("../../models/AutoBetting");
const socketIOClient = require("socket.io-client");
const configClient = require("../../client/src/config.json");
const cp = require("child_process");

// console.log("Path " + process.argv[1]);
// console.log("What to process: " + process.argv[3]);
// console.log("Child Process " + process.argv[2] + " started.");

const shuttle = process.argv[3];
console.log("shuttle comes to child: ", shuttle);
const shuttle2 = String(shuttle);
const shuttle3 = shuttle2.split(",");

const user = shuttle3[0];
// console.log("user at child: ", user);
const game = shuttle3[1];
// console.log("game at child: ", game);
const hash = shuttle3[2];
// console.log("hash at child: ", hash);
const clickTime = shuttle3[3];
// console.log("clickTime at child: ", clickTime);
const stringName = shuttle3[5];
// console.log("stringName at child: ", stringName);
let intervalsGoingOn = Array(shuttle3);

// let intervalHash = user + game;
intervalsGoingOn.push(hash);
let someInterval = hash;

// console.log("allGames counter: ", allGames.length);

autoexec = async (user, game, clickTime) => {
  console.log("autoexec");
  console.log("user inside autoexec: ", user);
  console.log("game inside autoexec: ", game);
  console.log("clickTime inside autoexec: ", clickTime);

  const gamesToRefresh = [];

  const allGames = await AutoBetting.find();
  console.log("allGames inside autoexec: ", allGames);
  // for (var q = 0; q < allGames.length; q++) {
  //   const currentUser = allGames[q].user;
  //   console.log("allGames: ", allGames[q]);
  //   console.log("currentUser: ", currentUser);
  //   const singleGame = allGames[q].game;
  //   console.log("singleGame: ", singleGame);
  //   const clickTime = allGames[q].clickTime;
  //   console.log("clickTime: ", clickTime);

  //   const lastClick = singleGame.lastClick;
  //   console.log("lastClick: ", lastClick);
  //   const timeToClick = lastClick + clickTime * 1000;
  //   const currentDate = Date.now();

  //   if (singleGame.winner != currentUser.nick) {
  //     if (currentDate >= timeToClick) {
  //       gamesToRefresh.push(singleGame);

  //       // contribute
  //       console.log("api autobetting contribute by autoexec ");
  //       try {
  //         const chosenGame = await Games.findOne({ _id: singleGame._id });

  //         if (chosenGame.status == "opened") {
  //           const balance = currentUser.balance;

  //           const newValue = balance - chosenGame.betSize;

  //           if (newValue > 0) {
  //             await Games.updateOne(
  //               { _id: singleGame._id },
  //               {
  //                 totalIncome: chosenGame.totalIncome + chosenGame.betSize,
  //                 currentPrice: chosenGame.currentPrice + chosenGame.singleStep,
  //                 winner: currentUser.nick,
  //                 lastClick: currentDate
  //               }
  //             );

  //             const userContribution = chosenGame.betSize;

  //             const userDiscount =
  //               (userContribution - chosenGame.singleStep) / 4;

  //             const updatedUser = await User.findOne({
  //               _id: currentUser._id
  //             });

  //             const userOverallContribution = updatedUser.contribution;

  //             const userOverallDiscount = updatedUser.discount;

  //             const userOverallBalance = updatedUser.balance;

  //             console.log("userContribution", userContribution);
  //             await User.updateOne(
  //               { _id: currentUser._id },
  //               {
  //                 contribution: userOverallContribution + userContribution,
  //                 discount: userOverallDiscount + userDiscount,
  //                 balance: userOverallBalance - userContribution
  //               }
  //             );
  //           } else {
  //             console.log("user " + currentUser.nick + " is out of money");
  //           }
  //         } else {
  //           console.log("wrong game status to autoexec");
  //         }
  //       } catch (err) {
  //         console.error("some error with autoexe contrinute");
  //       }
  //     }
  //   } else {
  //     console.log("same user - hold turn");
  //   }
  // }

  // // дернуть сокет отсюда
  // const socket = socketIOClient("http://localhost:4001");
  // socket.emit("playgroundRefresh", gamesToRefresh);
  // // console.log(gamesToRefresh);
  // return;
};

if (stringName != undefined) {
  someInterval = setInterval(
    (stringName, user, game, clickTime) => {
      console.log("process works: ", stringName);
      autoexec(user, game, clickTime);
    },
    3000,
    stringName,
    user,
    game,
    clickTime
  );
}

setTimeout(() => {
  clearInterval(someInterval);
  console.log("stop");
}, 10000);
