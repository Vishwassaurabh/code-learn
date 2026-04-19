const express = require("express");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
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
const isAuthenticated = (req, res, next) => {
  //check the user in the cookies
  const userDataCookies = req.cookies.userdata;
  try {
    const userdata = userDataCookies && JSON.parse(userDataCookies);
    console.log(userdata);
    if (userdata && userdata.username) {
      //add the login user into the req object
      req.userdata = userdata;
      return next();
    } else {
      res.send("you are not login");
    }
  } catch (error) {
    console.log(error);
  }
};

//! ---isAdmin (Authorization)
const isAdmin = (req, res, next) => {
  if (req.userdata && req.userdata.role === "admin") {
    return next();
  } else {
    res.send("Forbidden :you not do not have access , admin only");
  }
};

//Home Route
app.get("/", (req, res) => {
  res.render("home");
});

//Home Route
app.get("/admin", isAuthenticated, isAdmin, (req, res) => {
  //We have access to the login as the login as req.userdata
  // console.log(req.userdata);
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
    //!craete some cookies (cookies);
    //* prepare the login user data
    //? setting the cookies with the userdata

    res.cookie(
      "userdata",
      JSON.stringify({ username: userfound.username, role: userfound.role }),
      {
        maxAge: 3 * 24 * 60 * 1000, //? 3 days expiration
        httpOnly: true,
        secure: false,
        sameSite: "strict",
      },
    );
    res.redirect("/dashboard");
  } else {
    res.send("Invalid username or password");
  }
});

//! Dashboard route
app.get("/dashboard", (req, res) => {
  //! Grab the user from the cookies
  const userdata = req.cookies.userdata
    ? JSON.parse(req.cookies.userdata)
    : null;
  const username = userdata ? userdata.username : null;

  //! Render the Template
  if (username) {
    res.render("dashboard", { username });
  } else {
    //! redirect to login
    res.redirect("/login");
  }
});

//Logout Routes
app.get("/logout", (req, res) => {
  //! logout the user by clearing the cookies
  res.clearCookie("userdata");
  //! redirect to login page
  res.redirect("/login");
});

app.listen(process.env.PORT, () => {
  console.log("server running ");
});
