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

// import { useState } from "react";
// import Axios from "axios";

// export function Cars() {
//   const [cars, setCars] = useState([]);

//   // new car state
//   const [newCar, setNewCar] = useState({
//     id: "",
//     make: "",
//     model: "",
//     variant: "",
//   });

//   function getCars() {
//     Axios.get("http://localhost:3000/cars")
//       .then((res) => setCars(res.data))
//       .catch((err) => console.log(err));
//   }

//   function handleChange(e) {
//     setNewCar({
//       ...newCar,
//       [e.target.name]: e.target.value,
//     });
//   }

//   function insertCar() {
//     // UI update (local)
//     setCars([...cars, newCar]);

//     // backend insert (optional)
//     Axios.post("http://localhost:3000/cars", newCar)
//       .then(() => alert("Car Added"))
//       .catch((err) => console.log(err));

//     // clear form
//     setNewCar({
//       id: "",
//       make: "",
//       model: "",
//       variant: "",
//     });
//   }
// //  Axios.interceptors.request.use(
// //   (config)=>{
// //     const token="MDIndia123";
// //     if(token){
// //       console.log(token)
// //       config.headers.Authorization=`Bearer ${token}`;
// //     }
// //     return config;
// //   },
// //   (error)=>{
// //     return Promise.reject(error);
// //   }
// //  )
// Axios.interceptors.request.use(
//   (config) => {
//     const token = "MDIndia123";

//     if (token) {
//       console.log(token);
//       config.headers.Authorization = `Bearer ${token}`;
//     }

//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );
//   return (
//     <div className="container mt-4">
//       <h3>Cars Component</h3>

//       <button className="btn btn-primary mb-3" onClick={getCars}>
//         Load Cars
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
//           {/* Existing Cars */}
//           {cars.map((car, index) => (
//             <tr key={car.id || index}>
//               <td>{car.id}</td>
//               <td>{car.make}</td>
//               <td>{car.model}</td>
//               <td>{car.variant}</td>
//             </tr>
//           ))}

//           {/* INSERT ROW */}
//           <tr>
//             <td>
//               <input
//                 type="text"
//                 className="form-control"
//                 name="id"
//                 value={newCar.id}
//                 onChange={handleChange}
//                 placeholder="ID"
//               />
//             </td>

//             <td>
//               <input
//                 type="text"
//                 className="form-control"
//                 name="make"
//                 value={newCar.make}
//                 onChange={handleChange}
//                 placeholder="Make"
//               />
//             </td>

//             <td>
//               <input
//                 type="text"
//                 className="form-control"
//                 name="model"
//                 value={newCar.model}
//                 onChange={handleChange}
//                 placeholder="Model"
//               />
//             </td>

//             <td>
//               <div className="d-flex gap-2">
//                 <input
//                   type="text"
//                   className="form-control"
//                   name="variant"
//                   value={newCar.variant}
//                   onChange={handleChange}
//                   placeholder="Variant"
//                 />

//                 <button
//                   className="btn btn-success"
//                   onClick={insertCar}
//                 >
//                   Add
//                 </button>
//               </div>
//             </td>
//           </tr>
//         </tbody>
//       </table>
//     </div>
//   );
// }

import { useState } from "react";
import Axios from "axios";

export function Cars() {
  const [cars, setCars] = useState([]);

  const [newCar, setNewCar] = useState({
    id: "",
    make: "",
    model: "",
    variant: "",
  });

  // 👉 EDIT STATE (NEW ADD)
  const [editCar, setEditCar] = useState(null);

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
    setCars([...cars, newCar]);

    Axios.post("http://localhost:3000/cars", newCar)
      .then(() => alert("Car Added"))
      .catch((err) => console.log(err));

    setNewCar({
      id: "",
      make: "",
      model: "",
      variant: "",
    });
  }

  // =========================
  // 👉 DELETE FUNCTION (NEW)
  // =========================
  function deleteCar(id) {
    Axios.delete(`http://localhost:3000/cars/${id}`)
      .then(() => {
        setCars(cars.filter((car) => car.id !== id));
      })
      .catch((err) => console.log(err));
  }

  // =========================
  // 👉 EDIT CLICK (NEW)
  // =========================
  function editCarData(car) {
    setEditCar(car);
  }

  // =========================
  // 👉 UPDATE FUNCTION (NEW)
  // =========================
  function updateCar() {
    Axios.put(`http://localhost:3000/cars/${editCar.id}`, editCar)
      .then((res) => {
        setCars(
          cars.map((c) =>
            c.id === editCar.id ? editCar : c
          )
        );
        setEditCar(null);
      })
      .catch((err) => console.log(err));
  }

  // interceptor (KEEP BUT ONLY ONCE)
  Axios.interceptors.request.use(
    (config) => {
      const token = "MDIndia123";

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    },
    (error) => Promise.reject(error)
  );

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
            <th>Actions</th> {/* NEW */}
          </tr>
        </thead>

        <tbody>
          {/* EXISTING CARS */}
          {cars.map((car) => (
            <tr key={car.id}>
              <td>{car.id}</td>
              <td>{car.make}</td>
              <td>{car.model}</td>
              <td>{car.variant}</td>

              {/* ACTION BUTTONS */}
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => editCarData(car)}
                >
                  <i className="bi bi-pencil-square"></i>
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteCar(car.id)}
                >
                  <i className="bi bi-trash"></i>
                </button>
              </td>
            </tr>
          ))}

          {/* INSERT ROW (UNCHANGED) */}
          <tr>
            <td>
              <input
                className="form-control"
                name="id"
                value={newCar.id}
                onChange={handleChange}
              />
            </td>

            <td>
              <input
                className="form-control"
                name="make"
                value={newCar.make}
                onChange={handleChange}
              />
            </td>

            <td>
              <input
                className="form-control"
                name="model"
                value={newCar.model}
                onChange={handleChange}
              />
            </td>

            <td>
              <div className="d-flex gap-2">
                <input
                  className="form-control"
                  name="variant"
                  value={newCar.variant}
                  onChange={handleChange}
                />

                <button className="btn btn-success" onClick={insertCar}>
                  Add
                </button>
              </div>
            </td>

            <td></td>
          </tr>
        </tbody>
      </table>

      {/* ========================= */}
      {/* 👉 EDIT SECTION (NEW) */}
      {/* ========================= */}
      {editCar && (
        <div className="card p-3 mt-3">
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

          <button className="btn btn-success" onClick={updateCar}>
            Update
          </button>
        </div>
      )}
    </div>
  );
}