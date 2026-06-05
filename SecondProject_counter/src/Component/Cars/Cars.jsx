import { useEffect, useState } from "react";
import { getCars, addCar, deleteCar, updateCar } from "../../services/carService";

export function Cars() {
  const [cars, setCars] = useState([]);
  const [newCar, setNewCar] = useState({
    id: "",
    make: "",
    model: "",
    variant: "",
  });

  const [editCar, setEditCar] = useState(null);

  // =====================
  // LOAD DATA
  // =====================
  useEffect(() => {
    loadCars();
  }, []);

  function loadCars() {
    getCars()
      .then((res) => setCars(res.data))
      .catch((err) => console.log(err));
  }

  // =====================
  // INPUT CHANGE
  // =====================
  function handleChange(e) {
    setNewCar({
      ...newCar,
      [e.target.name]: e.target.value,
    });
  }

  // =====================
  // ADD CAR
  // =====================
  function handleAdd() {
    addCar(newCar)
      .then(() => {
        setCars([...cars, newCar]);
        setNewCar({ id: "", make: "", model: "", variant: "" });
      })
      .catch((err) => console.log(err));
  }

  // =====================
  // DELETE CAR
  // =====================
  function handleDelete(id) {
    deleteCar(id)
      .then(() => {
        setCars(cars.filter((c) => c.id !== id));
      })
      .catch((err) => console.log(err));
  }

  // =====================
  // EDIT
  // =====================
  function handleEdit(car) {
    setEditCar(car);
  }

  // =====================
  // UPDATE
  // =====================
  function handleUpdate() {
    updateCar(editCar)
      .then(() => {
        setCars(
          cars.map((c) =>
            c.id === editCar.id ? editCar : c
          )
        );
        setEditCar(null);
      })
      .catch((err) => console.log(err));
  }

  return (
    <div className="container mt-4">

      <h3 className="mb-3">Cars Card UI (Service Based)</h3>

      {/* ================= CARDS ================= */}
      <div className="row">
        {cars.map((car) => (
          <div className="col-md-4 mb-3" key={car.id}>
            <div className="card shadow p-3">

              <h5>{car.make}</h5>
              <p>{car.model}</p>
              <p>{car.variant}</p>

              <div className="d-flex justify-content-between">

                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => handleEdit(car)}
                >
                  <i className="bi bi-pencil-square"></i> Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(car.id)}
                >
                  <i className="bi bi-trash"></i> Delete
                </button>

              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ================= ADD FORM ================= */}
      <div className="card p-3 mt-4">
        <h5>Add Car</h5>

        <div className="row">
          <div className="col">
            <input
              className="form-control"
              name="id"
              value={newCar.id}
              onChange={handleChange}
              placeholder="ID"
            />
          </div>

          <div className="col">
            <input
              className="form-control"
              name="make"
              value={newCar.make}
              onChange={handleChange}
              placeholder="Make"
            />
          </div>

          <div className="col">
            <input
              className="form-control"
              name="model"
              value={newCar.model}
              onChange={handleChange}
              placeholder="Model"
            />
          </div>

          <div className="col">
            <input
              className="form-control"
              name="variant"
              value={newCar.variant}
              onChange={handleChange}
              placeholder="Variant"
            />
          </div>

          <div className="col">
            <button
              className="btn btn-success w-100"
              onClick={handleAdd}
            >
              Add
            </button>
          </div>
        </div>
      </div>

      {/* ================= EDIT FORM ================= */}
      {editCar && (
        <div className="card p-3 mt-4">
          <h5>Edit Car</h5>

          <input
            className="form-control mb-2"
            value={editCar.make}
            onChange={(e) =>
              setEditCar({ ...editCar, make: e.target.value })
            }
          />

          <input
            className="form-control mb-2"
            value={editCar.model}
            onChange={(e) =>
              setEditCar({ ...editCar, model: e.target.value })
            }
          />

          <input
            className="form-control mb-2"
            value={editCar.variant}
            onChange={(e) =>
              setEditCar({ ...editCar, variant: e.target.value })
            }
          />

          <button
            className="btn btn-primary"
            onClick={handleUpdate}
          >
            Update
          </button>
        </div>
      )}
    </div>
  );
}