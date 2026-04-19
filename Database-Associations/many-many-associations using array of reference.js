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

//course schema
const CourseSchema = new mongoose.Schema(
  {
    title: "String",
    students: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
  },
  { timestamps: true },
);

//complie
const Course = mongoose.model("Course", CourseSchema);

//!student schema
const StudentSchema = new mongoose.Schema(
  {
    name: "String",
    courses: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
  },
  { timestamps: true },
);

//complie
const Student = mongoose.model("Student", StudentSchema);

//!create some courses
Course.create({
  title: "mongoDb Mastery",
})
  .then((course) => {
    console.log(course);
  })
  .catch((e) => {
    console.log(e);
  });

//!create students and enroll (courses)
Student
  .create({
    name: "john",
    courses: ["69c5b54deaaee00f364b97f3", "69c6319d4f78de4b73827932"],
  })
  .then((student) => {
    console.log(student);
  })
  .catch((e) => {
    console.log(e);
  });

//!Update course to reference the students
Course.updateMany(
  {
    _id: { $in: ["69c5b54deaaee00f364b97f3", "69c6319d4f78de4b73827932"] },
  },
  {
    $push: { students: "69c6327d34d5232760951a31" },
  },
).then((course) => {
    console.log(course);
  })
  .catch((e) => {
    console.log(e);
  });

//! Get student and their enrolled courses
Student
  .findById("69c6327d34d5232760951a31")
  .populate("courses","title") //only show title
  .then((course) => {
    console.log(course);
  })
  .catch((e) => {
    console.log(e);
  });

//! Get course and its students:
Course
  .findById("69c5b54deaaee00f364b97f3")
  .populate("students", "name") //only name 
  .then((students) => {
    console.log(students);
  })
  .catch((e) => {
    console.log(e);
  });

//! start the server
app.listen(process.env.PORT, () => {
  console.log("server running 5000");
});
