/**
 * SkyView — Main Application Logic
 * Weather data via Visual Crossing API
 */

// --- Configuration ---
// API key is kept server-side in app.py for security

// --- DOM Elements ---
const locationInput = document.getElementById("locationInput");
const searchBtn = document.getElementById("searchBtn");
const currentLocationBtn = document.getElementById("currentLocationBtn");
const refreshBtn = document.getElementById("refreshBtn");
const loading = document.getElementById("loading");
const errorToast = document.getElementById("errorToast");
const errorMessage = document.getElementById("errorMessage");

const weatherDisplay = document.getElementById("weatherDisplay");
const cityNameEl = document.getElementById("cityName");
const weatherIconEl = document.getElementById("weatherIcon");
const temperatureEl = document.getElementById("temperature");
const conditionEl = document.getElementById("condition");
const feelsLikeEl = document.getElementById("feelsLike");
const currentTimeEl = document.getElementById("currentTime");

const windEl = document.getElementById("wind");
const rainEl = document.getElementById("rain");
const humidityEl = document.getElementById("humidity");
const uvIndexEl = document.getElementById("uvIndex");
const dewPointEl = document.getElementById("dewPoint");
const visibilityEl = document.getElementById("visibility");

const futureHoursEl = document.getElementById("futureHours");
const pastHoursEl = document.getElementById("pastHours");

// --- State ---
let lastSearchedLocation = "";
let animator = null;

// --- Initialize ---
document.addEventListener("DOMContentLoaded", () => {
  animator = new WeatherAnimator("weatherCanvas");
  animator.setWeather("sunny"); // Default

  // Try user's current location on load
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        getWeather(`${pos.coords.latitude},${pos.coords.longitude}`);
      },
      () => {
        // If geolocation denied, show a default
        getWeather("Hyderabad");
      },
      { timeout: 8000 }
    );
  } else {
    getWeather("Hyderabad");
  }
});

// --- Utility Functions ---

function formatTime(epoch) {
  return new Date(epoch * 1000).toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function formatDate(epoch) {
  return new Date(epoch * 1000).toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
  });
}

function isNightTime(hour, sunrise, sunset) {
  // hour, sunrise, sunset in "HH:MM:SS" format
  if (!sunrise || !sunset) {
    const h = parseInt(hour);
    return h < 6 || h >= 19;
  }
  const toMinutes = (t) => {
    const parts = t.split(":");
    return parseInt(parts[0]) * 60 + parseInt(parts[1]);
  };
  const currentMin = toMinutes(hour);
  const sunriseMin = toMinutes(sunrise);
  const sunsetMin = toMinutes(sunset);
  return currentMin < sunriseMin || currentMin >= sunsetMin;
}

function getAnimationType(condition, isNight) {
  const cond = condition.toLowerCase();
  if (isNight && !cond.includes("rain") && !cond.includes("thunder") && !cond.includes("snow")) {
    return "night";
  }
  if (cond.includes("thunder") || cond.includes("storm")) return "thunder";
  if (cond.includes("rain") || cond.includes("shower") || cond.includes("drizzle")) return "rainy";
  if (cond.includes("snow") || cond.includes("ice") || cond.includes("sleet")) return "snow";
  if (cond.includes("cloud") || cond.includes("overcast") || cond.includes("partly")) return "cloudy";
  if (cond.includes("clear") || cond.includes("sunny")) {
    return isNight ? "night" : "sunny";
  }
  if (cond.includes("fog") || cond.includes("mist") || cond.includes("haze")) return "cloudy";
  return isNight ? "night" : "sunny";
}

function showError(msg) {
  errorMessage.textContent = msg;
  errorToast.classList.remove("hidden");
  errorToast.classList.add("show");
  setTimeout(() => {
    errorToast.classList.remove("show");
    setTimeout(() => errorToast.classList.add("hidden"), 400);
  }, 4000);
}

function getUVLabel(uv) {
  if (uv <= 2) return `${uv} Low`;
  if (uv <= 5) return `${uv} Moderate`;
  if (uv <= 7) return `${uv} High`;
  if (uv <= 10) return `${uv} Very High`;
  return `${uv} Extreme`;
}

function getWindDirection(deg) {
  const dirs = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
  return dirs[Math.round(deg / 22.5) % 16];
}

// --- Main Weather Fetch ---

