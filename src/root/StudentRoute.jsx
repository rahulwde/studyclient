// routes/StudentRoute.jsx
import { Navigate } from "react-router";
import useUserRole from "../hooks/useUserRole";
import Loader from "../components/Loader";
  
const StudentRoute = ({ children }) => {
  const { role, roleLoading } = useUserRole();

  if (roleLoading) {
    return <Loader />;
  }

  if (role === "student") {
    return children;
  }

  return <Navigate to="/unauthorized" />;
};

export default StudentRoute;
