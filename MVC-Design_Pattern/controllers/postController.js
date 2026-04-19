const Post = require("../models/Post");

//show the create form

const showCreateForm = (req, res) => {
  res.render("createPost");
};

//show post list
const showPosts = async (req, res) => {
  const posts = await Post.find();
  res.render("list", { posts });
};

// create post logic

const createPost = async (req, res) => {
  const { title, content, author } = req.body;
  await Post.create({
    title,
    content,
    author,
  });
  //redirect to the post list
  res.redirect("/list");
};

module.exports = { showCreateForm, showPosts, createPost };