async function getWeather(location) {
  if (!location || !location.trim()) {
    showError("Please enter a city name");
    return;
  }

  try {
    loading.classList.remove("hidden");
    weatherDisplay.classList.add("hidden");
    refreshBtn.classList.add("hidden");

    // Call our Flask backend (API key stays server-side)
    const response = await fetch(`/api/weather?location=${encodeURIComponent(location)}`);
    if (!response.ok) {
      const errData = await response.json().catch(() => null);
      if (response.status === 400) throw new Error(errData?.error || "City not found. Try another name.");
      throw new Error(errData?.error || "Failed to fetch weather data");
    }

    const data = await response.json();
    lastSearchedLocation = location;

    // --- Process current conditions ---
    const current = data.currentConditions;
    const sunrise = current.sunrise;
    const sunset = current.sunset;
    const currentHourStr = current.datetime; // "HH:MM:SS"
    const nightNow = isNightTime(currentHourStr, sunrise, sunset);

    // Update UI — City & Time
    const displayName = data.resolvedAddress || data.address || location;
    cityNameEl.textContent = displayName.split(",")[0].trim();
    currentTimeEl.textContent = formatTime(current.datetimeEpoch);

    // Update UI — Hero
    weatherIconEl.innerHTML = getWeatherSVG(current.conditions, 120, nightNow);
    temperatureEl.textContent = `${Math.round(current.temp)}°`;
    conditionEl.textContent = current.conditions;
    feelsLikeEl.textContent = `Feels like ${Math.round(current.feelslike)}°`;

    // Update UI — Details
    windEl.textContent = `${getWindDirection(current.winddir)} ${Math.round(current.windspeed)} km/h`;
    rainEl.textContent = `${Math.round(current.precipprob || 0)}%`;
    humidityEl.textContent = `${Math.round(current.humidity || 0)}%`;
    uvIndexEl.textContent = getUVLabel(Math.round(current.uvindex || 0));
    dewPointEl.textContent = `${Math.round(current.dew || 0)}°C`;
    visibilityEl.textContent = `${current.visibility ? Math.round(current.visibility) : 'N/A'} km`;

    // Update animation
    const animType = getAnimationType(current.conditions, nightNow);
    animator.setWeather(animType);

    // --- Process hourly forecast ---
    const allHours = [];
    if (data.days) {
      data.days.forEach((day) => {
        if (day.hours) {
          day.hours.forEach((h) => {
            allHours.push({
              ...h,
              daySunrise: day.sunrise,
              daySunset: day.sunset,
            });
          });
        }
      });
    }

    displayForecast(allHours, current.datetimeEpoch, sunrise, sunset);

    // Show weather display
    weatherDisplay.classList.remove("hidden");
    refreshBtn.classList.remove("hidden");

    // Re-trigger animations
    weatherDisplay.style.animation = "none";
    weatherDisplay.offsetHeight; // Force reflow
    weatherDisplay.style.animation = "";

  } catch (error) {
    showError(error.message);
  } finally {
    loading.classList.add("hidden");
  }
}

// --- Display Forecast ---

function displayForecast(allHours, nowEpoch, sunrise, sunset) {
  pastHoursEl.innerHTML = "";
  futureHoursEl.innerHTML = "";

  const pastArr = [];
  const futureArr = [];

  allHours.forEach((hour) => {
    if (hour.datetimeEpoch < nowEpoch) {
      pastArr.push(hour);
    } else {
      futureArr.push(hour);
    }
  });

  // Last 24 past hours
  const past24 = pastArr.slice(-24);
  // Next 24 future hours
  const future24 = futureArr.slice(0, 24);

  // Check if current hour matches any future hour (mark as "now")
  const nowHourEpoch = Math.floor(nowEpoch / 3600) * 3600;

  future24.forEach((hour, index) => {
    const isNow = index === 0;
    const isNight = isNightTime(hour.datetime, hour.daySunrise || sunrise, hour.daySunset || sunset);
    futureHoursEl.appendChild(createHourCard(hour, isNight, isNow));
  });

  past24.forEach((hour) => {
    const isNight = isNightTime(hour.datetime, hour.daySunrise || sunrise, hour.daySunset || sunset);
    pastHoursEl.appendChild(createHourCard(hour, isNight, false));
  });
}

function createHourCard(hour, isNight, isNow) {
  const card = document.createElement("div");
  card.className = `hour-card${isNow ? " now" : ""}`;

  const time = formatTime(hour.datetimeEpoch);
  const iconSVG = getWeatherSVGSmall(hour.conditions, isNight);

  card.innerHTML = `
    <div class="hour-time">${isNow ? "Now" : time}</div>
    <div class="hour-icon">${iconSVG}</div>
    <div class="hour-temp">${Math.round(hour.temp)}°</div>
    <div class="hour-rain">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
        <path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25"/>
        <line x1="8" y1="16" x2="8" y2="20"/><line x1="12" y1="18" x2="12" y2="22"/>
      </svg>
      ${Math.round(hour.precipprob || 0)}%
    </div>
  `;

  return card;
}

// --- Event Listeners ---

searchBtn.addEventListener("click", () => {
  const val = locationInput.value.trim();
  if (val) getWeather(val);
});

locationInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const val = locationInput.value.trim();
    if (val) getWeather(val);
  }
});

currentLocationBtn.addEventListener("click", () => {
  if (navigator.geolocation) {
    const span = currentLocationBtn.querySelector("span");
    if (span) span.textContent = "Locating...";
    currentLocationBtn.disabled = true;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        getWeather(`${pos.coords.latitude},${pos.coords.longitude}`);
        if (span) span.textContent = "My Location";
        currentLocationBtn.disabled = false;
      },
      (err) => {
        showError("Unable to get your location. Please allow location access.");
        if (span) span.textContent = "My Location";
        currentLocationBtn.disabled = false;
      },
      { timeout: 10000 }
    );
  } else {
    showError("Geolocation is not supported by your browser");
  }
});

refreshBtn.addEventListener("click", () => {
  refreshBtn.classList.add("spinning");
  setTimeout(() => refreshBtn.classList.remove("spinning"), 800);

  if (lastSearchedLocation) {
    getWeather(lastSearchedLocation);
  }
});