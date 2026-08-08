import React from "react";
import { usePreferences } from "../context/PreferencesContext.jsx";

function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

export default function WeatherCard({ city, weather, loading, error }) {
  const { unit } = usePreferences();

  if (loading) {
    return (
      <div className="weather-card" role="status">
        <p>Loading weather for {city.name}...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="weather-card weather-card--error" role="alert">
        <p>Could not load weather for {city.name}: {error}</p>
      </div>
    );
  }

  if (!weather) return null;

  const displayTemp =
    unit === "C" ? weather.temperature : celsiusToFahrenheit(weather.temperature);

  return (
    <div className="weather-card">
      <h2>
        {city.name}, {city.country}
      </h2>
      <p className="weather-temp">
        {displayTemp.toFixed(1)}&deg; {unit}
      </p>
      <p>Humidity: {weather.humidity}%</p>
      <p>Conditions: {weather.conditions}</p>
    </div>
  );
}
