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

//! Profile Schema
const profileSchema = new mongoose.Schema(
  {
    age: Number,
    bio: String,
    avatar: String,
  },
  { timestamps: true },
);

//compile to form model
const Profile = mongoose.model("Profile", profileSchema);

//! User Schema
const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    profile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Profile",
    },
  },
  { timestamps: true },
);

//compile to form model
const User = mongoose.model("User", UserSchema);

//! create profile and the use the profile ID to link to the user

// Profile.create({
//   age: 28,
//   bio: "Backend Dev from Ghana",
//   avatar: "sample.png",
// })
//   .then((profile) => {
//     console.log(profile);
//   })
//   .catch((e) => {
//     console.log(e);
//   });

User.create({
  name: "vishwas",
  email: "vishwasindia@gmail.com",
  profile: "69c25649ea574f8c5721aeae",
})
  .then((user) => {
    console.log(user);
  })
  .catch((e) => {
    console.log(e);
  });

  
//! Populate
//! Fetch user with its profile
User.findById("69c256feb6931e6d5bbf8578")
  .populate({ path: "profile", select: "-age -bio" })
  .then((user) => {
    console.log(user);
  })
  .catch((e) => {
    console.log(e);
  });

//! start the server
app.listen(process.env.PORT, () => {
  console.log("server running 5000");
});
