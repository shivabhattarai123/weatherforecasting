import { useEffect, useState } from "react";
import "../index.css";

const CITIES = [
  { name: "Kathmandu", country: "Nepal", lat: 27.7172, lon: 85.324 },
  { name: "Pokhara", country: "Nepal", lat: 28.2096, lon: 83.9856 },
  { name: "Jomsom", country: "Mustang, Nepal", lat: 28.7809, lon: 83.7259 },
  { name: "Beni", country: "Myagdi, Nepal", lat: 28.35, lon: 83.5833 },
  { name: "Baglung", country: "Nepal", lat: 28.2667, lon: 83.6 },
  { name: "New Delhi", country: "India", lat: 28.6139, lon: 77.209 },
  { name: "New York", country: "USA", lat: 40.7128, lon: -74.006 },
  { name: "London", country: "UK", lat: 51.5074, lon: -0.1278 },
  { name: "Berlin", country: "Germany", lat: 52.52, lon: 13.405 },
];

function Home() {
  const [city, setCity] = useState(0);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [unit, setUnit] = useState("C");
  const [dark, setDark] = useState(false);

  const selectedCity = CITIES[city];

  useEffect(() => {
    setLoading(true);

    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${selectedCity.lat}&longitude=${selectedCity.lon}&current=temperature_2m,relative_humidity_2m,weather_code`
    )
      .then((res) => res.json())
      .then((data) => {
        setWeather(data.current);
        setLoading(false);
      });
  }, [city]);

  function temperature() {
    if (unit === "F") {
      return (weather.temperature_2m * 9) / 5 + 32;
    }

    return weather.temperature_2m;
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: dark ? "#222" : "#f5f7fa",
        color: dark ? "white" : "black",
        padding: "1px 30px",
      }}
    >
      <main>
        <h1>Weather Dashboard</h1>

        <div className="select-box">
          <label>Select City:</label>

          <select
            value={city}
            onChange={(e) => setCity(Number(e.target.value))}
            style={{
              background: dark ? "#444" : "white",
              color: dark ? "white" : "black",
            }}
          >
            {CITIES.map((city, index) => (
              <option value={index} key={city.name}>
                {city.name}, {city.country}
              </option>
            ))}
          </select>

          <button onClick={() => setUnit(unit === "C" ? "F" : "C")}>
            °{unit === "C" ? "F" : "C"}
          </button>

          <button onClick={() => setDark(!dark)}>
            {dark ? "Light" : "Dark"}
          </button>
        </div>

        {loading ? (
          <p>Loading weather...</p>
        ) : (
          <div
            className="weather-card"
            style={{
              background: dark ? "#333" : "#e5eefb",
              color: dark ? "white" : "black",
            }}
          >
            <h2>
              {selectedCity.name}, {selectedCity.country}
            </h2>

            <h3>
              {temperature().toFixed(1)} °{unit}
            </h3>

            <p>Humidity: {weather.relative_humidity_2m}%</p>

            <p>Weather Code: {weather.weather_code}</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default Home;