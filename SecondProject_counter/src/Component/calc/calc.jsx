import { useState } from "react";
import { CounterService } from "../../services/counterservice";

export default function Calc() {
  const [n1, setN1] = useState("");
  const [n2, setN2] = useState("");
  const [result, setResult] = useState("");

  const num1 = Number(n1);
  const num2 = Number(n2);

  // ✅ ONLY MUL Observable
  function handleMul() {
    CounterService.mul(num1, num2).subscribe({
      next: (res) => {
        setResult(res);
      },
      error: (err) => {
        setResult(err);
      }
    });
  }

  return (
    <div className="container d-flex justify-content-center">
      <div className="card p-4 shadow mt-4" style={{ width: "400px" }}>

        <h3 className="text-center text-primary mb-3">
          Simple Calculator
        </h3>

        <input
          className="form-control mb-2"
          type="number"
          placeholder="Enter first number"
          value={n1}
          onChange={(e) => setN1(e.target.value)}
        />

        <input
          className="form-control mb-3"
          type="number"
          placeholder="Enter second number"
          value={n2}
          onChange={(e) => setN2(e.target.value)}
        />

        <div className="d-grid gap-2">

          {/* NORMAL FUNCTIONS */}
          <button
            className="btn btn-success"
            onClick={() => setResult(CounterService.add(num1, num2))}
          >
            Add
          </button>

          <button
            className="btn btn-danger"
            onClick={() => setResult(CounterService.sub(num1, num2))}
          >
            Sub
          </button>

          {/* 🔥 ONLY OBSERVABLE */}
          <button
            className="btn btn-warning text-dark"
            onClick={handleMul}
          >
            Mul
          </button>

          <button
            className="btn btn-primary"
            onClick={() => setResult(CounterService.div(num1, num2))}
          >
            Div
          </button>

        </div>

        <div className="text-center mt-3">
          <h4>Result: {result}</h4>
        </div>

      </div>
    </div>
  );
}