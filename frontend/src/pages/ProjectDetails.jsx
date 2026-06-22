import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import "../DashboardPages.css";

const ProjectDetails = () => {

  const { id } = useParams();

  const [project, setProject] =
    useState(null);

  useEffect(() => {

    loadProject();

  }, []);

  const loadProject = async () => {

    try {

      const { data } =
        await API.get(
          `/projects/${id}`
        );

      setProject(data);

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Failed to load project details"
      );

    }

  };

  if (!project) {

    return (
      <div className="page-container">
        <div className="page-card">
          <h2 className="page-title">
            Loading...
          </h2>
        </div>
      </div>
    );

  }

  return (

    <div className="page-container">

      <div className="page-card">

        <h2 className="page-title">
          {project.title}
        </h2>

        <div
          className="form-container"
          style={{
            maxWidth: "800px",
            fontSize: "18px",
            lineHeight: "2"
          }}
        >

          <p>
            <strong>Description:</strong>{" "}
            {project.description}
          </p>

          <p>
            <strong>Employee:</strong>{" "}
            {
              project
                .assignedEmployee
                ?.fullName
            }
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {
              project
                .assignedEmployee
                ?.email
            }
          </p>

          <p>
            <strong>Status:</strong>{" "}
            {project.status}
          </p>

          <p>
            <strong>Start Date:</strong>{" "}
            {
              project.startDate
                ? new Date(
                    project.startDate
                  ).toLocaleDateString()
                : "N/A"
            }
          </p>

          <p>
            <strong>End Date:</strong>{" "}
            {
              project.endDate
                ? new Date(
                    project.endDate
                  ).toLocaleDateString()
                : "N/A"
            }
          </p>

        </div>

      </div>

    </div>

  );

};

export default ProjectDetails;