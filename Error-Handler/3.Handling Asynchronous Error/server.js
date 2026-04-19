const express = require("express");
const app = express();
const axios = require("axios");
const PORT = 3000;
//route to fetch  post
app.get("/posts", async (req, res, next) => {
  try {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/posts",
    );
    res.json(response.data);
  } catch (error) {
    next(error);
  }
});

//Regular route
app.get("/", (req, res) => {
  res.json({ message: "welcome to the home page" });
});

//custom error handling middleware
app.use((err, req, res, next) => {
  //check if it an axios error
  if (err.response) {
    res.status(err.response.status).json(err.response.data);
  }else if(err.request){
    res.status(503).json({message:"service unavailable"})
  }else{
    res.status(500).json({message:"internal server error"})
  }
});

//start the server
app.listen(PORT, () => {
  console.log("server is runing");
});
