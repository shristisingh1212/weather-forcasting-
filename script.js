const apiKey = "982109db6f49973546d533571c892305"; // ✅ Your OpenWeather API key

// 🟩 LOGIN HANDLER
document.getElementById('login-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  fetch('login.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
  })
  .then(res => res.text())
  .then(data => {
    if (data.includes("✅")) {
      document.getElementById('login-section').style.display = 'none';
      document.getElementById('weather-section').style.display = 'flex';
      getWeather();
    } else {
      document.getElementById('login-error').style.display = 'block';
    }
  })
  .catch(() => {
    document.getElementById('login-error').style.display = 'block';
  });
});

// 🟦 WEATHER FETCHER
function getWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showWeather, showError);
  } else {
    document.getElementById("weather-info").innerText = "❌ Geolocation not supported.";
  }
}

// 🟦 WEATHER DISPLAY
function showWeather(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      const temp = data.main.temp;
      const desc = data.weather[0].description;
      const humidity = data.main.humidity;
      const wind = data.wind.speed;
      const icon = data.weather[0].icon;

      document.getElementById("weather-info").innerHTML = `
        <strong>Temperature:</strong> ${temp}°C<br>
        <strong>Condition:</strong> ${desc}<br>
        <strong>Humidity:</strong> ${humidity}%<br>
        <strong>Wind:</strong> ${wind} km/h
      `;

      document.getElementById("weather-icon").src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    })
    .catch(() => {
      document.getElementById("weather-info").innerText = "❌ Failed to fetch weather.";
    });
}

// 🟥 LOCATION DENIED
function showError() {
  document.getElementById("weather-info").innerText = "❌ Location access denied.";
}
