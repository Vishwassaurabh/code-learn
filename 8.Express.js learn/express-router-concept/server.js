const express = require("express");
const userRoutes = require("./routes/userRoutes");
const postsRouter = require("./routes/postroutes");

//! Express Instance
const app = express();
const PORT = 3000;

//ROUTES HERE
app.use("/users", userRoutes);
app.use("/posts", postsRouter);

//! start the server
app.listen(PORT, console.log(`server runing to ${PORT}`));
