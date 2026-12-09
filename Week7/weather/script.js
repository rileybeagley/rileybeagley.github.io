
document.addEventListener("DOMContentLoaded", getLocation);
document.getElementById("refresh").addEventListener("click", getLocation);

//user location
async function getLocation() {
    document.getElementById("message").innerHTML = "Finding your location...";

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            async function(position) {
                let lat = position.coords.latitude;
                let long = position.coords.longitude;

                await getLocationName(lat, long);
                getWeather(lat, long);
            },
            function(error) {
                document.getElementById("message").innerHTML =
                    "Unable to retrieve your location. Please allow location access.";
            }
        );
    }
    else {
        document.getElementById("message").innerHTML =
            "Geolocation is not supported by your browser.";
    }
}

//use location to get city name
async function getLocationName(lat, long) {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${long}&format=jsonv2`;

    try {
        const response = await fetch(url);
        const json = await response.json();

        let address = json.address;
        let city = address.city || address.town || address.village || address.municipality || address.county;
        let state = address.state;

        if (city && state) {
            document.getElementById("locationName").innerHTML =
                `${city}, ${state}`;
        }
        else {
            document.getElementById("locationName").innerHTML =
                city || "Your Current Location";
        }
    }
    catch (error) {
        console.error(error.message);
        document.getElementById("locationName").innerHTML =
            "Your Current Location";
    }
}

//reset
function clearData() {
    document.getElementById("highlow").innerHTML = "";
}

//get weather using lat and long
async function getWeather(lat, long) {
    clearData();

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&daily=temperature_2m_max,temperature_2m_min,weather_code,sunrise,sunset&forecast_days=7&temperature_unit=fahrenheit&timezone=auto`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            console.log(`Server status: ${response.status}`);
        }
        const json = await response.json();
        generateCard(json.daily);
        document.getElementById("message").innerHTML = "";
    }
    catch (error) {
        console.error(error.message);
        document.getElementById("message").innerHTML =
            "Unable to retrieve weather information. Please try again.";
    }
}

//weather cards
function generateCard(daily) {
    for (let y = 0; y < 7; y++) {
        let date = new Date(daily.time[y] + "T12:00:00");
        let day = date.toLocaleDateString("en-US", {
            weekday: "long"
        });
        document.getElementById("highlow").innerHTML +=
            `<div class="weatherCard">
                <h3>${day}</h3>
                <span>${generateEmojii(daily.weather_code[y])}</span>
                <div class="temperatures">
                    <p><strong>High:</strong> ${daily.temperature_2m_max[y]}°F</p>
                    <p><strong>Low:</strong> ${daily.temperature_2m_min[y]}°F</p>
                </div>
                <div class="sunTimes">
                    <p>🌅 Sunrise: <strong>${formatTime(daily.sunrise[y])}</strong></p>
                    <p>🌇 Sunset: <strong>${formatTime(daily.sunset[y])}</strong></p>
                </div>
            </div>`;
    }
}

//sunrise and sunset
function formatTime(time) {
    let hours = Number(time.split("T")[1].split(":")[0]);
    let minutes = time.split("T")[1].split(":")[1];
    let ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${hours}:${minutes} ${ampm}`;
}

//weather emojis
function generateEmojii(weatherCode) {
    switch (weatherCode) {
    case 0:
      return "☀️"; // Clear sky
    case 1:
    case 2:
    case 3:
      return "🌤️"; // Mainly clear, partly cloudy, and overcast
    case 45:
    case 48:
      return "🌫️"; // Fog and depositing rime fog
    case 51:
    case 53:
    case 55:
      return "🌦️"; // Drizzle: Light, moderate, and dense intensity
    case 56:
    case 57:
      return "🌧️"; // Freezing Drizzle: Light and dense intensity
    case 61:
    case 63:
    case 65:
      return "🌧️"; // Rain: Slight, moderate and heavy intensity
    case 66:
    case 67:
      return "🌨️"; // Freezing Rain: Light and heavy intensity
    case 71:
    case 73:
    case 75:
      return "❄️"; // Snow fall: Slight, moderate, and heavy intensity
    case 77:
      return "🌨️"; // Snow grains
    case 80:
    case 81:
    case 82:
      return "⛈️"; // Rain showers: Slight, moderate, and violent
    case 85:
    case 86:
      return "🌨️"; // Snow showers slight and heavy
    case 95:
      return "⛈️"; // Thunderstorm: Slight or moderate
    case 96:
    case 99:
      return "🌩️"; // Thunderstorm with slight and heavy hail
    default:
      return "🌡️"; // Unknown
    }
}
