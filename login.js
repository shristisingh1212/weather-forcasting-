async function getWeather() {
  const city = document.getElementById('cityInput').value || 'Srinagar';
  const apiKey = '982109db6f49973546d533571c892305';  // ✅ Tumhara API Key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      document.getElementById('weather-info').innerText = "❌ City not found!";
      document.getElementById('temperature').innerText = '--°C';
      document.getElementById('condition').innerText = '--';
      document.getElementById('humidity').innerText = '--';
      document.getElementById('windSpeed').innerText = '--';
      return;
    }

    const temperature = data.main.temp;
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;
    const condition = data.weather[0].main;
    const icon = data.weather[0].icon;

    // Update UI
    document.getElementById('temperature').innerText = `${temperature}°C`;
    document.getElementById('condition').innerText = condition;
    document.getElementById('humidity').innerText = `${humidity}`;
    document.getElementById('windSpeed').innerText = `${windSpeed}`;

    document.getElementById('weather-info').innerText = `Weather info for ${city}`;
    document.querySelector('.weather-icon').src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
  } catch (error) {
    console.error("Error:", error);
    document.getElementById('weather-info').innerText = "❌ Failed to load data!";
  }
}
