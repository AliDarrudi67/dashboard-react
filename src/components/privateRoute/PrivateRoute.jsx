import { useEffect, useState } from "react";
import { Navigate } from "react-router";
import { ApiEndpoints } from "../../config/apiEndPoints";
import api from "../../services/api";

const PrivateRoute = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    const validateToken = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setIsAuthenticated(false);
        return;
      }

      try {
        const response = await api.get(ApiEndpoints.admin.tokenValidate);

        setIsAuthenticated(response.result === true);
      } catch (error) {
        console.error("Token validation error:", error);
        setIsAuthenticated(false);
      }
    };

    validateToken();
  }, []);

  if (isAuthenticated === null) {
    return <div>در حال بررسی دسترسی...</div>;
  }

  if (!isAuthenticated) {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");

    return <Navigate to="/login" replace />;
  }

  return children;
};

export default PrivateRoute;
