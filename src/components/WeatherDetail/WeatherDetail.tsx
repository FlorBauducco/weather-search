import type { Weather } from "../../hook/useWeather";

type WeatherDetailProps = {
  weather: Weather;
};

export const WeatherDetail = ({ weather }: WeatherDetailProps) => {
  return <div>WeatherDetail</div>;
};
