const express = require("express");
const path = require("path");

//! express instance
const app = express();
const PORT = 5000;

//select the folder serve the static file
app.use(express.static(path.join(__dirname, "public")));

//! Home Routes
app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,"views","index.html"))
})

//! About Routes
app.get('/about',(req,res)=>{
    res.sendFile(path.join(__dirname,"views","about.html"))
})

//! contact Routes
app.get('/contact',(req,res)=>{
    res.sendFile(path.join(__dirname,"views","contact.html"))
})
//! start the server
app.listen(PORT, console.log("server running to up"));
