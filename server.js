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
const child_process = require("child_process");
const autobettings = require("./routes/api/autobettings");

// Connect Database
const dbConnect = async () => {
  await connectDB();
};

dbConnect();

const autoexec = async () => {
  const initialAutoBettingsData = await checkAutoBettings();
  const intervalsGoingOn = ["allIntervals: "];
  // console.log("initialAutoBettingsData at server: ", initialAutoBettingsData);
  if (initialAutoBettingsData.length > 0) {
    // console.log("initialAutoBettingsData: ", initialAutoBettingsData);
    for (var i = 0; i < initialAutoBettingsData.length; i++) {
      const shuttle = [];

      shuttle.push(initialAutoBettingsData[i]["user"]);
      shuttle.push(initialAutoBettingsData[i]["game"]);
      shuttle.push(initialAutoBettingsData[i]["hash"]);
      shuttle.push(initialAutoBettingsData[i]["clickTime"]);
      shuttle.push(intervalsGoingOn);

      // console.log("shuttle before sending: ", shuttle);
      const forkedChild = child_process.fork("./routes/api/child_test.js", [
        shuttle
      ]);

      forkedChild.send({ package: shuttle });

      forkedChild.on("message", function(message) {
        // console.log("PARENT sent message to child: " + message.arg);
        // console.log("PARENT got message from child");
        io.sockets.emit("playgroundRefresh", message.foo);
      });

      forkedChild.on("exit", function(pid) {
        console.log("process exited: ", pid);
      });
    }
    // console.log("intervalsGoingOn at server: ", intervalsGoingOn);
  } else {
    console.log("no autobettings found");
  }
};

setInterval(() => {
  autoexec();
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
  console.log("User connected");

  socket.on("disconnect", () => {
    console.log("user disconnected");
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
    console.log("server: " + games.length + " games to be refreshed");
    io.sockets.emit("playgroundRefresh", games);
  });
});

server.listen(socketPort, () =>
  console.log(`Sockets started on port ${socketPort}`)
);

module.exports = app;
