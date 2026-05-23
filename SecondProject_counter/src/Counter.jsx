import { useState } from "react";
import { CounterService } from "./services/counterservice";

export default function Counter() {
  const [inputValue, setInputValue] = useState("");
  const [count, setCount] = useState(0);

  function inc() {
    setCount(CounterService.inc(count));
  }

  function dec() {
    setCount(CounterService.dec(count));
  }

  function reset() {
    setCount(CounterService.reset(inputValue, 0));
  }

  return (
    <div className="container mt-4">
      <div className="card p-3 shadow">

        <h3 className="text-center mb-3">
          Counter: {count}
        </h3>

        <input
          type="number"
          className="form-control mb-3"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter number"
        />

        <button className="btn btn-primary mb-3" onClick={reset}>
          Set Counter
        </button>

        <div className="d-flex gap-2 justify-content-center">

          <button className="btn btn-success" onClick={inc}>
            +
          </button>

          <button className="btn btn-danger" onClick={dec}>
            -
          </button>

        </div>

      </div>
    </div>
  );
}