const express = require("express");
const { createServer } = require("http");
const { Server } = require("socket.io");
const { join } = require("path");

const app = express();
const server = createServer(app);
const io = new Server(server);
const port = process.env.PORT || 3000;

//server the static files from the public folder
app.use(express.static(join(__dirname, "public")));

//serve the index.html
app.get("/", (req, res) => {
  res.sendFile(join(__dirname, "index.html"));
});

//Listen to connection from client
io.on("connection", (socket) => {
  console.log("A user connected");

  //emit a message  from client
  socket.emit("messageFromServer", "Hello from the server");

  //listen for a message
  socket.on("messageFromClient", (message) => {
    console.log("Messgae received from client", message);
    //Broadcast the message to all connected client expert the sender
    socket.broadcast.emit("messageFromServer", message);
  });

  //Acknowledgement
  //send greeting with Acknowledgement
  socket.emit("greeting", "Hey there! welcome to the server", (response) => {
    console.log("The client recevide the message", response);
  });
});

//start the server
server.listen(port, () => {
  console.log(`server is running ${port}`);
});
