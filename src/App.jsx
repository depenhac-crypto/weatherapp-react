import { useState } from "react";
import Weather from "./Weather";
import "./App.css";

function App() {
  const [city, setCity] = useState("Melbourne");
  const [searchValue, setSearchValue] = useState("");

  function handleSearch(event) {
    event.preventDefault();
    const nextCity = searchValue.trim();

    if (nextCity) {
      setCity(nextCity);
      setSearchValue("");
    }
  }

  return (
    <div className="weather-app">
      <header className="app-header">
        <a className="brand" href="#" aria-label="Weather Desk home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M7.5 18.5h9a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6-1.3A4.7 4.7 0 0 0 7.5 18.5Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="brand-name">
            weather<span>desk</span>
          </span>
        </a>
        <span className="header-note">A little clarity for your day</span>
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="search"
            placeholder="Search for a city..."
            required
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            className="search-form-input"
            aria-label="Search for a city"
            autoFocus="on"
          />
          <button type="submit" className="search-form-button">
            Search
          </button>
        </form>
      </header>
      <Weather city={city} />
      <footer>
        <span>
          Designed &amp; built by{" "}
          <a
            href="https://github.com/depenhac-crypto/"
            target="_blank"
            rel="noreferrer"
          >
            Christina Watson
          </a>
        </span>
        <span className="footer-links">
          Open source on{" "}
          <a
            href="https://github.com/depenhac-crypto/weatherapp-react"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <span className="footer-separator">·</span> Hosted on{" "}
          <a
            href="https://cw-weatherapp-react.netlify.app/"
            target="_blank"
            rel="noreferrer"
          >
            Netlify
          </a>
        </span>
      </footer>
    </div>
  );
}

export default App;
