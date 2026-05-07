import { useEffect, useState } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
function App() {
  const [city, setCity] = useState("Bangalore");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "c9a39156ab1fcd5e82097ffd487fbe0e";

  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
      );

      setWeather(response.data);
    } catch (err) {
      setError("City not found");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white-300 to-blue-500 flex justify-center items-center px-5 py-10">
      <div className="w-full max-w-3xl">
        <div className="text-center mb-10 text-green-600">
          <h1 className="text-6xl font-bold mb-4">Weather Dashboard App</h1>

          <p className="text-xl text-orange-500">
            Real-time weather updates using React & API
          </p>
        </div>

        <SearchBar city={city} setCity={setCity} fetchWeather={fetchWeather} />

        {loading && (
          <div className="bg-white rounded-2xl p-10 text-center text-2xl font-semibold">
            Loading...
          </div>
        )}

        {error && (
          <div className="bg-red-500 text-white p-5 rounded-2xl text-center text-lg">
            {error}
          </div>
        )}

        {weather && !loading && <WeatherCard weather={weather} />}
      </div>
    </div>
  );
}

export default App;
