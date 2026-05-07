const WeatherCard = ({ weather }) => {
  return (
    <div className="bg-white rounded-3xl shadow-2xl p-10 text-center">
      <h1 className="text-5xl font-bold mb-3">{weather.name}</h1>

      <p className="text-gray-500 text-xl mb-8">
        {weather.weather[0].description}
      </p>

      <div className="text-7xl font-bold text-blue-600 mb-6">
        {Math.round(weather.main.temp)}°C
      </div>

      <div className="grid grid-cols-2 gap-6 mt-8">
        <div className="bg-blue-50 rounded-2xl p-5">
          <p className="text-gray-500">Humidity</p>
          <h2 className="text-3xl font-bold">{weather.main.humidity}%</h2>
        </div>

        <div className="bg-blue-50 rounded-2xl p-5">
          <p className="text-gray-500">Wind Speed</p>
          <h2 className="text-3xl font-bold">{weather.wind.speed} km/h</h2>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
