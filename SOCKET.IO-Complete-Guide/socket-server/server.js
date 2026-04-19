const express = require("express");
const { createServer } = require("http");
const { Server } = require("socket.io");
const { join } = require("path");

const app = express();
const server = createServer(app);
const io = new Server(server);
const port = process.env.PORT || 3000;

//serve the assets
app.get("/", (req, res) => {
  res.sendFile(join(__dirname, "index.html"));
});

//listen the connection from client
io.on("connection", (socket) => {

  console.log("A user connected");

  //Emit a message the client
  socket.emit("messageFromServer", "Hello from the server");

  //listen for a message from client
  socket.on("messageFromClient", (message) => {
    console.log("Received from client ", message);
  });
  
});

//start the server
server.listen(port, () => {
  console.log(`server is running ${port}`);
});
