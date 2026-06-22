import { useEffect, useState } from "react";
import API from "../api/axios";
import "../DashboardPages.css";

const CreateProject = () => {
const [employees, setEmployees] = useState([]);

const [form, setForm] = useState({
title: "",
description: "",
assignedEmployee: "",
startDate: "",
endDate: ""
});

useEffect(() => {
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

const handleChange = (e) => {
setForm({
...form,
[e.target.name]: e.target.value
});
};

const submit = async (e) => {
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
  await API.post("/projects", form);

  alert("Project Created Successfully");

  setForm({
    title: "",
    description: "",
    assignedEmployee: "",
    startDate: "",
    endDate: ""
  });
} catch (error) {
  alert(
    error.response?.data?.message ||
      "Failed to create project"
  );
}


};

return ( <div className="page-container">


  <div className="page-card">

    <h2 className="page-title">
      Create Project
    </h2>

    <form
      onSubmit={submit}
      className="form-container"
    >

      <div className="form-group">
        <input
          type="text"
          name="title"
          value={form.title}
          placeholder="Project Title"
          className="form-input"
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <textarea
          name="description"
          value={form.description}
          placeholder="Project Description"
          className="form-input"
          onChange={handleChange}
          required
          rows="5"
        />
      </div>

      <div className="form-group">
        <select
          name="assignedEmployee"
          value={form.assignedEmployee}
          className="form-input"
          onChange={handleChange}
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
          className="form-input"
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <input
          type="date"
          name="endDate"
          value={form.endDate}
          className="form-input"
          onChange={handleChange}
          required
        />
      </div>

      <button
        type="submit"
        className="form-button"
      >
        Create Project
      </button>

    </form>

  </div>

</div>


);
};

export default CreateProject;