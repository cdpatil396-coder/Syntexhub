import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("Mumbai");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "YOUR_API_KEY";

  // Fetch Weather Data
  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError("");

      // Current Weather API
      const weatherResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!weatherResponse.ok) {
        throw new Error("City not found");
      }

      const weatherData = await weatherResponse.json();

      // Forecast API
      const forecastResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );

      const forecastData = await forecastResponse.json();

      setWeather(weatherData);

      // Get only first 5 forecasts
      setForecast(forecastData.list.slice(0, 5));

      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  // useEffect runs on first render
  useEffect(() => {
    fetchWeather();
  }, []);

  return (
    <div className="app">
      <div className="weather-card">
        <h1>🌤 Weather App</h1>

        {/* Search */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button onClick={fetchWeather}>
            Search
          </button>
        </div>

        {/* Loading */}
        {loading && <p>Loading...</p>}

        {/* Error */}
        {error && <p className="error">{error}</p>}

        {/* Current Weather */}
        {weather && !loading && (
          <div className="weather-info">
            <h2>{weather.name}</h2>

            <h3>
              {Math.round(weather.main.temp)}°C
            </h3>

            <p>
              {weather.weather[0].description}
            </p>

            <div className="details">
              <p>💧 Humidity: {weather.main.humidity}%</p>
              <p>🌬 Wind: {weather.wind.speed} km/h</p>
            </div>
          </div>
        )}

        {/* Forecast */}
        <div className="forecast">
          {forecast.map((item, index) => (
            <div className="forecast-card" key={index}>
              <p>
                {new Date(item.dt_txt).toLocaleTimeString()}
              </p>

              <h4>
                {Math.round(item.main.temp)}°C
              </h4>

              <p>
                {item.weather[0].main}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;