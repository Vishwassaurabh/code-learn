const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

//! Middleware
app.use(express.json());
app.use(cookieParser());

//! simulated database of users
const users = [
  { Username: "John", password: "123", role: "admin" },
  { Username: "sarah", password: "145", role: "user" },
];

//Home Route
app.get("/", (req, res) => {
  res.json({ message: "welcome to the Api " });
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

  //!render the user Dashboard
  if (userfound) {
    res.json({
      message: "login success",
    });
  } else {
    re.json({ message: "Login failed" });
  }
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
    res.json({message: `welcome to your dashboard ${username},role:${userdata.role}`});
  } else {
    //! redirect to login
    res.json({
      message: "Unauthorized access, please login first",
    })
  }
});

//Logout Routes
app.get("/logout", (req, res) => {
  //! logout the user by clearing the cookies
  res.clearCookie("userdata");
  //! redirect to login page
  res.json({
    message:"logged out successfull"
  });
});

app.listen(3000, () => {
  console.log("server running 3000");
});
