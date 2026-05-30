import React from "react";

function FahrenheitInput({ temperature, onTemperatureChange }) {
  return (
    <div className="mb-3">
      <label className="form-label fw-bold">
        Fahrenheit
      </label>

      <input
        type="number"
        className="form-control"
        placeholder="Enter Fahrenheit"
        value={temperature}
        onChange={(e) => onTemperatureChange(e.target.value)}
      />
    </div>
  );
}

export default FahrenheitInput;