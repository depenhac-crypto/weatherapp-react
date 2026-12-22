import { useEffect, useState } from "react";
import axios from "axios";
import tzLookup from "tz-lookup";
import WeatherIcon from "./Weathericon.jsx";
import WeatherTemp from "./WeatherTemp.jsx";
import WeatherForecast from "./WeatherForecast.jsx";

function formatTime(timestamp, timeZone) {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    hour: "numeric",
    minute: "2-digit",
    timeZone,
  }).format(new Date(timestamp * 1000));
}

export default function Weather({ city }) {
  const [unit, setUnit] = useState("celsius");
  const [weather, setWeather] = useState({
    city: null,
    current: null,
    coordinates: null,
    timeZone: null,
    error: "",
  });

  useEffect(() => {
    const controller = new AbortController();
    const apiKey = "3eabc2tbo0b9bd341497eabfb905d628";
    const query = encodeURIComponent(city);
    const currentUrl = `https://api.shecodes.io/weather/v1/current?query=${query}&key=${apiKey}&units=metric`;

    async function loadWeather() {
      try {
        const currentResponse = await axios.get(currentUrl, {
          signal: controller.signal,
        });
        const current = currentResponse.data;
        const currentCoordinates = current.coordinates;
        const latitude = currentCoordinates.latitude ?? currentCoordinates.lat;
        const longitude =
          currentCoordinates.longitude ?? currentCoordinates.lon;

        setWeather({
          city,
          current,
          coordinates: { lat: latitude, lon: longitude },
          timeZone: tzLookup(latitude, longitude),
          error: "",
        });
      } catch (requestError) {
        if (axios.isCancel(requestError)) return;
        setWeather({
          city,
          current: null,
          coordinates: null,
          timeZone: null,
          error: `Unable to load weather for ${city}.`,
        });
      }
    }

    loadWeather();

    return () => controller.abort();
  }, [city]);

  const loading = weather.city !== city;
  const current = loading ? null : weather.current;

  return (
    <main>
      <section
        className="current-weather"
        aria-label="Current weather"
        aria-live="polite"
      >
        <div className="weather-app-data">
          <div className="weather-app-copy">
            <p className="eyebrow">
              <span className="live-dot" />
              CURRENT WEATHER
            </p>
            <h1 className="weather-app-city">{current?.city || city}</h1>
            {loading ? (
              <p className="weather-app-details">
                Checking current conditions…
              </p>
            ) : weather.error ? (
              <p className="weather-app-details" role="alert">
                {weather.error}
              </p>
            ) : (
              <p className="weather-app-details">
                {formatTime(current.time, weather.timeZone)},{" "}
                {current.condition.description}
              </p>
            )}
          </div>
          <div className="weather-app-temperature-container">
            {current && (
              <WeatherIcon
                condition={current.condition}
                className="weather-app-icon"
                color="#a4f0d7"
                size={78}
              />
            )}
            <WeatherTemp
              celsius={current?.temperature.current}
              unit={unit}
              onUnitChange={setUnit}
              valueClassName="weather-app-temperature"
              unitClassName="weather-app-unit"
            />
          </div>
        </div>
        <div className="weather-highlights">
          <div className="highlight">
            <span className="highlight-label">HUMIDITY</span>
            <span className="highlight-value">
              <strong>
                {current ? `${current.temperature.humidity}%` : "—"}
              </strong>
            </span>
          </div>
          <div className="highlight">
            <span className="highlight-label">WIND</span>
            <span className="highlight-value">
              <strong>
                {current ? `${Math.round(current.wind.speed * 3.6)} km/h` : "—"}
              </strong>
            </span>
          </div>
        </div>
      </section>

      <section className="forecast-section" aria-labelledby="forecast-heading">
        <WeatherForecast
          coordinates={loading ? null : weather.coordinates}
          loading={loading || Boolean(weather.error)}
          unit={unit}
          timeZone={weather.timeZone}
        />
      </section>
    </main>
  );
}
