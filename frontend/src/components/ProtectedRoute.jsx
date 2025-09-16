import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = () => {
  const { token } = useAuth();

  // If token is missing or invalid, redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  console.log("Token in ProtectedRoute:", token);
  // If valid, allow access to child route
  return <Outlet />;
};

export default ProtectedRoute;
