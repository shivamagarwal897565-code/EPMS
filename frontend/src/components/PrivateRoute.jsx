import { Navigate } from "react-router-dom";

const PrivateRoute = ({
  children
}) => {

  const token =
    localStorage.getItem(
      "token"
    );

  const user =
    localStorage.getItem(
      "user"
    );

  return token && user
    ? children
    : <Navigate to="/" />;

};

export default PrivateRoute;