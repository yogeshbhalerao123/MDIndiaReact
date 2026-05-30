// import { useState } from "react";
// import Axios from "axios";

// export function Cars() {
//   const [cars, setCars] = useState([]);

//   function getCars() {
//     let url = "http://localhost:3000/cars";

//     Axios.get(url)
//       .then((res) => {
//         setCars(res.data);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   }

//   return (
//     <div className="container mt-4">
//       <h3>Cars Component</h3>

//       <button className="btn btn-primary mb-3" onClick={getCars}>
//         Display Cars
//       </button>

//       <table className="table table-bordered table-striped">
//         <thead className="table-dark">
//           <tr>
//             <th>ID</th>
//             <th>Make</th>
//             <th>Model</th>
//             <th>Variant</th>
//           </tr>
//         </thead>

//         <tbody>
//           {cars.map((car, index) => (
//             <tr key={car.id || index}>
//               <td>{car.id}</td>
//               <td>{car.make}</td>
//               <td>{car.model}</td>
//               <td>{car.variant}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

import { useState } from "react";
import Axios from "axios";

export function Cars() {
  const [cars, setCars] = useState([]);

  // new car state
  const [newCar, setNewCar] = useState({
    id: "",
    make: "",
    model: "",
    variant: "",
  });

  function getCars() {
    Axios.get("http://localhost:3000/cars")
      .then((res) => setCars(res.data))
      .catch((err) => console.log(err));
  }

  function handleChange(e) {
    setNewCar({
      ...newCar,
      [e.target.name]: e.target.value,
    });
  }

  function insertCar() {
    // UI update (local)
    setCars([...cars, newCar]);

    // backend insert (optional)
    Axios.post("http://localhost:3000/cars", newCar)
      .then(() => alert("Car Added"))
      .catch((err) => console.log(err));

    // clear form
    setNewCar({
      id: "",
      make: "",
      model: "",
      variant: "",
    });
  }

  return (
    <div className="container mt-4">
      <h3>Cars Component</h3>

      <button className="btn btn-primary mb-3" onClick={getCars}>
        Load Cars
      </button>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Make</th>
            <th>Model</th>
            <th>Variant</th>
          </tr>
        </thead>

        <tbody>
          {/* Existing Cars */}
          {cars.map((car, index) => (
            <tr key={car.id || index}>
              <td>{car.id}</td>
              <td>{car.make}</td>
              <td>{car.model}</td>
              <td>{car.variant}</td>
            </tr>
          ))}

          {/* INSERT ROW */}
          <tr>
            <td>
              <input
                type="text"
                className="form-control"
                name="id"
                value={newCar.id}
                onChange={handleChange}
                placeholder="ID"
              />
            </td>

            <td>
              <input
                type="text"
                className="form-control"
                name="make"
                value={newCar.make}
                onChange={handleChange}
                placeholder="Make"
              />
            </td>

            <td>
              <input
                type="text"
                className="form-control"
                name="model"
                value={newCar.model}
                onChange={handleChange}
                placeholder="Model"
              />
            </td>

            <td>
              <div className="d-flex gap-2">
                <input
                  type="text"
                  className="form-control"
                  name="variant"
                  value={newCar.variant}
                  onChange={handleChange}
                  placeholder="Variant"
                />

                <button
                  className="btn btn-success"
                  onClick={insertCar}
                >
                  Add
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}