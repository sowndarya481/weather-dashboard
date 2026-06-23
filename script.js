// ===============================
// Weather Dashboard - script.js
// ===============================

// Select HTML Elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

const cityName = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");

const temperature = document.getElementById("temperature");
const feelsLike = document.getElementById("feelsLike");
const description = document.getElementById("description");
const tempRange = document.getElementById("tempRange");

const humidity = document.getElementById("humidity");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const wind = document.getElementById("wind");

const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

const updatedTime = document.getElementById("updatedTime");

// ===============================
// OpenWeather API Key
// ===============================
const apiKey = "760399323a28d8d4f96bb99ea5ab661f"; // Replace with your API key

// ===============================
// Fetch Weather Function
// ===============================
async function getWeather(city) {

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    loading.classList.remove("hidden");
    weatherCard.classList.add("hidden");
    error.classList.add("hidden");

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("❌ City not found. Please try again.");
        }

        const data = await response.json();

        displayWeather(data);

    } catch (err) {

        weatherCard.classList.add("hidden");

        error.textContent = err.message;
        error.classList.remove("hidden");

    } finally {

        loading.classList.add("hidden");

    }
}

// ===============================
// Display Weather
// ===============================
function displayWeather(data) {

    cityName.textContent = `${data.name}, ${data.sys.country}`;

    temperature.textContent =
        `${Math.round(data.main.temp)}°C`;

    description.textContent =
        data.weather[0].description;

    feelsLike.textContent =
        `${Math.round(data.main.feels_like)}°C`;

    tempRange.textContent =
        `${Math.round(data.main.temp_max)}° / ${Math.round(data.main.temp_min)}°`;

    humidity.textContent =
        `${data.main.humidity}%`;

    pressure.textContent =
        `${data.main.pressure} hPa`;

    visibility.textContent =
        `${data.visibility / 1000} km`;

    wind.textContent =
        `${data.wind.speed} m/s`;

    const sunriseTime = new Date(data.sys.sunrise * 1000);
    const sunsetTime = new Date(data.sys.sunset * 1000);

    sunrise.textContent =
        `🌅 Sunrise : ${sunriseTime.toLocaleTimeString()}`;

    sunset.textContent =
        `🌇 Sunset : ${sunsetTime.toLocaleTimeString()}`;

    updatedTime.textContent =
        `🕒 Updated : ${new Date().toLocaleTimeString()}`;

    weatherIcon.src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    weatherIcon.alt =
        data.weather[0].description;

    weatherCard.classList.remove("hidden");
}

// ===============================
// Search Button
// ===============================
searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city === "") {

        weatherCard.classList.add("hidden");

        error.textContent = "⚠ Please enter a city name.";

        error.classList.remove("hidden");

        return;
    }

    getWeather(city);

});

// ===============================
// Enter Key Support
// ===============================
cityInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        searchBtn.click();
    }

});