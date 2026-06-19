async function getWeatherData() {

    const city = document.getElementById("cityInput").value.trim();

    if (!city) {
        alert("Please enter a city name");
        return;
    }

    try {

        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
        );

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            alert("City not found");
            return;
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,pressure_msl,wind_speed_10m&daily=sunrise,sunset&timezone=auto`
        );

        const weatherData = await weatherResponse.json();

        document.getElementById("cityName").innerHTML =
            `${location.name}, ${location.country}`;

        document.getElementById("dataResult").innerHTML = `
            <h2>${Math.round(weatherData.current.temperature_2m)}°C</h2>
            <p>Current Temperature</p>
        `;

        const sunrise = new Date(
            weatherData.daily.sunrise[0]
        ).toLocaleTimeString();

        const sunset = new Date(
            weatherData.daily.sunset[0]
        ).toLocaleTimeString();

        document.querySelector(".details-section").innerHTML = `
            <p>💧 Humidity: ${weatherData.current.relative_humidity_2m}%</p>
            <p>🌬 Wind: ${weatherData.current.wind_speed_10m} km/h</p>
            <p>📊 Pressure: ${weatherData.current.pressure_msl} hPa</p>
            <p>🌅 Sunrise: ${sunrise}</p>
            <p>🌇 Sunset: ${sunset}</p>
            <p>📍 Latitude: ${latitude}</p>
            <p>📍 Longitude: ${longitude}</p>
        `;

        changeBackground(weatherData.current.temperature_2m);

    } catch (error) {

        console.error(error);
        alert("Unable to fetch weather data");
    }
}

function changeBackground(temp) {

    if (temp > 30) {

        document.body.style.backgroundImage =
        "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80')";

    } else if (temp > 20) {

        document.body.style.backgroundImage =
        "url('https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=1600&q=80')";

    } else {

        document.body.style.backgroundImage =
        "url('https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=1600&q=80')";
    }
}

function updateClock() {

    const now = new Date();

    const date = now.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    const time = now.toLocaleTimeString("en-IN");

    document.getElementById("currentTime").innerHTML =
        `${date} | ${time}`;
}

updateClock();

setInterval(updateClock, 1000);