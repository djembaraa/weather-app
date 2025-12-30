import { WeatherData } from "@/types/weather";
import styles from "./WeatherGrid.module.css";

interface Props {
  data: WeatherData;
}

export default function WeatherGrid({ data }: Props) {
  return (
    <div className={styles.bentoGrid}>
      <div className={`${styles.card} ${styles.mainCard}`}>
        <div className={styles.cardHeader}>
          <h2>{data.name}</h2>
          <span className={styles.country}>{data.sys.country}</span>
        </div>
        <div className={styles.tempWrapper}>
          <img
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`}
            alt="icon"
            className={styles.weatherIcon}
          />
          <span className={styles.temp}>{Math.round(data.main.temp)}°</span>
        </div>
        <p className={styles.desc}>{data.weather[0].description}</p>
      </div>

      <div className={styles.card}>
        <span className={styles.label}>Humidity</span>
        <div className={styles.value}>{data.main.humidity}%</div>
        <div className={styles.bar}>
          <div style={{ width: `${data.main.humidity}%` }}></div>
        </div>
      </div>

      <div className={styles.card}>
        <span className={styles.label}>Wind</span>
        <div className={styles.value}>
          {data.wind.speed} <span className={styles.unit}>m/s</span>
        </div>
      </div>

      <div className={styles.card}>
        <span className={styles.label}>Feels Like</span>
        <div className={styles.value}>{Math.round(data.main.feels_like)}°</div>
      </div>

      <div className={styles.card}>
        <span className={styles.label}>Visibility</span>
        <div className={styles.value}>
          {data.visibility / 1000} <span className={styles.unit}>km</span>
        </div>
      </div>
    </div>
  );
}
