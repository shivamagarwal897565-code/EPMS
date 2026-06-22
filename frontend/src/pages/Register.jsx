import { useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";
import "../Login.css";
import taskImage from "../assets/task.png";
const Register = () => {
const [form, setForm] = useState({
organizationName: "",
fullName: "",
email: "",
password: "",
contactNumber: "",
department: "",
designation: "",
role: "user",
});

const handleChange = (e) => {
setForm({
...form,
[e.target.name]: e.target.value,
});
};

const handleSubmit = async (e) => {
e.preventDefault();


if (
  form.contactNumber &&
  !/^[0-9]{10}$/.test(form.contactNumber)
) {
  alert("Contact number must be 10 digits");
  return;
}

try {
  await API.post("/auth/register", form);

  alert("Registration Successful");

  setForm({
    organizationName: "",
    fullName: "",
    email: "",
    password: "",
    contactNumber: "",
    department: "",
    designation: "",
    role: "user",
  });
} catch (error) {
  alert(
    error.response?.data?.message ||
      "Something went wrong"
  );
}


};

return ( <div className="login-page"> <div className="login-left"> <div className="branding"> <h1>📋 Task Manager</h1> <p>Plan. Track. Complete.</p> </div>


    <div className="illustration">
      <img
  src={taskImage}
  alt="task"
/>
    </div>

    <p className="tagline">
      Create your account and start managing tasks efficiently.
    </p>
  </div>

  <div className="login-right">
    <div className="login-card">
      <h2>Create Account</h2>

      <p className="subtitle">
        Register your organization to continue
      </p>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Organization Name</label>
          <input
            type="text"
            name="organizationName"
            value={form.organizationName}
            placeholder="Enter organization name"
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            placeholder="Enter your full name"
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            placeholder="Enter your email"
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            placeholder="Enter your password"
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <label>Contact Number</label>
          <input
            type="text"
            name="contactNumber"
            value={form.contactNumber}
            placeholder="Enter contact number"
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>Department</label>
          <input
            type="text"
            name="department"
            value={form.department}
            placeholder="Enter department"
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>Designation</label>
          <input
            type="text"
            name="designation"
            value={form.designation}
            placeholder="Enter designation"
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className="login-btn"
        >
          Register
        </button>
      </form>

      <p className="register-text">
        Already have an account?{" "}
        <Link to="/">
          Login
        </Link>
      </p>
    </div>
  </div>
</div>


);
};

export default Register;
