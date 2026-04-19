const express = require("express");
const morgan = require("morgan");

//! Express instance
const app = express();
const PORT = 3000;

//In-memory user data
const users = [
  { id: 1, username: "vishwas", role: "user" },
  { id: 2, username: "alice", role: "admin" },
];

//built-in Middleware
app.use(express.json()); //passing json

//Third party server
app.use(morgan("dev")); //logging

//custom middleware
app.use((req, res, next) => {
  const time = new Date().toLocaleDateString();
  console.log(`[${time} ${req.method} ${req.url}]`);
  next();
});

//public route
app.get("/user", (req, res) => {
  res.json(users);
});

//application level middleware for admin route
const adminAuthMiddleware = (req, res, next) => {
  const isAdmin = false;
  if (!isAdmin) {
    return res.json({ message: "Access denied. Admins only" });
  }
  next(); //allow access admin
};
//admin route
app.get("/admin", adminAuthMiddleware, (req, res) => {
  res.json({ message: "Welcome to Admin Dashboard" });
});
//! start the server
app.listen(PORT, () => {
  console.log(`server runing on ${PORT}`);
});
