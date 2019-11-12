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

const shuttle = process.argv[3];
const shuttle2 = String(shuttle);
const shuttle3 = shuttle2.split(",");

const user = shuttle3[0];
console.log("user at child: ", user);
const game = shuttle3[1];
console.log("game at child: ", game);
const hash = shuttle3[2];
console.log("hash at child: ", hash);
const clickTime = shuttle3[3];
console.log("clickTime at child: ", clickTime);
let intervalsGoingOn = Array(shuttle3);

// let intervalHash = user + game;
intervalsGoingOn.push(hash);
let someInterval = hash;

someInterval = setInterval(
  hash => {
    console.log("hash in process: ", hash);
  },
  3000,
  hash
);

// console.log("intervalsGoingOn: ", intervalsGoingOn);

setTimeout(() => {
  clearInterval(someInterval);
  console.log("stop");
}, 8000);
