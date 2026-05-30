import { useMemo, useState } from "react";

export function SumNum() {
  const [num, setNum] = useState(0);
  const [sum, setSum] = useState(0);

  const calc = useMemo(() => {
    let s = 0;

    for (let i = 0; i <= num; i++) {
      s += i;
    }

    return s;
  }, [num]);

  const handleClick = () => {
    setSum(calc);
  };

  return (
    <div className="container mt-5">
      {/* <div className="card shadow p-4"> */}
      
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>
        <h2 className="text-primary mb-4">Sum Calculator</h2>

        <div className="mb-3">
          <label className="form-label">
            Enter a Number
          </label>

          <input
            type="text"
            className="form-control"
            value={num}
            onChange={(e) => setNum(Number(e.target.value))}
            placeholder="Enter a number"
          />
        </div>

        <button
          className="btn btn-primary mb-3"
          onClick={handleClick}
        >
          Calculate Sum
        </button>

        <div className="alert alert-success">
          <strong>Sum from 0 to {num}:</strong> {sum}
        </div>
      </div>
    </div>
  );
}