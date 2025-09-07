import React, { createContext, useEffect, useState } from "react";

export const AppContext = createContext();

export default function Context({ children }) {
  const [geoData, setGeoData] = useState(null);
  const [query, setQuery] = useState("");
  const [showSuggestion, setShowSuggestion] = useState(false);
  const [selectedCity, setSelectedCity] = useState(null);
  const [latitude, setLatitude] = useState(19.07283);
  const [longitude, setLongitude] = useState(72.88261);
  const [weatherData, setWeatherData] = useState(null);

  const weatherCodeMap = {
  0: { desc: "Clear sky", icon: "☀️" },
  1: { desc: "Mainly clear", icon: "🌤️" },
  2: { desc: "Partly cloudy", icon: "⛅" },
  3: { desc: "Overcast", icon: "☁️" },
  45: { desc: "Fog", icon: "🌫️" },
  48: { desc: "Depositing rime fog", icon: "🌫️" },
  51: { desc: "Light drizzle", icon: "🌦️" },
  53: { desc: "Moderate drizzle", icon: "🌦️" },
  55: { desc: "Dense drizzle", icon: "🌦️" },
  61: { desc: "Slight rain", icon: "🌧️" },
  63: { desc: "Moderate rain", icon: "🌧️" },
  65: { desc: "Heavy rain", icon: "🌧️" },
  71: { desc: "Slight snow fall", icon: "🌨️" },
  73: { desc: "Moderate snow fall", icon: "❄️" },
  75: { desc: "Heavy snow fall", icon: "❄️" },
  77: { desc: "Snow grains", icon: "❄️" },
  80: { desc: "Slight rain showers", icon: "🌦️" },
  81: { desc: "Moderate rain showers", icon: "🌦️" },
  82: { desc: "Violent rain showers", icon: "🌧️" },
  85: { desc: "Slight snow showers", icon: "🌨️" },
  86: { desc: "Heavy snow showers", icon: "🌨️" },
  95: { desc: "Thunderstorm", icon: "⛈️" },
  96: { desc: "Thunderstorm with slight hail", icon: "🌩️" },
  99: { desc: "Thunderstorm with heavy hail", icon: "🌩️" }
};

// function will return the description or icon with the help of weather_code
  const getWeatherCodeInfo = (code) => {
    return weatherCodeMap[code] || { desc: "Unknown", icon: "❔" };
  };


// function to get current date
  const toDate = () => {
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];

    const currentDate = new Date();
    const date = `${days[currentDate.getDay()]}, ${
      months[currentDate.getMonth()]
    } ${currentDate.getDate()}, ${currentDate.getFullYear()}`;
    console.log(date);
    return date;
  };


  // function will fetch details like latitude, longitude, country, state of the city which is provided by the user
  const fetchGeoData = async (query) => {
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${query}&count=10`
      );
      const data = await res.json();
      setGeoData(data.results);
    } catch (error) {
      console.log(error);
    }
  };

  // this function will store the user selected city from the dropdown
  function handleSelectedCity(selectedCity) {
    // console.log(selectedCity)
    setLatitude(selectedCity.latitude);
    setLongitude(selectedCity.longitude);
    setSelectedCity(selectedCity);
    setShowSuggestion(false);
    console.log(latitude, longitude);
  }


  // fetch the weather data according to the latitude or longitude of the selected city
  const fetchWetherData = async (lat, lon) => {
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=weather_code,temperature_2m,relative_humidity_2m,apparent_temperature,is_day,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation,rain,showers,snowfall,cloud_cover,pressure_msl,surface_pressure`
      );
      const data = await res.json();
      setWeatherData(data.current);
    } catch (error) {
      console.log(error);
    }
  };

  // default fetch
  useEffect(() => {
    const init = async () => {
      try {
        const res = await fetch(
          "https://geocoding-api.open-meteo.com/v1/search?name=mumbai&count=10"
        );
        const data = await res.json();
        const city = data.results[0];
        setSelectedCity(city);
        setLatitude(city.latitude);
        setLongitude(city.longitude);

        await fetchWetherData(city.latitude, city.longitude);
      } catch (error) {
        console.log(error);
      }
    };
    init();
  }, []);


  // debouncing
  useEffect(() => {
    if (!query) return;
    setShowSuggestion(true);

    const timer = setTimeout(() => {
      fetchGeoData(query);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (latitude && longitude) {
      fetchWetherData(latitude, longitude);
    }
  }, [latitude, longitude]);

  return (
    <AppContext.Provider
      value={{
        query,
        setQuery,
        setGeoData,
        geoData,
        handleSelectedCity,
        showSuggestion,
        setShowSuggestion,
        weatherData,
        selectedCity,
        toDate,
        getWeatherCodeInfo
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
