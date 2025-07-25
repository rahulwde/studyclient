import React, { use } from "react";
import { Navigate, useLocation } from "react-router";
  import Loader from "../components/Loader";
import { AuthContext } from "../components/Context/AuthContext";
import useUserRole from "../hooks/useUserRole";
 
const AdminRoute = ({ children }) => {
  const { user, loading } = use(AuthContext)
  const { role, roleLoading } = useUserRole();
  const location = useLocation();

  if (loading || roleLoading) {
    return <Loader />;  
  }

  if (user && role === "admin") {
    return children;
  }

  return <Navigate to="/unauthorized" state={{ from: location }} replace />;
};

export default AdminRoute;
