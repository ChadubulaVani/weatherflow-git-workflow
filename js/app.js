function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

async function getWeather() {
  const city = document.getElementById("city").value.trim();

  const result = document.getElementById("result");

  if (!city) {
    result.innerHTML = `<p class="text-danger">Please enter a city name.</p>`;
    return;
  }

  const apiKey = "fd4f81f3ed58fa771e32ef2e48aa0645";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    result.innerHTML = `<p class="text-warning">Loading weather data...</p>`;

    const response = await fetch(url);

    const data = await response.json();

    if (data.cod !== 200) {
      throw new Error(data.message);
    }

    result.innerHTML = `
            <h4>${data.name}, ${data.sys.country}</h4>
            <h3>${data.main.temp}°C 🌡️</h3>
            <p>${data.weather[0].description}</p>
        `;
  } catch (error) {
    result.innerHTML = `<p class="text-danger">Error: ${error.message}</p>`;
  }
}
