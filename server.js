const express = require('express');
const connectDB = require('./config/db');
const path = require('path');
const fileUpload = require('express-fileupload');
const socketIO = require('socket.io');
const socketPort = 4001;
const app = express();
const http = require('http');
const server = http.createServer(app);
const io = socketIO(server);

// Connect Database
connectDB();

// Init Middleware
app.use(
  fileUpload({
    limits: { fileSize: 1 * 1024 * 1024 },
    useTempFiles: true,
    tempFileDir: './tmp/'
  })
);
app.use(express.json({ extended: false }));

// Define Routes
app.use('/api/users', require('./routes/api/users'));
app.use('/api/auth', require('./routes/api/auth'));
app.use('/api/refresh', require('./routes/api/refresh'));
app.use('/api/admin', require('./routes/api/admin'));
app.use('/api/playground', require('./routes/api/playground'));

// Serve static assets in production

app.use('/upload', express.static(__dirname + '/upload'));
if (process.env.NODE_ENV === 'production') {
  // Set static folder
  app.use(express.static('client/build'));

  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'));
  });
}

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

io.on('connection', socket => {
  console.log('User connected');

  socket.on('disconnect', () => {
    console.log('user disconnected');
  });
  socket.on('change color', color => {
    // once we get a 'change color' event from one of our clients, we will send it to the rest of the clients
    // we make use of the socket.emit method again with the argument given to use from the callback function above
    console.log('Color Changed to: ', color);
    io.sockets.emit('change color', color);
  });
  socket.on('alert', msg => {
    console.log('Alert is given with message: ', msg);
    io.sockets.emit('alert', msg);
  });
  socket.on('gameAppear', () => {
    console.log('New game appeared');
    io.sockets.emit('gameAppear', null);
  });
  socket.on('gameDemolition', () => {
    console.log('A game deleted');
    io.sockets.emit('gameDemolition', null);
  });
});

server.listen(socketPort, () =>
  console.log(`Sockets started on port ${socketPort}`)
);

module.exports = app;
