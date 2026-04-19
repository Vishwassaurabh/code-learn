//Instance of socket
const socket = io();

//select element
const sendButton = document.querySelector(".send-button");
const messageArea = document.querySelector("#messageArea");
const messageInput = document.querySelector("#messageInput");

//add message
function addmessage(message, sender) {
  const messageDiv = document.createElement("div");
  messageDiv.className = `message ${sender}-message`;
  messageDiv.textContent = message;
  messageArea.appendChild(messageDiv);
  messageArea.scrollTop = messageArea.scrollHeight;
}

//Display server message
socket.on("messageFromServer", (message) => {
  addmessage(message, "server");
});

//send message to the server
function sendMessage() {
  const message = messageInput.value.trim();
  if (message) {
    socket.emit("messageFromClient", message);
    addmessage(message, "client");
    messageInput.value = "";
  }
}

sendButton.addEventListener("click", sendMessage);

//handle server greeting with Acknowledgement
socket.on("greeting", (message, callback) => {
  console.log("recevied greeting", message);

  //send acknowledgemnet
  callback({
    status: "recevied",
    message: "Thanks for the Greeting",
    timestamp: new Date(),
  });
});
