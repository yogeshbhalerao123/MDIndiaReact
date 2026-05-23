import { useState } from "react";

export function Home() {
  const [name, setName] = useState("");

  function greet() {
    alert("hello " + name);
  }

  function bye(e) {
    alert(e.type);
    alert(e.target.textContent);
  }

  function update(e) {
    setName(e.target.value);
  }

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "400px" }}>

        <h3 className="text-center text-primary mb-3">
          Home Page
        </h3>

        {/* Input */}
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Enter your name"
          value={name}
          onChange={update}
        />

        {/* Buttons */}
        <div className="d-flex gap-2 justify-content-center mb-3">

          <button className="btn btn-success" onClick={greet}>
            Greet
          </button>

          <button className="btn btn-danger" onClick={bye}>
            Bye
          </button>

        </div>

        {/* Display */}
        <div className="text-center text-muted">
          {name && <h5>Hello, {name} 👋</h5>}
        </div>

      </div>
    </div>
  );
}