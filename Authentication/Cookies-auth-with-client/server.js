const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

//! Middleware
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

//! set the views engine
app.set("view engine", "ejs");

//! simulated database of users
const users = [
  { Username: "John", password: "123", role: "admin" },
  { Username: "sarah", password: "145", role: "user" },
];

//Home Route
app.get("/", (req, res) => {
  res.render("home");
});

//! Login Route
app.get("/login", (req, res) => {
  res.render("login");
});

//! login Route logic
app.post("/login", (req, res) => {
  //!Find the user login details
  const userfound = users.find((user) => {
    const { Username, password } = req.body;
    return user.Username === Username && user.password === password;
  });

  //!craete some cookies (cookies);
  //* prepare the login user data
  //? setting the cookies with the userdata

  res.cookie("userdata", JSON.stringify(userfound), {
    maxAge: 3 * 24 * 60 * 1000, //? 3 days expiration
    httpOnly: true,
    secure: false,
    sameSite: "strict",
  });

  //!render the user dashboard
  if (userfound) {
    res.redirect("/dashboard");
  }
  //!Redirect the user to login page
});

//! Dashboard route
app.get("/dashboard", (req, res) => {

  //! Grab the user from the cookies
  const userdata = req.cookies.userdata
    ? JSON.parse(req.cookies.userdata)
    : null;
  const username = userdata ? userdata.Username : null;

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


app.listen(3000, () => {
  console.log("server running 3000");
});

