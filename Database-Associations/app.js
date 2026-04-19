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

//Profile Schema
const profileSchema = new mongoose.Schema({
  age: Number,
  bio: String,
  avatar: String,
});

//User Schema
const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    profile: profileSchema, //Embedded directly
  },
  { timestamps: true },
);

//compile to form model
const User = mongoose.model("User", UserSchema);

//create a sample user
User.create({
  name: "Jane Doe",
  email: "Janedoe@gamil.com",
  profile: {
    age: 28,
    bio: "Forented web developer from Google",
    avatar: "jane.png",
  },
})
  .then((user) => {
    console.log(user);
  })
  .catch((error) => {
    console.log(error);
  });

  
//! start the server
app.listen(process.env.PORT, () => {
  console.log("server running 5000");
});
