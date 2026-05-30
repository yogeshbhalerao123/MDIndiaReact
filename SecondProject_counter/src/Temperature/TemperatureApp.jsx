import React, { useState } from "react";
import CelsiusInput from "./CelsiusInput";
import FahrenheitInput from "./FahrenheitInput";

function TemperatureApp() {
  const [celsius, setCelsius] = useState("");

  // Celsius Change
  const handleCelsiusChange = (value) => {
    setCelsius(value);
  };

  // Fahrenheit Change
  const handleFahrenheitChange = (value) => {
    const convertedCelsius = ((value - 32) * 5) / 9;
    setCelsius(convertedCelsius.toFixed(2));
  };

  // Convert Celsius to Fahrenheit
  const fahrenheit =
    celsius === ""
      ? ""
      : ((parseFloat(celsius) * 9) / 5 + 32).toFixed(2);

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="text-center mb-4 text-primary">
          Temperature Converter
        </h2>

        <CelsiusInput
          temperature={celsius}
          onTemperatureChange={handleCelsiusChange}
        />

        <FahrenheitInput
          temperature={fahrenheit}
          onTemperatureChange={handleFahrenheitChange}
        />
      </div>
    </div>
  );
}

export default TemperatureApp;