
const API_KEY = "5b8094cf8c8e31f07d9d754e1201d8d5";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

let unit = "metric"; // "metric" (°C) or "imperial" (°F)
let lastQuery = { type: "city", value: "Tokyo" };

// DOM Elements
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const geoBtn = document.getElementById("geo-btn");
const unitBtn = document.getElementById("unit-btn");
const statusMessage = document.getElementById("status-message");
const weatherContent = document.getElementById("weather-content");

// Initialize on page load
window.addEventListener("DOMContentLoaded", () => {
  fetchWeatherByCity(lastQuery.value);
});

// Event Listeners
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city) {
    lastQuery = { type: "city", value: city };
    fetchWeatherByCity(city);
  }
});

geoBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    showStatus("Geolocation is not supported by your browser.");
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      lastQuery = { type: "coords", lat: latitude, lon: longitude };
      fetchWeatherByCoords(latitude, longitude);
    },
    () => showStatus("Unable to retrieve your location.")
  );
});

unitBtn.addEventListener("click", () => {
  unit = unit === "metric" ? "imperial" : "metric";
  unitBtn.textContent = unit === "metric" ? "°C" : "°F";
  if (lastQuery.type === "city") {
    fetchWeatherByCity(lastQuery.value);
  } else {
    fetchWeatherByCoords(lastQuery.lat, lastQuery.lon);
  }
});

// API Fetch Functions
async function fetchWeatherByCity(city) {
  const query = `q=${encodeURIComponent(city)}&units=${unit}&appid=${API_KEY}`;
  await loadWeatherData(query);
}

async function fetchWeatherByCoords(lat, lon) {
  const query = `lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`;
  await loadWeatherData(query);
}

async function loadWeatherData(query) {
  hideStatus();
  try {
    const [currentRes, forecastRes] = await Promise.all([
      fetch(`${BASE_URL}/weather?${query}`),
      fetch(`${BASE_URL}/forecast?${query}`)
    ]);

    if (!currentRes.ok) {
      if (currentRes.status === 401) throw new Error("Invalid API key configured.");
      if (currentRes.status === 404) throw new Error("City not found. Please check the spelling.");
      throw new Error("Failed to fetch weather data.");
    }

    const currentData = await currentRes.json();
    const forecastData = await forecastRes.json();

    renderCurrentWeather(currentData);
    renderForecast(forecastData);
    weatherContent.classList.remove("hidden");
  } catch (err) {
    showStatus(err.message);
  }
}

// Rendering Functions
function renderCurrentWeather(data) {
  const tempUnit = unit === "metric" ? "°C" : "°F";
  const speedUnit = unit === "metric" ? "m/s" : "mph";

  document.getElementById("city-name").textContent = `${data.name}, ${data.sys.country}`;
  document.getElementById("current-date").textContent = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric"
  });

  document.getElementById("weather-icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  document.getElementById("current-temp").textContent = `${Math.round(data.main.temp)}${tempUnit}`;
  document.getElementById("weather-desc").textContent = data.weather[0].description;
  document.getElementById("feels-like").textContent = `Feels like ${Math.round(data.main.feels_like)}${tempUnit}`;

  document.getElementById("humidity").textContent = `${data.main.humidity}%`;
  document.getElementById("wind").textContent = `${data.wind.speed} ${speedUnit}`;
  document.getElementById("pressure").textContent = `${data.main.pressure} hPa`;
  document.getElementById("visibility").textContent = `${(data.visibility / 1000).toFixed(1)} km`;
}

function renderForecast(data) {
  const forecastList = document.getElementById("forecast-list");
  forecastList.innerHTML = "";

  // Filter 3-hour intervals to pick one midday forecast per day
  const dailyEntries = data.list.filter((item) => item.dt_txt.includes("12:00:00")).slice(0, 5);

  dailyEntries.forEach((day) => {
    const date = new Date(day.dt * 1000);
    const dayName = date.toLocaleDateString(undefined, { weekday: "short" });
    const icon = day.weather[0].icon;
    const temp = Math.round(day.main.temp);

    const item = document.createElement("div");
    item.className = "forecast-item";
    item.innerHTML = `
      <div class="day">${dayName}</div>
      <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${day.weather[0].description}" />
      <div class="temps">${temp}°</div>
    `;
    forecastList.appendChild(item);
  });
}

// Helpers
function showStatus(msg) {
  statusMessage.textContent = msg;
  statusMessage.classList.remove("hidden");
}

function hideStatus() {
  statusMessage.classList.add("hidden");
}