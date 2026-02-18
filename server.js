console.log("Hello hello 1 2 3");

// read .env file and add env vars to process.env object
require('dotenv').config()

const express = require("express");
const app = express();

// Middleware to parse html form data
app.use(express.urlencoded({ extended: true }));

// Middleware to parse json data
app.use(express.json());

// serve static files (CSS, images) from the public folder
app.use(express.static('public'))

// Routes
app.get("/", (req, res) => {    
    res.render("index.ejs");
});

// receive zip code from form, call API, redirect to show page
app.post('/weather', async (req, res) => {
    // get zip code from the form
    // .body bc form data sent body of request
    // .zipcode because name of input field
    const zipCode = req.body.zipCode 

    // Get API key from .env file
    // process.env is object that contains all env vars
    const apiKey = process.env.API_KEY

    // build API URL
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?zip=${zipCode},us&units=imperial&appid=${apiKey}`

    // call Open Weather API
    const response = await fetch(apiUrl)
    const weatherData = await response.json()

    // redirect to show page with weather data as query params
    res.redirect(`/weather/show?city=${weatherData.name}&temperature=${weatherData.main.temp}&description=${weatherData.weather[0].description}`)
})

// reads weather data from query params and render show page
app.get('/weather/show', (req, res) => {
    const city = req.query.city
    const temperature = req.query.temperature
    const description = req.query.description

    res.render('weather/show.ejs', { city, temperature, description })
})

// Listener
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});