document.addEventListener('DOMContentLoaded', async () => {
  const weatherBox = document.querySelector('#weather-info');
  try {
    const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=9.06&longitude=7.49&current_weather=true");
    const data = await response.json();
    const { temperature, windspeed } = data.current_weather;
    weatherBox.textContent = `🌡 ${temperature}°C | 💨 ${windspeed} km/h`;
  } catch {
    weatherBox.textContent = "Unable to load weather data.";
  }
});
