import { createBrowserRouter } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import Home from "../pages/Home";
import Users from "../pages/Users";
import Login from "../pages/Login";
import Profile from "../pages/Profile";     // ⬅ tambahkan ini
import ProtectedRoute from "./ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />
  },

  {
    path: "/",
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: "", element: <Home /> },
      { path: "users", element: <Users /> },
      { path: "profile", element: <Profile /> }, 
    ],
  },
]);

export default router;
