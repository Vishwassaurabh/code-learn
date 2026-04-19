const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

//!Express instance
const app = express();

//! connect to DB
const URI = process.env.MONGO_URI;

mongoose
  .connect(URI)
  .then(() => {
    console.log("MongoDb connected successfully");
  })
  .catch((error) => {
    console.log(`Error connecting to DB ${error.message}`);
  });

//! Common schema types with validations
const userschema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      minLength: [2, " Name must be at leat 2 characters long"],
      maxlength: [50, "Name cannot exceed 50 characters"],
    },
    age: {
      type: Number,
      required: [true, "Name is required"],
      min: [0, " Age cannot be negative"],
      max: [120, "Age seems too high!"],
    },
    isactive: {
      type: Boolean,
      default: true,
    },
    hobbies: {
      type: [String],
      validate: {
        validator: (arr) => arr.length <= 5,
        message: "A user can have up to 5 hobbies only",
      },
      location: {
        city: {
          type: String,
          required: [true, "country is required"],
        },
      },
    },
    scores: [Number],
    metadata: {
      type: mongoose.Schema.Types.Mixed,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
    },
    role: {
      type: String,
      enum: {
        values: ["user", "admin"],
        message: 'Role must be either "user" or "admin" ',
      },
      default: "user",
    },
  },
  { timestamps: true },
);

//compile to from model
const User = mongoose.model("user", userschema);

//! Create new user
User.create({
  name: "Thomas",
  age: 29,
  isActive: false,
  hobbies: ["Reading", "Coding", "Hiking"],
  location: {
    city: "san Francisco",
    country: "USA",
  },
  scores: [80, 92, 95.5],
  metadata: {
    browser: "Chrome",
    loginCount: 14,
    notes: "frequent contribuor",
  },
  email: "Vishwas@gmail.com",
  role: "admin",
})
  .then((user) => {
    console.log(user);
  })
  .catch((err) => {
    console.log(err);
  });


//! Define task schema and modal
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, //date created , updated
  },
);

//!Model
const Task = mongoose.model("Task", taskSchema);

//! Create new task
// Task.create({ title: "Watching movie", completed:true })
//   .then((savedDoc) => {
//     console.log(savedDoc);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

//! Fetch all task
// Task.find({completed:true})
//   .then((tasks) => {
//     console.log(tasks);
//   })
//   .catch((e) => {
//     console.log(e);
//   });

//! Find a task by ID
// Task.findById("69c1a08e8e9c71e7544cd4ee")
//   .then((task) => {
//     console.log(task);
//   })
//   .catch((e) => {
//     console.log(e);
//   });

//! Find a task by findByIdAndUpdate
// Task.findByIdAndUpdate(
//   "69c1a08e8e9c71e7544cd4ee",
//   {
//     title: "coding 2",
//     completed: true,
//   },
//   { new: true }
// )
//   .then((updatedTask) => {
//     console.log(updatedTask);
//   })
//   .catch((e) => {
//     console.log(e);
//   });

//! delete task
// Task.findByIdAndDelete("69c1a08e8e9c71e7544cd4ee")
//   .then((Task) => {
//     console.log("Task Deleted");
//   })
//   .catch((e) => {
//     console.log(e);
//   });

//! start the server
app.listen(process.env.PORT, () => {
  console.log("server running 3000");
});
