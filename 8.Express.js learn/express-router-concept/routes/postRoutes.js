const express = require("express");

//!expess Router
const postsRouter = express.Router();

const posts = [
  { id: 1, title: "hello express" },
  { id: 2, title: "router magic" },
];

//Posts Route
postsRouter.get("/", (req, res) => {
  res.json(posts);
});

postsRouter.get("/:id", (req, res) => {
  res.json({ message: `Get user with id ${req.params.id}` });
});

postsRouter.put("/:id", (req, res) => {
  res.json({ messsage: `user updated` });
});

postsRouter.delete("/:id", (req, res) => {
  res.json({ messsage: `user deleted ` });
});

//Export router
module.exports = postsRouter;
