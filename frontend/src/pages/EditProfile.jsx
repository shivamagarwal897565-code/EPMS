import {
useEffect,
useState,
useContext
} from "react";

import API from "../api/axios";

import {
AuthContext
} from "../context/AuthContext";

import "../DashboardPages.css";

const EditProfile = () => {

const { user, updateUser } =
useContext(
AuthContext
);

const [form, setForm] = useState({
fullName: "",
contactNumber: "",
department: "",
designation: "",
password: ""
});

useEffect(() => {
loadProfile();
}, []);

const loadProfile = async () => {


try {

  const { data } =
    await API.get("/profile");

  setForm({
    fullName:
      data.fullName || "",
    contactNumber:
      data.contactNumber || "",
    department:
      data.department || "",
    designation:
      data.designation || "",
    password: ""
  });

} catch (error) {

  alert(
    error.response?.data?.message ||
    "Failed to load profile"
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

const submit = async (e) => {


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

  const { data } =
    await API.put(
      "/profile",
      form
    );

  updateUser({
    ...user,
    fullName:
      data.fullName,
    contactNumber:
      data.contactNumber,
    department:
      data.department,
    designation:
      data.designation
  });

  alert(
    "Profile Updated Successfully"
  );

  setForm((prev) => ({
    ...prev,
    password: ""
  }));

} catch (error) {

  alert(
    error.response?.data?.message ||
    "Failed to update profile"
  );

}


};

return ( <div className="page-container">


  <div className="page-card">

    <h2 className="page-title">
      Edit Profile
    </h2>

    <form
      onSubmit={submit}
      className="form-container"
    >

      <div className="form-group">
        <input
          type="text"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          placeholder="Full Name"
          className="form-input"
          required
        />
      </div>

      <div className="form-group">
        <input
          type="text"
          name="contactNumber"
          value={form.contactNumber}
          onChange={handleChange}
          placeholder="Contact Number"
          className="form-input"
        />
      </div>

      <div className="form-group">
        <input
          type="text"
          name="department"
          value={form.department}
          onChange={handleChange}
          placeholder="Department"
          className="form-input"
        />
      </div>

      <div className="form-group">
        <input
          type="text"
          name="designation"
          value={form.designation}
          onChange={handleChange}
          placeholder="Designation"
          className="form-input"
        />
      </div>

      <div className="form-group">
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="New Password (optional)"
          className="form-input"
        />
      </div>

      <button
        type="submit"
        className="form-button"
      >
        Update Profile
      </button>

    </form>

  </div>

</div>


);
};

export default EditProfile;