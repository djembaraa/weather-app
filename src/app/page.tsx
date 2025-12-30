"use client";

import { useState, FormEvent, ChangeEvent } from "react";
import styles from "./page.module.css";
import { useWeather } from "@/hooks/useWeather";

import Navbar from "@/components/Navbar";
import WeatherGrid from "@/components/WeatherGrid";

export default function Home() {
  const { weather, loading, error, fetchWeather } = useWeather();

  const [cityInput, setCityInput] = useState<string>("");
  const [isDarkMode, setIsDarkMode] = useState(false);

  const getBackgroundClass = () => {
    if (isDarkMode) return styles.darkMode;

    if (!weather) return styles.heroBg;

    const condition = weather.weather[0].main.toLowerCase();

    if (condition.includes("clear")) return styles.clearBg;
    if (condition.includes("cloud")) return styles.cloudBg;
    if (
      condition.includes("rain") ||
      condition.includes("drizzle") ||
      condition.includes("thunder")
    )
      return styles.rainBg;
    if (condition.includes("snow")) return styles.rainBg

    return styles.heroBg;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (cityInput.trim()) {
      fetchWeather(cityInput);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCityInput(e.target.value);
  };

  return (
    <main className={`${styles.main} ${getBackgroundClass()}`}>
      <Navbar
        isDarkMode={isDarkMode}
        toggleTheme={() => setIsDarkMode(!isDarkMode)}
      />

      <div className={styles.contentWrapper}>
        <section className={styles.heroSection}>
          <h1 className={styles.headline}>
            {weather ? weather.name : "Forecast Intelligence."}
          </h1>

          <p className={styles.subheadline}>
            {weather
              ? `Current weather conditions in ${weather.sys.country}`
              : "Experience hyper-local weather data with our immersive bento-grid interface. Designed for precision."}
          </p>

          <form onSubmit={handleSubmit} className={styles.searchForm}>
            <input
              type="text"
              placeholder="Search city (e.g. Jakarta, Tokyo)..."
              value={cityInput}
              onChange={handleInputChange}
              className={styles.input}
            />
            <button type="submit" className={styles.submitBtn}>
              {loading ? "Scanning..." : "Explore"}
            </button>
          </form>

          {error && <div className={styles.error}>{error}</div>}
        </section>

        {weather && !loading && (
          <section className={styles.resultSection}>
            <WeatherGrid data={weather} />
          </section>
        )}
      </div>

      <footer className={styles.footer}>
        © 2025 Atmosphere Inc. Engineered with Next.js & TypeScript.
      </footer>
    </main>
  );
}
