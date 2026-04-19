const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");
dotenv.config();

const app = express();

//connect the mongoose
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("connected to the database");
  })
  .catch((err) => {
    console.log("error connecting to the database", err);
  });

//Create the userSchema
const userSchema = new mongoose.Schema({
  username: String,
  password: String,
  role: {
    type: String,
    default: "user",
  },
});

//Complete the schema to from model
const User = mongoose.model("User", userSchema);

//! Middleware
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

//! set the views engine
app.set("view engine", "ejs");

//----------custom Middleware-------------
//! ---Authenticated (Authentication)
const isauthenticated = (req, res, next) => {
  //access the token from req.cookies
  const token = req.cookies ? req.cookies.token : null;
  //redirect if no token
  if (!token) {
    return res.redirect("/login");
  }
  //verify the token
  jwt.verify(token, "anykey", (err, decoded) => {
    if (err) return res.redirect("/login");
    //add the user into the req obj
    req.userdata = decoded;
    next();
  });
};


//Home Route
app.get("/", (req, res) => {
  console.log(req.session);
  res.render("home");
});

//Admin Route
app.get("/admin", (req, res) => {
  res.render("admin");
});

//! Register Route (register form)
app.get("/register", (req, res) => {
  res.render("register");
});

//! Register Logic
app.post("/register", async (req, res) => {
  //! Destructure the req.body
  const { username, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  await User.create({
    username,
    password: hashedPassword,
  });
  //Redricet to login
  res.redirect("/login");
});

//! Login Route
app.get("/login", (req, res) => {
  res.render("login");
});

//! login Route logic
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  //!Find the user in the DB
  const userfound = await User.findOne({ username });
  if (userfound && (await bcrypt.compare(password, userfound.password))) {
    //! Generate the JWT token
    const token = jwt.sign(
      { username: userfound.username, role: userfound.role },
      "anykey",
      { expiresIn: "3d" },
    );
    //save the token into cookies
    res.cookie("token", token, {
      maxAge: 3 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    });
    console.log(token);
    console.log(req.cookies);

    //! add the login user ton session
    res.redirect("/dashboard");
  } else {
    res.send("Invalid username or password");
  }
});

//! Dashboard route
app.get("/dashboard", isauthenticated, (req, res) => {
  const username = req.userdata ? req.userdata.username : null; // also fix typo
  if (username) {
    return res.render("dashboard", { username }); // <--- return here
  }
  res.redirect("/login");
});

//Logout Routes
app.get("/logout", (req, res) => {
  //! logout the user by clearing the cookies
  res.clearCookie("token");
  //! redirect to login page
  res.redirect("/login");
});

app.listen(process.env.PORT, () => {
  console.log("server is running");
});
