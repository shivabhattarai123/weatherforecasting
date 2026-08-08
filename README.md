# Multi-Page Weather App

A responsive, client-side weather dashboard built with React and React
Router. The app fetches live weather data for a selectable list of global
cities and persists the user's temperature-unit and theme preferences in
the browser's Local Storage.

## Live Features

- Three routed views (`/`, `/about`, `/contact`) navigated with React
  Router — no full-page reloads.
- A shared `Navbar` visible on every page.
- On mount, the Home page automatically fetches weather for a default
  city (Kathmandu) via a `useEffect` hook.
- A controlled `<select>` dropdown lists six global cities (Kathmandu,
  New York, London, Tokyo, Sydney, Cape Town). Choosing a new city
  triggers a fresh `fetch` call for that city's live temperature,
  humidity, and conditions.
- A Celsius/Fahrenheit toggle and a Dark/Light theme toggle, both synced
  to Local Storage so preferences survive page refreshes and browser
  restarts.
- An accessible Contact form with every input explicitly paired to a
  `<label>` via matching `htmlFor`/`id` attributes.

## API Choice

This project uses the **Open-Meteo Forecast API**
(`https://api.open-meteo.com/v1/forecast`) instead of OpenWeatherMap.
Open-Meteo was chosen because it is a free, fully public REST API that
requires **no API key and no account signup**, which keeps the project
easy to run and grade without exposing or managing secrets. Each city's
coordinates are stored locally in `src/data/cities.js` and sent to the
endpoint's `latitude`/`longitude` query parameters along with a
`current=temperature_2m,relative_humidity_2m,weather_code` parameter.
The numeric `weather_code` returned by the API is translated into a
human-readable condition (e.g., "Partly cloudy") using the WMO weather
code table documented in the Open-Meteo docs.

## Project Structure

```
src/
  components/
    Navbar.jsx           shared navigation bar
    WeatherCard.jsx       displays temperature, humidity, conditions
    PreferenceToggle.jsx  unit + theme toggle buttons
  context/
    PreferencesContext.jsx  app-wide unit/theme state (Local Storage backed)
  data/
    cities.js             city list + WMO weather-code lookup
  hooks/
    useLocalStorage.js    generic Local-Storage-backed useState hook
  pages/
    Home.jsx               weather dashboard + city selector
    About.jsx               static build-stack summary
    Contact.jsx             accessible contact form
  App.jsx
  main.jsx
  index.css
```

## Local Setup

Requires Node.js 18+ and npm.

```bash
npm install
npm run dev
```

The dev server prints a local URL (typically `http://localhost:5173`).
Open it in a browser to use the app.

To create a production build:

```bash
npm run build
npm run preview
```

## Environment Variables / API Keys

**None required.** The Open-Meteo endpoint used here is public and
unauthenticated, so there is no `.env` file or API key to configure.
