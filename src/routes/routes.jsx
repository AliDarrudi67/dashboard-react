import { createBrowserRouter } from "react-router";
import PrivateRoute from "../components/privateRoute/PrivateRoute";
import DashboardLayout from "../layouts/dashboardLayout";
import Index from "../pages/private/index/Index";
import Login from "../pages/public/login/Login";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      {
        path: "",
        element: <Index />,
      },
    ],
  },
]);
export default router;
