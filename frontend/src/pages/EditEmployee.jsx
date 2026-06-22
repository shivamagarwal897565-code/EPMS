import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import "../DashboardPages.css";

const EditEmployee = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    contactNumber: "",
    department: "",
    designation: ""
  });

  useEffect(() => {
    loadEmployee();
  }, []);

  const loadEmployee = async () => {

    try {

      const { data } =
        await API.get(
          `/employees/${id}`
        );

      setForm({
        fullName:
          data.fullName || "",
        contactNumber:
          data.contactNumber || "",
        department:
          data.department || "",
        designation:
          data.designation || ""
      });

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Failed to load employee"
      );

    }

  };

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value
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

      await API.put(
        `/employees/${id}`,
        form
      );

      alert(
        "Employee Updated Successfully"
      );

      navigate("/employees");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Failed to update employee"
      );

    }

  };

  return (
    <div className="page-container">

      <div className="page-card">

        <h2 className="page-title">
          Edit Employee
        </h2>

        <form
          onSubmit={handleSubmit}
          className="form-container"
        >

          <div className="form-group">
            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              className="form-input"
              placeholder="Full Name"
              required
            />
          </div>

          <div className="form-group">
            <input
              name="contactNumber"
              value={form.contactNumber}
              onChange={handleChange}
              className="form-input"
              placeholder="Contact Number"
            />
          </div>

          <div className="form-group">
            <input
              name="department"
              value={form.department}
              onChange={handleChange}
              className="form-input"
              placeholder="Department"
            />
          </div>

          <div className="form-group">
            <input
              name="designation"
              value={form.designation}
              onChange={handleChange}
              className="form-input"
              placeholder="Designation"
            />
          </div>

          <button
            type="submit"
            className="form-button"
          >
            Update Employee
          </button>

        </form>

      </div>

    </div>
  );
};

export default EditEmployee;