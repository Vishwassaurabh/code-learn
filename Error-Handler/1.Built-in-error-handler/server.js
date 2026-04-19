const express = require("express");
const app = express();
const PORT = 3000;

//simulate an in the middleware
app.use((req, res, next) => {
  //! simulate an error
  const isError = true;
  if (isError) {
    //create an error object
    const err = new Error("user not found");
    next(err);
  } else {
    next();
  }
});

//Regular route
app.get("/", (req, res) => {
  res.json({ message: "welcome to the home page" });
});

//custom error handler
app.use((err, req, res, next) => {
  //setting HTTP stauts code
  console.log(err.stack);
  res.status(err.status || 500);
  
  res.json({
    message: err.message,
    stack: err.stack,
  });
});

//start the server
app.listen(PORT, () => {
  console.log("server is runing");
});
