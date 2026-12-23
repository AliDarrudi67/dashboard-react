import { Navigate } from "react-router";

const PrivateRoute = ({ children }) => {
  const login = false;

  if (!login) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default PrivateRoute;
