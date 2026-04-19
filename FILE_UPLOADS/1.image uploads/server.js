const express = require("express");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const app = express();

//connect to database
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("connected to database");
  })
  .catch((err) => {
    console.log("not connect to database ", err);
  });

//!image schema
const imageschema = new mongoose.Schema({
  url: String,
  public_id: String,
});

//!model
const image = mongoose.model("image", imageschema);

//!configure Cloudinary
cloudinary.config({
  api_key: process.env.CLOUDINARY_API_KEY,
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

//!configure multer storage
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "images-folder",
    format: async (req, file) => "png",
    public_id: (req, file) => file.fieldname + "-" + Date.now(),
    transformation: [
      {
        width: 800,
        height: 600,
      },
    ],
  },
});

//!configure multer
const upload = multer({
  storage,
  limits: 1024 * 1020 * 5, //5mb limit
  fileFilter: function (req, file, cb) {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed!"), false);
    }
  },
});

//!upload route
app.post("/upload", upload.single("file"), async (req, res) => {
  console.log(req.file);
  const uploaded = await image.create({
    url: req.file.path,
    public_id: req.file.filename,
  });
  res.json({ message: "file upload", uploaded });
});

//get all images
app.get("/images", async (req, res) => {
  try {
    const images = await image.find();
    res.json({ images });
  } catch (error) {
    res.json(error);
  }
});


//start the server
app.listen(process.env.PORT, () => {
  console.log("server is running PORT");
});
