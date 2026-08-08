import React, { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";

const PreferencesContext = createContext(null);

// Wraps the whole app so any page/component can read or update the
// temperature unit and theme, with both values persisted to Local Storage.
export function PreferencesProvider({ children }) {
  const [unit, setUnit] = useLocalStorage("weatherApp.unit", "C");
  const [theme, setTheme] = useLocalStorage("weatherApp.theme", "light");

  const toggleUnit = () => setUnit((prev) => (prev === "C" ? "F" : "C"));
  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  const value = { unit, setUnit, toggleUnit, theme, setTheme, toggleTheme };

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used inside a PreferencesProvider");
  }
  return ctx;
}
