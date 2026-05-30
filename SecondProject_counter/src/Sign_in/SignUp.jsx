import { useState } from "react";

export function SignUp() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    course: "",
    emailComm: false,
    whatsappComm: false,
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function handleSubmit() {
    console.log(form);
    alert("Form submitted");
  }

  return (
    <div className="container mt-5">
      <div className="card p-4 w-50 mx-auto">
        <h3 className="text-center mb-4">Signup Form</h3>
         {JSON.stringify(form)}

        {/* Name */}
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        {/* Mobile */}
        <div className="mb-3">
          <label className="form-label">Mobile</label>
          <input
            type="text"
            className="form-control"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
          />
        </div>

        {/* Courses */}
        <div className="mb-3">
          <label className="form-label">Select Course</label>

          <div className="form-check">
            <input
              className="form-check-input"
              type="radio"
              name="course"
              value="React"
              onChange={handleChange}
            />
            <label className="form-check-label">React</label>
          </div>

          <div className="form-check">
            <input
              className="form-check-input"
              type="radio"
              name="course"
              value="Node"
              onChange={handleChange}
            />
            <label className="form-check-label">Node</label>
          </div>
        </div>

        {/* Communication */}
        <div className="mb-3">
          <label className="form-label">Preferred Communication</label>

          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              name="emailComm"
              checked={form.emailComm}
              onChange={handleChange}
            />
            <label className="form-check-label">Email</label>
          </div>

          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              name="whatsappComm"
              checked={form.whatsappComm}
              onChange={handleChange}
            />
            <label className="form-check-label">WhatsApp</label>
          </div>
        </div>

        {/* Button */}
        <button className="btn btn-primary w-100" onClick={handleSubmit}>
          Next
        </button>
      </div>
        <div className="mt-4 p-3 border rounded">
    <h4 className="text-success text-center">Form Details</h4>

    <p><b>Name:</b> {form.name}</p>
    <p><b>Email:</b> {form.email}</p>
    <p><b>Mobile:</b> {form.mobile}</p>
    <p><b>Course:</b> {form.course}</p>
    <p><b>Email Communication:</b> {form.emailComm ? "Yes" : "No"}</p>
    <p><b>WhatsApp Communication:</b> {form.whatsappComm ? "Yes" : "No"}</p>
  </div>
    </div>
  );
}