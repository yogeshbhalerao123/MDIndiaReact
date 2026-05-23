import { useState } from "react";

export default function Todo() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  function addTodo() {
    if (task.trim() === "") return;

    setTodos([...todos, task]);
    setTask("");
  }

  function deleteTodo(index) {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  }

  return (
    <div className="container mt-5">

      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>

        <h3 className="text-center text-primary mb-4">
          Todo List
        </h3>

        {/* Input + Button */}
        <div className="input-group mb-3">

          <input
            type="text"
            className="form-control"
            placeholder="Enter task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button className="btn btn-success m-2" onClick={addTodo}>
            Add
          </button>

        </div>

        {/* Todo List */}
        <ul className="list-group">

          {todos.map((t, index) => (
            <li
              key={index}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              {t}

              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteTodo(index)}
              >
                Delete
              </button>
            </li>
          ))}

        </ul>

      </div>
    </div>
  );
}