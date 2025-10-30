// __define-ocg__
import { useState, useEffect } from "react";

interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  windspeed: number;
  weathercode: number;
}

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const varOcg = "SeeWeatherNoFramer"; // required variable

  const getWeatherInfo = (code: number) => {
    const map: Record<number, { text: string; bg: string; emoji: string }> = {
      0: {
        text: "Clear Sky",
        bg: "from-yellow-400 to-orange-500",
        emoji: "☀️",
      },
      1: {
        text: "Mainly Clear",
        bg: "from-yellow-300 to-blue-400",
        emoji: "🌤️",
      },
      2: {
        text: "Partly Cloudy",
        bg: "from-blue-400 to-gray-400",
        emoji: "🌥️",
      },
      3: { text: "Overcast", bg: "from-gray-400 to-gray-700", emoji: "☁️" },
      45: { text: "Fog", bg: "from-gray-300 to-gray-500", emoji: "🌫️" },
      51: { text: "Light Drizzle", bg: "from-sky-300 to-sky-500", emoji: "🌦️" },
      61: { text: "Rainy", bg: "from-sky-500 to-blue-700", emoji: "🌧️" },
      71: { text: "Snowy", bg: "from-cyan-200 to-blue-300", emoji: "❄️" },
      95: {
        text: "Thunderstorm",
        bg: "from-gray-700 to-indigo-800",
        emoji: "⛈️",
      },
    };
    return (
      map[code] || {
        text: "Unknown",
        bg: "from-blue-300 to-indigo-400",
        emoji: "🌈",
      }
    );
  };

  const fetchWeather = async () => {
    setError("");
    setWeather(null);

    if (!city) {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      );
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found!");
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherData = await weatherRes.json();

      setWeather({
        city: name,
        country,
        temperature: weatherData.current_weather.temperature,
        windspeed: weatherData.current_weather.windspeed,
        weathercode: weatherData.current_weather.weathercode,
      });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const background = weather
    ? getWeatherInfo(weather.weathercode).bg
    : "from-sky-400 to-indigo-500";

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center bg-gradient-to-br ${background} transition-all duration-700 text-white p-6`}
    >
      <div className="text-center mb-8 animate-fade-in">
        <h1 className="text-5xl font-extrabold tracking-tight mb-2 drop-shadow-lg">
          🌦️ Weather Now
        </h1>
        <p className="text-white/90 text-lg">
          Get instant weather updates, anywhere.
        </p>
      </div>

      <div className="w-full max-w-md bg-white/20 backdrop-blur-md rounded-3xl shadow-2xl border border-white/30 p-6 text-center transition-transform duration-500 hover:scale-[1.02] hover:shadow-2xl">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
            className="flex-1 px-4 py-2 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-500"
          />
          <button
            onClick={fetchWeather}
            className="bg-blue-600 hover:bg-blue-700 transition px-6 py-2 rounded-xl text-white font-semibold shadow-md"
          >
            {loading ? "Loading..." : "Search"}
          </button>
        </div>

        {error && (
          <p className="text-red-200 font-semibold animate-pulse">{error}</p>
        )}

        {weather && (
          <div className="mt-6 bg-white/30 rounded-2xl p-6 shadow-inner border border-white/20 transition-all duration-700 animate-fade-in">
            <h2 className="text-2xl font-bold mb-1">
              {weather.city}, {weather.country}
            </h2>
            <p className="text-sm opacity-80 mb-3">
              {new Date().toLocaleDateString()}
            </p>
            <p className="text-6xl font-extrabold mb-2 animate-bounce">
              {getWeatherInfo(weather.weathercode).emoji} {weather.temperature}
              °C
            </p>
            <p className="text-xl mb-2">
              {getWeatherInfo(weather.weathercode).text}
            </p>
            <p className="text-sm opacity-90">
              💨 Wind: {weather.windspeed} km/h
            </p>
          </div>
        )}
      </div>

      <footer className="mt-10 text-white/80 text-sm">
        Built with ❤️ by Kaunain Fatma
      </footer>
    </div>
  );
}

export default App;
