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
  },
  { timestamps: true },
);

//complie
const Course = mongoose.model("Course", CourseSchema);

//!student schema
const StudentSchema = new mongoose.Schema(
  {
    name: "String",
  },
  { timestamps: true },
);

//complie
const Student = mongoose.model("Student", StudentSchema);

//!Enrollment  schema
const EnrollmentSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
    enrolledAt: { type: Date, default: Date.now },
    grade: String,
    status: { type: String, enum: ["active", "completed", "dropped"] },
  },
  { timestamps: true },
);

const Enrollment = mongoose.model("Enrollment", EnrollmentSchema);

//!create some courses
// Course.create({
//   title: "mongoDb Mastery",
// })
//   .then((course) => {
//     console.log(course);
//   })
//   .catch((e) => {
//     console.log(e);
//   });

//!create students and enroll (courses)
// Student.create({
//   name: "alex",
// })
//   .then((student) => {
//     console.log(student);
//   })
//   .catch((e) => {
//     console.log(e);
//   });

//!Enroll the student in the course (with extra info)
// Enrollment.create({
//   student: "69c6465744207b88bed73c2a",
//   course: "69c6465744207b88bed73c29",
//   grade: "A",
//   status: "active",
// })
//   .then((enrollment) => {
//     console.log(enrollment);
//   })
//   .catch((e) => {
//     console.log(e);
//   });

//! get all enrollment for a student (will full course info)
Enrollment.find({
  student: "69c6465744207b88bed73c2a",
}).populate("course","title").populate("student","name")
  .then((enrollment) => {
    console.log(enrollment);
  })
  .catch((e) => {
    console.log(e);
  });

Enrollment.find({
  course: "69c6465744207b88bed73c29",
}).populate("course","title").populate("student","name")
  .then((enrollment) => {
    console.log(enrollment);
  })
  .catch((e) => {
    console.log(e);
  });
  
//! start the server
app.listen(process.env.PORT, () => {
  console.log("server running 5000");
});
