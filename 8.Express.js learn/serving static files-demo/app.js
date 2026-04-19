const express = require("express");

//! express instance
const app = express();
const PORT = 3000;

//server static files from "public folder"
app.use(express.static("public"));

//!Start the server
app.listen(PORT, console.log("server running to up "));
