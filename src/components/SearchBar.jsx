const SearchBar = ({ city, setCity, fetchWeather }) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8">
      <input
        type="text"
        placeholder="Search city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="flex-1 px-5 py-4 rounded-2xl border border-black-300 outline-none text-lg shadow-sm focus:ring-2 focus:ring-blue-500"
      />

      <button
        onClick={fetchWeather}
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold transition"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;
