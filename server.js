console.log("Hello hello 1 2 3");

// read .env file and add env vars to process.env object
require('dotenv').config()

const moment = require('moment') // for formatting dates and times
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
    //res.redirect(`/weather/show?city=${weatherData.name}&temperature=${weatherData.main.temp}&description=${weatherData.weather[0].description}`)

    // Pull out specific data from API response
    const city = weatherData.name
    const temperature = weatherData.main.temp
    const description = weatherData.weather[0].description
    const humidity = weatherData.main.humidity
    const pressure = weatherData.main.pressure

    // As per Open Weather API docs, sunrise and sunset times are returned as Unix timestamps 
    // That is, a number of seconds since Jan 1, 1970
    // to convert Unix timestamp to human readable time, we can use moment.unix() method
    // what it does is it takes the Unix timestamp and converts it to a moment object, 
    // which we can then format using the .format() method
    const sunrise = moment.unix(weatherData.sys.sunrise).format('h:mm A')
    const sunset = moment.unix(weatherData.sys.sunset).format('h:mm A')

    res.redirect(`/weather/show?city=${city}&temperature=${temperature}&description=${description}&humidity=${humidity}&pressure=${pressure}&sunrise=${sunrise}&sunset=${sunset}`)
})

// reads weather data from query params and render show page
app.get('/weather/show', (req, res) => {
    const city = req.query.city
    const temperature = req.query.temperature
    const description = req.query.description
    const humidity = req.query.humidity
    const pressure = req.query.pressure
    const sunrise = req.query.sunrise
    const sunset = req.query.sunset

    res.render('weather/show.ejs', { city, temperature, description, humidity, pressure, sunrise, sunset })
})

// Listener
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});