import {
  useEffect,
  useState
} from "react";

import API from "../api/axios";
import "../EmployeeDashboard.css";

const EmployeeDashboard = () => {

  const [projects, setProjects] =
    useState([]);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects =
    async () => {

      try {

        const { data } =
          await API.get(
            "/projects/my-projects"
          );

        setProjects(data);

      } catch (error) {

        alert(
          error.response?.data?.message ||
          "Failed to load projects"
        );

      }

    };

  const completeProject =
    async (id) => {

      try {

        await API.put(
          `/projects/update-status/${id}`,
          {
            status: "Completed"
          }
        );

        loadProjects();

      } catch (error) {

        alert(
          error.response?.data?.message ||
          "Failed to update project"
        );

      }

    };

  const totalProjects =
    projects.length;

  const completedProjects =
    projects.filter(
      p => p.status === "Completed"
    ).length;

  const pendingProjects =
    totalProjects -
    completedProjects;

  const completedPercent =
    totalProjects > 0
      ? (
          completedProjects /
          totalProjects
        ) * 100
      : 0;

  const pendingPercent =
    totalProjects > 0
      ? (
          pendingProjects /
          totalProjects
        ) * 100
      : 0;

  return (

    <div className="employee-page">

      <h1 className="employee-title">
        My Projects
      </h1>

      <div className="employee-summary">

        <div
          className="employee-circle"
          style={{
            "--completed":
              `${completedPercent}%`
          }}
        >

          <div className="circle-details">

            <h3>
              Progress
            </h3>

            <p>
              ✅ Completed:
              {" "}
              {completedProjects}
            </p>

            <p>
              ⏳ Pending:
              {" "}
              {pendingProjects}
            </p>

          </div>

        </div>

      </div>

      <div className="project-table-container">

        <table className="project-table">

          <thead>

            <tr>

              <th>
                Project Title
              </th>

              <th>
                Description
              </th>

              <th>
                Status
              </th>

              <th>
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {projects.length > 0 ? (

              projects.map(project => (

                <tr
                  key={project._id}
                >

                  <td>
                    {project.title}
                  </td>

                  <td>
                    {project.description}
                  </td>

                  <td>
                    {project.status}
                  </td>

                  <td>

                    {project.status !==
                    "Completed" ? (

                      <button
                        onClick={() =>
                          completeProject(
                            project._id
                          )
                        }
                        className="complete-btn"
                      >
                        Mark Complete
                      </button>

                    ) : (

                      <span
                        className="completed-text"
                      >
                        Completed
                      </span>

                    )}

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="4"
                >
                  No Projects Assigned
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

};

export default EmployeeDashboard;