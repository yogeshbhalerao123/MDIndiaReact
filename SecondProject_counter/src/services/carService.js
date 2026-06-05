import Axios from "axios";

const BASE_URL = "http://localhost:3000/cars";

// 👉 HARDCODE TOKEN HERE
const token = "MDIndia123";

Axios.interceptors.request.use(
  (config) => {
    config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// GET
export const getCars = () => {
  return Axios.get(BASE_URL);
};

// POST
export const addCar = (car) => {
  return Axios.post(BASE_URL, car);
};

// DELETE
export const deleteCar = (id) => {
  return Axios.delete(`${BASE_URL}/${id}`);
};

// UPDATE
export const updateCar = (car) => {
  return Axios.put(`${BASE_URL}/${car.id}`, car);
};