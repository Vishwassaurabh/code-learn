const express = require("express");
const app = express();
const PORT = 3000;

//simulate an in the middleware
app.use((req, res, next) => {
  //! simulate an error
  const isError = true;
  try {
    if (isError) {
      throw new Error("synchronous error occured");
    }
    next();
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
