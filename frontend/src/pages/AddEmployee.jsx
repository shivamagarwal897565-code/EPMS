import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import "../DashboardPages.css";

const AddEmployee = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    contactNumber: "",
    department: "",
    designation: "",
    role: "user"
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      form.contactNumber &&
      !/^[0-9]{10}$/.test(
        form.contactNumber
      )
    ) {
      alert(
        "Contact number must be 10 digits"
      );
      return;
    }

    try {
      await API.post(
        "/employees",
        form
      );

      alert(
        "Employee Added Successfully"
      );

      navigate("/employees");
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to add employee"
      );
    }
  };

  return (
    <div className="page-container">

      <div className="page-card">

        <h2 className="page-title">
          Add Employee
        </h2>

        <form
          onSubmit={handleSubmit}
          className="form-container"
        >

          <div className="form-group">
            <input
              name="fullName"
              value={form.fullName}
              placeholder="Name"
              className="form-input"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="email"
              name="email"
              value={form.email}
              placeholder="Email"
              className="form-input"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              name="password"
              value={form.password}
              placeholder="Password"
              className="form-input"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              name="contactNumber"
              value={form.contactNumber}
              placeholder="Contact"
              className="form-input"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <input
              name="department"
              value={form.department}
              placeholder="Department"
              className="form-input"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <input
              name="designation"
              value={form.designation}
              placeholder="Designation"
              className="form-input"
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="form-button"
          >
            Save
          </button>

        </form>

      </div>

    </div>
  );
};

export default AddEmployee;