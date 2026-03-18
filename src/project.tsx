

import React, { useState } from "react";

const TemperatureConverter = () => {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  // Convert Celsius to Fahrenheit
  const handleCelsiusChange = (e) => {
    const value = e.target.value;
    setCelsius(value);
    if (value === "") {
      setFahrenheit("");
    } else {
      setFahrenheit((value * 9) / 5 + 32);
    }
  };

  // Convert Fahrenheit to Celsius
  const handleFahrenheitChange = (e) => {
    const value = e.target.value;
    setFahrenheit(value);
    if (value === "") {
      setCelsius("");
    } else {
      setCelsius(((value - 32) * 5) / 9);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Temperature Converter 🌡️</h2>
      <div>
        <input
          type="number"
          placeholder="Celsius"
          value={celsius}
          onChange={handleCelsiusChange}
        />
        <span> °C</span>
      </div>
      <br />
      <div>
        <input
          type="number"
          placeholder="Fahrenheit"
          value={fahrenheit}
          onChange={handleFahrenheitChange}
        />
        <span> °F</span>
      </div>
    </div>
  );
};

export default TemperatureConverter;
