//script 
const apiKey = "YOUR_API_KEY";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const loadingText = document.getElementById("loading");
const errorText = document.getElementById("error");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");

searchBtn.addEventListener("click", async () => {
    const city = cityInput.value.trim();

    if (!city) {
        errorText.textContent = "Please enter a city name";
        return;
    }

    try {
        errorText.textContent = "";
        loadingText.textContent = "Loading...";

        const data = await getWeather(city);

        loadingText.textContent = "";

        cityName.textContent = data.name;
        temperature.textContent =
            `Temperature: ${data.main.temp} °C`;
        description.textContent =
            `Weather: ${data.weather[0].description}`;

    } catch (err) {
        loadingText.textContent = "";
        errorText.textContent = "City not found or network error";
    }
});

async function getWeather(city) {
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
        throw new Error("Request failed");
    }

    return await response.json();
}