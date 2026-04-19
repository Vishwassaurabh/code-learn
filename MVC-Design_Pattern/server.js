const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const postRouter = require("./router/postRouter");


const app = express();

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("connected to database");
  })
  .catch((err) => {
    console.log(err);
  });

//!Configure ejs
app.set("view engine", "ejs");

//!Middlewares
app.use(express.urlencoded({ extended: true }));

//!. Show Homepage
app.get("/", (req, res) => {
  res.render("index");
});

//! router
app.use("/", postRouter);

// ! starting the server
app.listen(process.env.PORT, () => {
  console.log("server is running");
});
