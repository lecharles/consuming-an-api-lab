console.log("Hello hello 1 2 3");

const express = require("express");
const app = express();

// Middleware to parse html form data
app.use(express.urlencoded({ extended: true }));

// Middleware to parse json data
app.use(express.json());

// Routes
app.get("/", (req, res) => {    
    res.render("index.ejs");
});

// Listener
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});