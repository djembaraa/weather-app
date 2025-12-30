import { useState, useEffect } from "react";
import { WeatherData } from "@/types/weather";
import { getWeatherData } from "@/services/weatherService";

export const useWeather = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fetchWeather = async (city: string) => {
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const data = await getWeatherData(city);
      setWeather(data);
      localStorage.setItem("lastCity", city);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const LastCity = localStorage.getItem("lastCity");
    if (LastCity) {
      fetchWeather(LastCity);
    }
  }, []);

  return { weather, loading, error, fetchWeather };
};
