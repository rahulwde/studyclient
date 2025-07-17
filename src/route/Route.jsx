import { createBrowserRouter } from "react-router";
import MainLayout from "../Mainlayout/MainLayout";
import Home from "../components/Home/Home";
import LoginForm from "../components/LoginForm";
import CreateStudySessionForm from "../Dashboard/Tutor/CreateStudySessionForm";
import AdminDashbord from "../Dashboard/Tutor/AdminDashboard/UserMange";
 








export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout/>,
    children: [
      {
        index: true , Component: Home
      },
      {
        path:"login",
        element: <LoginForm/>
      },
      {
        path:"createSession",
        Component : CreateStudySessionForm 
      },
 
    ]
  },
  {
    path:"/dashBoard",
    element:<AdminDashbord></AdminDashbord>
  }
]);