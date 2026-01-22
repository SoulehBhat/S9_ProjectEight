// ...existing code...
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../components/styles.css";

const Temperature = () => {
  const [temp, setTemp] = useState(null);
  const [message, setMessage] = useState(() => localStorage.getItem("msg") || "");

  const fetchTempForCity = async (city) => {
    if (!city) return;
    try {
      const geocode = await axios.get("https://geocoding-api.open-meteo.com/v1/search", {
        params: { name: city, count: 1 },
      });
      const result = geocode.data.results && geocode.data.results[0];
      if (!result) {
        alert("City not found");
        return;
      }
      const { latitude, longitude } = result;
      const weather = await axios.get("https://api.open-meteo.com/v1/forecast", {
        params: { latitude, longitude, current_weather: true },
      });
      setTemp(weather.data.current_weather.temperature);
    } catch (err) {
      console.error(err);
      alert("Error fetching weather");
    }
  };

  const handleBtnclick = () => {
    if (!message) return alert("Enter a city name");
    localStorage.setItem("msg", message);
    fetchTempForCity(message);
  };

  useEffect(() => {
    // initial load for a default city
    fetchTempForCity("Bettiah");
  }, []);

  return (
    <div>
      <div className="head">
        <Link to="/">Main Page</Link>
        <Link to="/temperature">Weather Page</Link>
        <br />
        <h3>Welcome to API access via Axios - Users Page!</h3>
      </div>

      <br />

      <input
        type="text"
        placeholder="Enter city"
        style={{ width: 400, height: 36, padding: 8, color: "blue", backgroundColor: "yellow", fontSize: 16 }}
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          localStorage.setItem("msg", e.target.value);
        }}
      />

      <br />
      <br />

      <button onClick={handleBtnclick} className="glass-btn">Proceed</button>

      <h1>Temperature is {temp !== null ? `${temp} °C` : "loading..."}</h1>
    </div>
  );
};

export default Temperature;
// ...existing code...