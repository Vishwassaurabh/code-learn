const express = require("express");
const path = require("path");
const expressLayouts = require("express-ejs-layouts");
const { title } = require("process");


//instance express
const app = express();

//set EJS as the view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// use express ejs layouts
app.use(expressLayouts);
app.set("layout", "layout");

//Middlewares
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true })); //pass data from

//routes
app.get("/", (req, res) => {
  res.render("home",{
    title:"Home page"
  });
});

app.get("/about", (req, res) => {
  res.render("about",{
    title:"About page",
  });
});

app.get("/variables", (req, res) => {
  res.render("variables", {
    title: "EJS variables v1",
    user: {
      name: "Agnesh",
      age: 25,
      email: "agnesh@gmail.com",
      isActive: true,
    },
  });
});

app.get("/conditionals", (req, res) => {
  res.render("conditionals", {
    title: "EJS conditionals ",
    user: {
      isLoggedin: true,
      isAdmin: false,
      hasitem: true,
    },
  });
});

app.get("/loops", (req, res) => {
  res.render("loop", {
    title: "EJS Loops",
    fruits: ["Apple", "Banana", "orange", "Mango", "Grapes"],
  });
});

//Render the contact form
app.get("/contact", (req, res) => {
  res.render("contact", {
    title: "Ejs contact Forms",
  });
});

//Logic for data processing
app.post("/contact", (req, res) => {
  console.log("form submitted", req.body);
  res.render("contact-success", {
    title: "Message sent",
    FormData: req.body,
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log("running to on the port");
});
