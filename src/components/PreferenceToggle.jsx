import React from "react";
import { usePreferences } from "../context/PreferencesContext.jsx";

// Exposes both persisted preferences: temperature unit and theme.
// Either one alone satisfies the assignment's "toggle" requirement;
// both are included here to show the same Local Storage pattern twice.
export default function PreferenceToggle() {
  const { unit, toggleUnit, theme, toggleTheme } = usePreferences();

  return (
    <div className="preference-toggle">
      <button type="button" onClick={toggleUnit}>
        Switch to &deg;{unit === "C" ? "F" : "C"}
      </button>
      <button type="button" onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
}
