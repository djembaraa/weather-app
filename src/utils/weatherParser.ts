import { WeatherData } from "@/types/weather";

export const formatTemperature = (temp: number): number => {
  return Math.round(temp);
};

export const getWeatherDescription = (data: WeatherData | null): string => {
  if (!data || !data.weather || data.weather.length === 0) return "";
  return data.weather[0].description;
};
