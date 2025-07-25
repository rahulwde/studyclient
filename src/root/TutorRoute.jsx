// routes/TutorRoute.jsx
import { Navigate } from "react-router";
 import Loader from "../components/Loader";
import useUserRole from "../hooks/useUserRole";
 
const TutorRoute = ({ children }) => {
  const { role, roleLoading } = useUserRole();

  if (roleLoading) {
    return <Loader></Loader>;
  }

  if (role === "tutor") {
    return children;
  }

  return <Navigate to="/unauthorized" />;
};

export default TutorRoute;
