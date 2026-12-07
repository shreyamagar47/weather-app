
import { useEffect, useState } from "react";

const cities = {
  Kathmandu: [27.7172, 85.3240],
  London: [51.5072, -0.1276],
  Tokyo: [35.6762, 139.6503],
  Sydney: [-33.8688, 151.2093],
  "New York": [40.7128, -74.0060]
};

function Home() {
  const [city, setCity] = useState("Kathmandu");
  const [weather, setWeather] = useState(null);
  const [unit, setUnit] = useState(
    localStorage.getItem("weatherUnit") || "C"
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchWeather() {
      setLoading(true);
      setError("");

      try {
        const [lat, lon] = cities[city];

        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code`
        );

        if (!response.ok) throw new Error("Unable to get weather data.");

        const data = await response.json();
        setWeather(data.current);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [city]);

  const condition = (code) => {
    if (code === 0) return "Clear Sky";
    if (code <= 3) return "Cloudy";
    if (code <= 48) return "Foggy";
    if (code <= 67) return "Rainy";
    if (code <= 77) return "Snowy";
    if (code <= 82) return "Rain Showers";
    return "Thunderstorm";
  };

  function changeUnit(value) {
    setUnit(value);
    localStorage.setItem("weatherUnit", value);
  }

  return (
    <div className="weather-container">
      <h1>Weather Dashboard</h1>
      <p>Check the current weather around the world.</p>

      <label htmlFor="city">Choose a city:</label>
      <select
        id="city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      >
        {Object.keys(cities).map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>

      <div className="unit-buttons">
        <button onClick={() => changeUnit("C")}>Celsius</button>
        <button onClick={() => changeUnit("F")}>Fahrenheit</button>
      </div>

      {loading && <p>Loading weather...</p>}
      {error && <p>{error}</p>}

      {weather && !loading && (
        <div className="weather-card">
          <h2>{city}</h2>
          <h1>
            {unit === "C"
              ? weather.temperature_2m
              : (weather.temperature_2m * 9 / 5 + 32).toFixed(1)}
            °{unit}
          </h1>
          <p>Conditions: {condition(weather.weather_code)}</p>
          <p>Humidity: {weather.relative_humidity_2m}%</p>
        </div>
      )}
    </div>
  );
}

export default Home;
