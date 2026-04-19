const express = require("express");

//!expess Router
const userRouter = express.Router();

//static mock data
const users = [
  { id: 1, username: "vishwas" },
  { id: 2, username: "alice" },
];

//USER ROUTES
userRouter.get("/", (req, res) => {
  res.json(users);
});

userRouter.get("/:id", (req, res) => {
  res.json({ messsage: `Get user with id ${req.params.id}` });
});

userRouter.post("/", (req, res) => {
  res.json({ messsage: `user created` });
});

userRouter.put("/:id", (req, res) => {
  res.json({ messsage: `user updated` });
});

userRouter.delete("/:id", (req, res) => {
  res.json({ messsage: `User deleted` });
});

//Export router
module.exports = userRouter;
