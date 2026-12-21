import { useEffect, useState } from "react";
import axios from "axios";

function formatTime(timestamp) {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(timestamp * 1000));
}

function formatDay(timestamp) {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
  }).format(new Date(timestamp * 1000));
}

function secureIconUrl(url) {
  return url.replace(/^http:/, "https:");
}

export default function Weather({ city = "New York" }) {
  const [weather, setWeather] = useState({
    city: null,
    current: null,
    forecast: [],
    error: "",
  });

  useEffect(() => {
    const controller = new AbortController();
    const apiKey = "3eabc2tbo0b9bd341497eabfb905d628";
    const query = encodeURIComponent(city);
    const currentUrl = `https://api.shecodes.io/weather/v1/current?query=${query}&key=${apiKey}&units=metric`;
    const forecastUrl = `https://api.shecodes.io/weather/v1/forecast?query=${query}&key=${apiKey}&units=metric`;

    Promise.all([
      axios.get(currentUrl, { signal: controller.signal }),
      axios.get(forecastUrl, { signal: controller.signal }),
    ])
      .then(([currentResponse, forecastResponse]) => {
        const current = currentResponse.data;
        setWeather({
          city,
          current,
          forecast: forecastResponse.data.daily.slice(0, 5),
          error: "",
        });
      })
      .catch((requestError) => {
        if (axios.isCancel(requestError)) return;
        setWeather({
          city,
          current: null,
          forecast: [],
          error: `Unable to load weather for ${city}.`,
        });
      });

    return () => controller.abort();
  }, [city]);

  const loading = weather.city !== city;
  const current = weather.current;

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
            <h1 className="weather-app-city">
              {current?.city || city}
            </h1>
            {loading ? (
              <p className="weather-app-details">Checking current conditions…</p>
            ) : weather.error ? (
              <p className="weather-app-details" role="alert">
                {weather.error}
              </p>
            ) : (
              <p className="weather-app-details">
                {formatTime(current.time)}, {current.condition.description}
              </p>
            )}
          </div>
          <div className="weather-app-temperature-container">
            {current && (
              <img
                src={secureIconUrl(current.condition.icon_url)}
                className="weather-app-icon"
                alt={current.condition.description}
              />
            )}
            <div className="weather-app-temperature">
              {current ? Math.round(current.temperature.current) : "—"}
            </div>
            <div className="weather-app-unit">°C</div>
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
                {current
                  ? `${Math.round(current.wind.speed * 3.6)} km/h`
                  : "—"}
              </strong>
            </span>
          </div>
        </div>
      </section>

      <section className="forecast-section" aria-labelledby="forecast-heading">
        <div className="forecast-heading">
          <div>
            <p className="eyebrow">PLAN AHEAD</p>
            <h2 id="forecast-heading">The week ahead</h2>
          </div>
          <span className="forecast-note">5-day forecast</span>
        </div>
        {loading ? (
          <p className="forecast-status">Loading forecast…</p>
        ) : weather.error ? (
          <p className="forecast-status" role="alert">
            Forecast unavailable.
          </p>
        ) : (
          <div className="weather-forecast">
            {weather.forecast.map((day) => (
              <div className="weather-forecast-day" key={day.time}>
                <div className="weather-forecast-date">
                  {formatDay(day.time)}
                </div>
                <img
                  src={secureIconUrl(day.condition.icon_url)}
                  className="weather-forecast-icon"
                  alt={day.condition.description}
                />
                <div className="weather-forecast-temperatures">
                  <div className="weather-forecast-temperature">
                    <strong>{Math.round(day.temperature.maximum)}°</strong>
                  </div>
                  <div className="weather-forecast-temperature">
                    {Math.round(day.temperature.minimum)}°
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
