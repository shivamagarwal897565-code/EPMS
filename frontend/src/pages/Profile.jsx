import {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import API from "../api/axios";
import "../DashboardPages.css";

const Profile = () => {

  const navigate =
    useNavigate();

  const [user,
    setUser] =
    useState({});

  useEffect(() => {

    loadProfile();

  }, []);

  const loadProfile =
    async () => {

      try {

        const { data } =
          await API.get(
            "/profile"
          );

        setUser(data);

      } catch (error) {

        alert(
          error.response?.data?.message ||
          "Failed to load profile"
        );

      }

    };

  return (

    <div className="page-container">

      <div
        className="page-card"
        style={{
          maxWidth: "900px"
        }}
      >

        <h2 className="page-title">
          Profile
        </h2>

        <div
          style={{
            fontSize: "18px",
            lineHeight: "2.2"
          }}
        >

          <p>
            <strong>Full Name:</strong>{" "}
            {user.fullName || "N/A"}
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {user.email || "N/A"}
          </p>

          <p>
            <strong>Contact Number:</strong>{" "}
            {user.contactNumber || "N/A"}
          </p>

          <p>
            <strong>Department:</strong>{" "}
            {user.department || "N/A"}
          </p>

          <p>
            <strong>Designation:</strong>{" "}
            {user.designation || "N/A"}
          </p>

          <p>
            <strong>Role:</strong>{" "}
            {user.role || "N/A"}
          </p>

          <p>
            <strong>Created At:</strong>{" "}
            {
              user.createdAt
                ? new Date(
                    user.createdAt
                  ).toLocaleString()
                : "N/A"
            }
          </p>

          <p>
            <strong>Updated At:</strong>{" "}
            {
              user.updatedAt
                ? new Date(
                    user.updatedAt
                  ).toLocaleString()
                : "N/A"
            }
          </p>

        </div>

        <button
          onClick={() =>
            navigate("/profile/edit")
          }
          className="form-button"
        >
          Edit Profile
        </button>

      </div>

    </div>

  );
};

export default Profile;