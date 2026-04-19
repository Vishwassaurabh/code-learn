const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
app.use(cookieParser());

//connect the mongoose
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("connected to the database"))
  .catch((error) => console.log("error connecting", error));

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

//! set the views engine
app.set("view engine", "ejs");

//----------custom Middleware-------------
//! ---Authenticated (Authentication)
const isauthenticated = (req, res, next) => {
  //check user in the session
  const username = req.session.userdata ? req.session.userdata.username : null;
  if (username) {
    return next();
  } else {
    res.redirect("/login");
  }
};

//! ---isAdmin (Authorization)
const isadmin = (req, res, next) => {
  //check user in the session
  const admin = req?.session?.userdata?.role === "admin";
  if (admin) {
    return next();
  } else {
    res.send("fobidden, access denied");
  }
};

//! --configure Express Session---
app.use(
  session({
    secret: "gsls039434",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 60 * 60 * 1000 },
    store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
  }),
);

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
  if (userfound && await bcrypt.compare(password, userfound.password)) {
    //! create session (save the user into session)
    req.session.userdata = {
      username: userfound.username,
      role: userfound.role,
    };
    //! add the login user ton session
    res.redirect("/dashboard");
  } else {
    res.send("Invalid username or password");
  }
});

//! Dashboard route
app.get("/dashboard", isauthenticated, isadmin, (req, res) => {
  console.log(req.session);

  //Take the login user from session
  const username = req.session.userdata ? req.session.userdata.username : null;

  res.render("dashboard", { username });
});

//Logout Routes
app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) console.log(err);
    res.redirect("/login");
  });
});

app.listen(process.env.PORT, () => {
  console.log("server running");
});
