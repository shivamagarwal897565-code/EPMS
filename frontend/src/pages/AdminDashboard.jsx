import {
  useEffect,
  useState
} from "react";

import API from "../api/axios";
import "../AdminDashboard.css";

const AdminDashboard = () => {

  const [stats, setStats] =
    useState({});

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {

    try {

      const { data } =
        await API.get(
          "/projects/stats"
        );

      setStats(data);

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Failed to load dashboard stats"
      );

    }

  };

  const totalProjects =
    stats.totalProjects || 0;

  const completedProjects =
    stats.completedProjects || 0;

  const pendingProjects =
    stats.pendingProjects || 0;

  const completedPercent =
    totalProjects > 0
      ? (
          (completedProjects /
            totalProjects) *
          100
        ).toFixed(0)
      : 0;

  const pendingPercent =
    totalProjects > 0
      ? (
          (pendingProjects /
            totalProjects) *
          100
        ).toFixed(0)
      : 0;

  return (

    <div className="dashboard-page">

      <h1 className="dashboard-title">
        Admin Dashboard
      </h1>

      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-title">
            Total Employees
          </div>

          <div className="stat-number">
            {stats.totalEmployees || 0}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-title">
            Total Projects
          </div>

          <div className="stat-number">
            {stats.totalProjects || 0}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-title">
            Pending Projects
          </div>

          <div className="stat-number">
            {stats.pendingProjects || 0}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-title">
            Completed Projects
          </div>

          <div className="stat-number">
            {stats.completedProjects || 0}
          </div>
        </div>

      </div>

      <div className="chart-section">

        <div
          className="progress-circle"
          style={{
            "--completed":
              `${completedPercent}%`
          }}
        >

          <div className="circle-content">

            <h3>
              Project Status
            </h3>

            <p>
              ✅ Completed:
              {" "}
              {completedPercent}%
            </p>

            <p>
              ⏳ Pending:
              {" "}
              {pendingPercent}%
            </p>

          </div>

        </div>

      </div>

    </div>

  );

};

export default AdminDashboard;