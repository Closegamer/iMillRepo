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

    // Create the worker.
    console.log("autoexec - total games to process: ", allGames.length);
    for (var i = 0; i < threadCount; i++) {
      const worker = new Worker(__filename, { workerData: { number: i } });

      // Listen for messages from the worker and print them.
      worker.on("exit", () => {
        console.log("process exited");
      });
      worker.on("message", msg => {
        console.log(msg);
      });
    }
  } else {
    // This code is executed in the worker and not in the main thread.
    console.log("WORKER THREAD");
    // const gamesCnt = workerData.gamesCnt;
    // Send a message to the main thread.
    parentPort.postMessage("Hello world!: " + workerData.number);
    process.exit();
    // parentPort.postMessage("Games cnt", gamesCnt);
  }
};

setInterval(async () => {
  // const allGames = await AutoBetting.find();
  autoexec();
}, 5000);

module.exports = autoexec;
