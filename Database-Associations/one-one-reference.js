import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
dotenv.config();

//! Express instance
const app = express();
const URI = process.env.MONGO_URI;

//! connected mongoDB
mongoose
  .connect(URI)
  .then(() => {
    console.log("MongoDb successfully Connected");
  })
  .catch((error) => {
    console.log("mongodb not connected");
  });

// Embedded post schema (inline, no separate collection)
//Referencing
const postSchema = new mongoose.Schema(
  {
    title: String,
    content: String,
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);
const Posts = mongoose.model("Posts", postSchema);

//User
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
});

const User = mongoose.model("User", UserSchema);

//! create user with its post

User.create({
  name: "John",
  email: "John@gmail.com",
})
  .then((user) => {
    console.log(user);
  })
  .catch((e) => {
    console.log(e);
  });

// create posts with user associated

Posts.create([
  {
    title: "HTML Basic",
    content: "Learn more on html",
    author: "69c5ac39a7edaa9c962264b9",
  },
  {
    title: "express routing",
    content: "Organize routes with ease",
    author: "69c5ac39a7edaa9c962264b9",
  },
])
  .then((post) => {
    console.log(post);
  })
  .catch((e) => {
    console.log(e);
  });

//! Find user and it posts
User.findOne({ name: "smith" })
  .then((userWithPosts) => {
    console.log(userWithPosts);
  })
  .catch((e) => {
    console.log(e);
  });

//! fetch posts with its user
Posts.find()
  .populate("author")
  .then((postsWithUser) => {
    console.log(postsWithUser);
  })
  .catch((e) => {
    console.log(e);
  })

//! start the server
app.listen(process.env.PORT, () => {
  console.log("server running 5000");
});
