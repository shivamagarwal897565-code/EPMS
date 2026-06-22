import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "../Sidebar.css";

const Sidebar = () => {

  const navigate = useNavigate();

  const { user, logout } =
    useContext(AuthContext);

  const handleLogout = () => {

    logout();
    navigate("/");

  };

  return (

    <div className="sidebar">

      <h1 className="sidebar-logo">
        EPMS
      </h1>

      <nav className="sidebar-nav">

        {user?.role === "admin" && (
          <>
            <Link
              className="sidebar-link"
              to="/admin"
            >
              Dashboard
            </Link>

            <Link
              className="sidebar-link"
              to="/employees"
            >
              Employees
            </Link>

            <Link
              className="sidebar-link"
              to="/employees/add"
            >
              Add Employee
            </Link>

            <Link
              className="sidebar-link"
              to="/projects"
            >
              Projects
            </Link>

            <Link
              className="sidebar-link"
              to="/projects/add"
            >
              Create Project
            </Link>
          </>
        )}

        {user?.role === "user" && (
          <>
            <Link
              className="sidebar-link"
              to="/employee"
            >
              My Projects
            </Link>
          </>
        )}

        <Link
          className="sidebar-link"
          to="/profile"
        >
          Profile
        </Link>

        <button
          onClick={handleLogout}
          className="logout-btn"
        >
          Logout
        </button>

      </nav>

    </div>

  );

};

export default Sidebar;