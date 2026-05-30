import React from "react";

function CelsiusInput({ temperature, onTemperatureChange }) {
  return (
    <div className="mb-3">
      <label className="form-label fw-bold">
        Celsius
      </label>

      <input
        type="number"
        className="form-control"
        placeholder="Enter Celsius"
        value={temperature}
        onChange={(e) => onTemperatureChange(e.target.value)}
      />
    </div>
  );
}

export default CelsiusInput;