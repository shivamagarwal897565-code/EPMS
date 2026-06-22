import {
  useEffect,
  useState
} from "react";

import "../Projects.css";

import { useNavigate } from "react-router-dom";

import API from "../api/axios";

const Projects = () => {

  const navigate = useNavigate();

  const [projects, setProjects] =
    useState([]);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {

    try {

      const { data } =
        await API.get("/projects");

      setProjects(data);

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Failed to load projects"
      );

    }

  };

  const deleteProject =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Delete Project?"
        );

      if (!confirmDelete)
        return;

      try {

        await API.delete(
          `/projects/${id}`
        );

        loadProjects();

      } catch (error) {

        alert(
          error.response?.data?.message ||
          "Failed to delete project"
        );

      }

    };

  return (

    <div className="projects-container">

      <div className="projects-header">

        <h2 className="projects-title">
          Projects
        </h2>

        <button
          onClick={() =>
            navigate("/projects/add")
          }
          className="projects-add-btn"
        >
          Create Project
        </button>

      </div>

      <div className="projects-table-wrapper">

        <table className="projects-table">

          <thead>

            <tr>

              <th>Title</th>

              <th>Description</th>

              <th>Assigned Employee</th>

              <th>Start Date</th>

              <th>End Date</th>

              <th>Status</th>

              <th>Created</th>

              <th>Updated</th>

              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {projects.length > 0 ? (

              projects.map((project) => (

                <tr key={project._id}>

                  <td>
                    {project.title}
                  </td>

                  <td>
                    {project.description}
                  </td>

                  <td>
                    {
                      project
                        .assignedEmployee
                        ?.fullName || "-"
                    }
                  </td>

                  <td>
                    {project.startDate
                      ? new Date(
                          project.startDate
                        ).toLocaleDateString()
                      : "-"}
                  </td>

                  <td>
                    {project.endDate
                      ? new Date(
                          project.endDate
                        ).toLocaleDateString()
                      : "-"}
                  </td>

                  <td>
                    {project.status}
                  </td>

                  <td>
                    {project.createdAt
                      ? new Date(
                          project.createdAt
                        ).toLocaleDateString()
                      : "-"}
                  </td>

                  <td>
                    {project.updatedAt
                      ? new Date(
                          project.updatedAt
                        ).toLocaleDateString()
                      : "-"}
                  </td>

                  <td>

                    <div className="projects-actions">

                      <button
                        onClick={() =>
                          navigate(
                            `/projects/${project._id}`
                          )
                        }
                        className="view-btn"
                      >
                        View
                      </button>

                      <button
                        onClick={() =>
                          navigate(
                            `/projects/edit/${project._id}`
                          )
                        }
                        className="edit-btn"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          deleteProject(
                            project._id
                          )
                        }
                        className="delete-btn"
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="9"
                  className="no-projects"
                >
                  No Projects Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

};

export default Projects;