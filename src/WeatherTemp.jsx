export default function WeatherTemp({
  celsius,
  unit,
  onUnitChange,
  valueClassName,
  unitClassName,
}) {
  const temperature =
    unit === "fahrenheit" ? (celsius * 9) / 5 + 32 : celsius;
  const value = Number.isFinite(celsius) ? Math.round(temperature) : "—";
  const unitSymbol = unit === "fahrenheit" ? "°F" : "°C";

  if (onUnitChange) {
    return (
      <>
        <span className={valueClassName}>{value}</span>
        <div className={unitClassName} aria-label="Temperature units">
          <button
            type="button"
            aria-pressed={unit === "celsius"}
            onClick={() => onUnitChange("celsius")}
          >
            °C
          </button>
          <span aria-hidden="true">|</span>
          <button
            type="button"
            aria-pressed={unit === "fahrenheit"}
            onClick={() => onUnitChange("fahrenheit")}
          >
            °F
          </button>
        </div>
      </>
    );
  }

  return <span className={valueClassName}>{value}{unitSymbol}</span>;
}
