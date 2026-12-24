import { useEffect, useState } from "react";
import { Navigate } from "react-router";
import { ApiEndpoints } from "../../config/apiEndPoints";
import { environment } from "../../config/environment";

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
        const response = await fetch(
          `${environment.baseUrl}${ApiEndpoints.admin.tokenValidate(token)}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          },
        );

        const data = await response.json();

        setIsAuthenticated(response.ok && data.success === true);
      } catch (error) {
        console.error(error);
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
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default PrivateRoute;
