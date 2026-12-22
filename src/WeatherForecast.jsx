import { useEffect, useState } from "react";
import axios from "axios";
import WeatherIcon from "./Weathericon.jsx";
import WeatherTemp from "./WeatherTemp.jsx";

function formatDay(timestamp, timeZone) {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    timeZone,
  }).format(new Date(timestamp * 1000));
}

export default function WeatherForecast({
  coordinates,
  loading: weatherLoading,
  unit,
  timeZone,
}) {
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!coordinates) {
      setForecast(null);
      setLoading(false);
      setError(false);
      return undefined;
    }

    const controller = new AbortController();
    const apiKey = "3eabc2tbo0b9bd341497eabfb905d628";
    const apiUrl =
      `https://api.shecodes.io/weather/v1/forecast?lon=${coordinates.lon}` +
      `&lat=${coordinates.lat}&key=${apiKey}&units=metric`;

    setForecast(null);
    setLoading(true);
    setError(false);

    async function loadForecast() {
      try {
        const response = await axios.get(apiUrl, {
          signal: controller.signal,
        });
        const dailyForecast = response.data.daily;

        if (!Array.isArray(dailyForecast)) {
          throw new Error("Forecast response did not contain daily data.");
        }

        setForecast(dailyForecast.slice(0, 5));
      } catch (requestError) {
        if (axios.isCancel(requestError)) return;
        setError(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadForecast();

    return () => controller.abort();
  }, [coordinates]);

  const isLoading = weatherLoading || loading;

  return (
    <>
      <div className="forecast-heading">
        <div>
          <p className="plan-heading">PLAN AHEAD</p>
          <h2 id="forecast-heading">The week ahead</h2>
        </div>
        <span className="forecast-note">5-day forecast</span>
      </div>
      {isLoading ? (
        <p className="forecast-status">Loading forecast…</p>
      ) : error ? (
        <p className="forecast-status" role="alert">
          Forecast unavailable.
        </p>
      ) : forecast ? (
        <div className="weather-forecast">
          {forecast.map((day) => (
            <div className="weather-forecast-day" key={day.time}>
              <div className="weather-forecast-date">
                {formatDay(day.time, timeZone)}
              </div>
              <WeatherIcon
                condition={day.condition}
                className="weather-forecast-icon"
                color="#138b78"
                size={54}
              />
              <div className="weather-forecast-temperatures">
                <strong>
                  <WeatherTemp celsius={day.temperature.maximum} unit={unit} />
                </strong>
                <WeatherTemp celsius={day.temperature.minimum} unit={unit} />
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
}
