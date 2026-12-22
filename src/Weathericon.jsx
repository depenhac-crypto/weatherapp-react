import AnimatedWeatherPackage from "react-animated-weather";

const ReactAnimatedWeather =
  AnimatedWeatherPackage.default ?? AnimatedWeatherPackage;

const ICONS_BY_CODE = {
  "01": (isNight) => (isNight ? "CLEAR_NIGHT" : "CLEAR_DAY"),
  "02": (isNight) =>
    isNight ? "PARTLY_CLOUDY_NIGHT" : "PARTLY_CLOUDY_DAY",
  "03": () => "CLOUDY",
  "04": () => "CLOUDY",
  "09": () => "RAIN",
  "10": () => "RAIN",
  "11": () => "RAIN",
  "13": () => "SNOW",
  "50": () => "FOG",
};

function getAnimatedWeatherIcon(condition) {
  const iconCode = condition.icon_url
    ?.match(/(\d{2}[dn])/i)?.[1]
    .toLowerCase();
  const isNight = iconCode?.endsWith("n");
  const iconForCode = iconCode && ICONS_BY_CODE[iconCode.slice(0, 2)];

  if (iconForCode) return iconForCode(isNight);

  const description = condition.description.toLowerCase();

  if (description.includes("sleet")) return "SLEET";
  if (description.includes("snow")) return "SNOW";
  if (description.includes("rain") || description.includes("thunder")) {
    return "RAIN";
  }
  if (
    description.includes("fog") ||
    description.includes("mist") ||
    description.includes("haze")
  ) {
    return "FOG";
  }
  if (description.includes("wind")) return "WIND";
  if (description.includes("clear")) {
    return isNight ? "CLEAR_NIGHT" : "CLEAR_DAY";
  }
  if (description.includes("cloud")) {
    return isNight ? "PARTLY_CLOUDY_NIGHT" : "PARTLY_CLOUDY_DAY";
  }

  return "CLOUDY";
}

export default function WeatherIcon({ condition, className, color, size }) {
  return (
    <span className={className} role="img" aria-label={condition.description}>
      <ReactAnimatedWeather
        icon={getAnimatedWeatherIcon(condition)}
        color={color}
        size={size}
        animate
      />
    </span>
  );
}