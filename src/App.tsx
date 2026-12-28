import style from "./App.module.css";
import { Form } from "./components/Form/Form";
import { Spinner } from "./components/Spinner/Spinner";
import { WeatherDetail } from "./components/WeatherDetail/WeatherDetail";
import useWather from "./hook/useWeather";

function App() {
  const { weather, loading, fetchWeather, hasWeatherData } = useWather();

  return (
    <>
      <h1 className={style.title}>Buscador de clima</h1>

      <div className={style.container}>
        <Form fetchWeather={fetchWeather} />

        {loading && <Spinner />}
        {hasWeatherData && <WeatherDetail weather={weather} />}
      </div>
    </>
  );
}

export default App;
