import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import Employees from "./pages/Employees";
import Projects from "./pages/Projects";
import AddEmployee from "./pages/AddEmployee";
import CreateProject from "./pages/CreateProject";
import Profile from "./pages/Profile";
import EditEmployee from "./pages/EditEmployee";
import EditProject from "./pages/EditProject";
import ProjectDetails from "./pages/ProjectDetails";
import PrivateRoute from "./components/PrivateRoute";
import AdminRoute from "./components/AdminRoute";
import EditProfile from "./pages/EditProfile";

import DashboardLayout from "./layouts/DashboardLayout";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          element={
            <PrivateRoute>
              <DashboardLayout />
            </PrivateRoute>
          }
        >

          <Route
            path="/employee"
            element={<EmployeeDashboard />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />

            <Route
  path="/profile/edit"
  element={<EditProfile />}
/>


          <Route
            path="/employees"
            element={
              <AdminRoute>
                <Employees />
              </AdminRoute>
            }
          />

          <Route
            path="/employees/add"
            element={
              <AdminRoute>
                <AddEmployee />
              </AdminRoute>
            }
          />

          <Route
            path="/projects"
            element={
              <AdminRoute>
                <Projects />
              </AdminRoute>
            }
          />

          <Route
 path="/employees/edit/:id"
 element={
  <AdminRoute>
   <EditEmployee />
  </AdminRoute>
 }
/>

<Route
 path="/projects/edit/:id"
 element={
  <AdminRoute>
   <EditProject />
  </AdminRoute>
 }
/>

<Route
 path="/projects/:id"
 element={
  <AdminRoute>
   <ProjectDetails />
  </AdminRoute>
 }
/>
          <Route
            path="/projects/add"
            element={
              <AdminRoute>
                <CreateProject />
              </AdminRoute>
            }
          />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;