import {
  useEffect,
  useState
} from "react";

import "../Employees.css";

import {
  useNavigate
} from "react-router-dom";

import API from "../api/axios";

const Employees = () => {

  const navigate = useNavigate();

  const [employees, setEmployees] =
    useState([]);

  const [keyword, setKeyword] =
    useState("");

  const [page, setPage] =
    useState(1);

  const [totalPages, setTotalPages] =
    useState(1);

  useEffect(() => {
    loadEmployees();
  }, [page]);

  const loadEmployees =
    async () => {

      try {

        const { data } =
          await API.get(
            `/employees?page=${page}`
          );

        setEmployees(
          data.employees
        );

        setTotalPages(
          data.totalPages
        );

      } catch (error) {

        alert(
          error.response?.data?.message ||
          "Failed to load employees"
        );

      }

    };

  const searchEmployee =
    async () => {

      try {

        if (!keyword.trim()) {

          setPage(1);
          loadEmployees();
          return;

        }

        const { data } =
          await API.get(
            `/employees/search?keyword=${keyword}`
          );

        setEmployees(data);

        setPage(1);

        setTotalPages(1);

      } catch (error) {

        alert(
          error.response?.data?.message ||
          "Search failed"
        );

      }

    };

  const deleteEmployee =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Delete Employee?"
        );

      if (!confirmDelete)
        return;

      try {

        await API.delete(
          `/employees/${id}`
        );

        alert(
          "Employee Deleted Successfully"
        );

        loadEmployees();

      } catch (error) {

        alert(
          error.response?.data?.message ||
          "Failed to delete employee"
        );

      }

    };

  return (

    <div className="employees-page">

      <div className="employees-card">

        <div className="employees-header">

          <h2 className="employees-title">
            Employees
          </h2>

          <button
            onClick={() =>
              navigate("/employees/add")
            }
            className="add-btn"
          >
            Add Employee
          </button>

        </div>

        <div className="search-section">

          <input
            type="text"
            value={keyword}
            onChange={(e) =>
              setKeyword(
                e.target.value
              )
            }
            placeholder="Search Employee..."
            className="search-input"
          />

          <button
            onClick={searchEmployee}
            className="search-btn"
          >
            Search
          </button>

        </div>

        <div className="table-wrapper">

          <table className="employee-table">

            <thead>

              <tr>

                <th>Name</th>

                <th>Email</th>

                <th>Contact</th>

                <th>Department</th>

                <th>Designation</th>

                <th>Role</th>

                <th>Created</th>

                <th>Updated</th>

                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {employees.length > 0 ? (

                employees.map((emp) => (

                  <tr key={emp._id}>

                    <td>
                      {emp.fullName}
                    </td>

                    <td>
                      {emp.email}
                    </td>

                    <td>
                      {emp.contactNumber || "-"}
                    </td>

                    <td>
                      {emp.department || "-"}
                    </td>

                    <td>
                      {emp.designation || "-"}
                    </td>

                    <td>
                      {emp.role}
                    </td>

                    <td>
                      {emp.createdAt
                        ? new Date(
                            emp.createdAt
                          ).toLocaleDateString()
                        : "-"}
                    </td>

                    <td>
                      {emp.updatedAt
                        ? new Date(
                            emp.updatedAt
                          ).toLocaleDateString()
                        : "-"}
                    </td>

                    <td>

                      <div className="action-buttons">

                        <button
                          onClick={() =>
                            navigate(
                              `/employees/edit/${emp._id}`
                            )
                          }
                          className="edit-btn"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            deleteEmployee(
                              emp._id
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
                    className="no-data"
                  >
                    No Employees Found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        <div className="pagination">

          <button
            disabled={page === 1}
            onClick={() =>
              setPage(page - 1)
            }
          >
            Prev
          </button>

          <span>
            Page {page} of {totalPages}
          </span>

          <button
            disabled={
              page === totalPages
            }
            onClick={() =>
              setPage(page + 1)
            }
          >
            Next
          </button>

        </div>

      </div>

    </div>

  );

};

export default Employees;