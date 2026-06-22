import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/axios";
import "../DashboardPages.css";

const EditProject = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    assignedEmployee: "",
    startDate: "",
    endDate: "",
    status: "Pending"
  });

  useEffect(() => {
    loadProject();
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const { data } = await API.get("/employees/all");

      setEmployees(data);
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to load employees"
      );
    }
  };

  const loadProject = async () => {
    try {
      const { data } = await API.get(
        `/projects/${id}`
      );

      setForm({
        title: data.title || "",
        description:
          data.description || "",
        assignedEmployee:
          data.assignedEmployee?._id || "",
        startDate:
          data.startDate?.split("T")[0] || "",
        endDate:
          data.endDate?.split("T")[0] || "",
        status:
          data.status || "Pending"
      });
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to load project"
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
      form.startDate &&
      form.endDate &&
      new Date(form.startDate) >
        new Date(form.endDate)
    ) {
      alert(
        "Start date cannot be after end date"
      );
      return;
    }

    try {
      await API.put(
        `/projects/${id}`,
        form
      );

      alert(
        "Project Updated Successfully"
      );

      navigate("/projects");
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to update project"
      );
    }
  };

  return (
    <div className="page-container">
      <div className="page-card">

        <h2 className="page-title">
          Edit Project
        </h2>

        <form
          onSubmit={handleSubmit}
          className="form-container"
        >

          <div className="form-group">
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Title"
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Description"
              className="form-textarea"
              required
              rows="5"
            />
          </div>

          <div className="form-group">
            <select
              name="assignedEmployee"
              value={form.assignedEmployee}
              onChange={handleChange}
              className="form-select"
              required
            >
              <option value="">
                Select Employee
              </option>

              {employees.map((emp) => (
                <option
                  key={emp._id}
                  value={emp._id}
                >
                  {emp.fullName}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <input
              type="date"
              name="endDate"
              value={form.endDate}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="form-select"
            >
              <option value="Pending">
                Pending
              </option>

              <option value="Completed">
                Completed
              </option>
            </select>
          </div>

          <button
            type="submit"
            className="form-button"
          >
            Update Project
          </button>

        </form>

      </div>
    </div>
  );
};

export default EditProject;