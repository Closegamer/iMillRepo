const express = require("express");
const router = express.Router();
const config = require("config");
const AutoBetting = require("../../models/AutoBetting");
const socketIOClient = require("socket.io-client");
const configClient = require("../../client/src/config.json");
const cp = require("child_process");

console.log("Path " + process.argv[1]);
console.log("What to process: " + process.argv[3]);
console.log("Child Process " + process.argv[2] + " started.");

const temp = [];

const shuttle = process.argv[3];
const shuttle2 = String(shuttle);
const shuttle3 = shuttle2.split(",");

const user = shuttle3[0];
console.log("user at child: ", user);
const game = shuttle3[1];
console.log("game at child: ", game);
const clickTime = shuttle3[2];
console.log("clickTime at child: ", clickTime);
let intervalsGoingOn = Array(shuttle3[3]);

let intervalHash = user + game;
intervalsGoingOn.push(intervalHash);
temp.push("1");
let someInterval = intervalHash;

someInterval = setInterval(
  (user, game, clickTime) => {
    console.log("user in process: ", user);
    console.log("game in process: ", game);
    console.log("clickTime in process: ", clickTime);
  },
  3000,
  user,
  game,
  clickTime
);
console.log("temp: ", temp);
console.log("intervalsGoingOn: ", intervalsGoingOn);
setTimeout(() => {
  clearInterval(someInterval);
  console.log("stop");
}, 8000);
