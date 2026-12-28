import style from "./App.module.css";
import { Form } from "./components/Form/Form";
import { WeatherDetail } from "./components/WeatherDetail/WeatherDetail";
import useWather from "./hook/useWeather";

function App() {
  const { weather, fetchWeather, hasWeatherData } = useWather();

  return (
    <>
      <h1 className={style.title}>Buscador de clima</h1>

      <div className={style.container}>
        <Form fetchWeather={fetchWeather} />

        {hasWeatherData && <WeatherDetail weather={weather} />}
      </div>
    </>
  );
}

export default App;
