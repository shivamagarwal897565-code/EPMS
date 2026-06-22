import { Navigate } from "react-router-dom";

const AdminRoute = ({
  children
}) => {

  const token =
    localStorage.getItem(
      "token"
    );

  let user = null;

  try {

    user = JSON.parse(
      localStorage.getItem(
        "user"
      )
    );

  } catch {

    user = null;

  }

  if (!token) {

    return <Navigate to="/" />;

  }

  if (
    user?.role !== "admin"
  ) {

    return <Navigate to="/" />;

  }

  return children;

};

export default AdminRoute;