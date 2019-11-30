const express = require("express");
const connectDB = require("./config/db");
const path = require("path");
const fileUpload = require("express-fileupload");
const socketIO = require("socket.io");
const socketPort = 4001;
const app = express();
const http = require("http");
const server = http.createServer(app);
const io = socketIO(server);
// const autobettings = require("./routes/api/autobettings");
const os = require("os");
const {
  Worker,
  isMainThread,
  parentPort,
  workerData
} = require("worker_threads");

const request = require("request");
const threadCount = os.cpus().length;

// Connect Database
const dbConnect = async () => {
  await connectDB();
};

dbConnect();

checkAutoBettings = async () => {
  console.log("checkAutoBettings on server");
  let allGames = await AutoBetting.find();
  return allGames;
};

const autoexec = async (allGames) => {
  const compute_primes = async (start, range, games) => {
    return new Promise((resolve, reject) => {
      let primes = [];
      console.log(`adding worker (${start} => ${start + range - 1})`);
      console.log("start before cycle: ", start);
      console.log("range before cycle: ", range);
      console.log("threadCount before cycle: ", threadCount);
      // console.log("games before cycle: ", games);

        for (var t = 0; t < threadCount; t++) {
          console.log('threadNumber: ', t);
          var shuttle = [];
  
          for(var q=0; q<games.length; q++){
            // shuttle.push();
            console.log('shuttle '+t+' goes to cpu '+t+' and gets game: '+games[q]._id);
          }
          // for (var s = 0; s < range; s++) {
        //     shuttle.push(initialAutoBettingsData[s]);
        //   }
        //   console.log("shuttle: ", s);
        //   console.log("range: ", range);
        //   console.log("threadCount: ", threadCount);
        //   // const worker = new Worker("./routes/api/worker2.js", {
        //   //   workerData: { start, range, shuttle }
        //   // });
  
        //   // worker.on("error", reject);
        //   // worker.on("exit", () => resolve(primes));
        //   // worker.on("message", msg => {
        //   //   primes = primes.concat(msg);
          // };
        }
      
    });
  };

  async function main(params) {
    const { min, max, games } = params;
    const range = Math.ceil(max / threadCount);
    let start = min < 1 ? 1 : min;
    const workers = [];

    console.log(`Calculating primes with ${threadCount} threads...`);

    for (let i = 0; i < threadCount - 1; i++) {
      const myStart = start;
      workers.push(compute_primes(myStart, range, games));
      start += range;
    }

    workers.push(compute_primes(start, max - start, games));

    const primes = await Promise.all(workers);
    return { primes: primes.flat() };
  }

  main({ max: allGames.length, min: 1, games: allGames });
};

setInterval(async () => {
  const allGames = await checkAutoBettings();
  if(allGames.length > 0) {
    autoexec(allGames);
  } else {
    console.log('No games for autobetting found');
  }
}, 5000);

// Init Middleware
app.use(
  fileUpload({
    limits: { fileSize: 1 * 1024 * 1024 },
    useTempFiles: true,
    tempFileDir: "./tmp/"
  })
);

app.use(express.json({ extended: false }));

// Define Routes
app.use("/api/users", require("./routes/api/users"));
app.use("/api/auth", require("./routes/api/auth"));
app.use("/api/refresh", require("./routes/api/refresh"));
app.use("/api/admin", require("./routes/api/admin"));
app.use("/api/playground", require("./routes/api/playground"));
app.use("/api/autobettings", require("./routes/api/autobettings"));

// Serve static assets in production
console.log(__dirname);
// app.use('/api/upload', express.static(__dirname + '/upload'));
app.use("/api/upload", express.static(__dirname + "/upload"));

if (process.env.NODE_ENV === "production") {
  // Set static folder
  app.use(express.static("client/build"));

  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "client", "build", "index.html"));
  });
}

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

io.on("connection", socket => {
  // console.log("User connected");

  socket.on("disconnect", () => {
    // console.log("user disconnected");
  });
  socket.on("alert", msg => {
    console.log("Alert is given with message: ", msg);
    io.sockets.emit("alert", msg);
  });
  socket.on("gameAppear", game => {
    console.log("New game appeared");
    io.sockets.emit("gameAppear", game);
  });
  socket.on("gameDemolition", humanId => {
    console.log("server: A game deleted");
    io.sockets.emit("gameDemolition", humanId);
  });
  socket.on("gameStatusChange", shuttle => {
    console.log("server: A status changed");
    io.sockets.emit("gameStatusChange", shuttle);
  });
  socket.on("gameCardUpdate", game => {
    console.log("server: A game card updated");
    io.sockets.emit("gameCardUpdate", game);
  });
  socket.on("adminGameOverNotice", game => {
    console.log("server: The game is over (to admin)");
    io.sockets.emit("adminGameOverNotice", game);
  });
  socket.on("timerSync", game => {
    console.log("server: timer for " + game.humanId + " was synced");
    io.sockets.emit("timerSync", game);
  });
  socket.on("playgroundRefresh", games => {
    // console.log("server: " + games.length + " games to be refreshed");
    io.sockets.emit("playgroundRefresh", games);
  });
});

server.listen(socketPort, () =>
  console.log(`Sockets started on port ${socketPort}`)
);

module.exports = app;
