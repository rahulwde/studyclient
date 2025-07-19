import { createBrowserRouter } from "react-router";
import MainLayout from "../Mainlayout/MainLayout";
import Home from "../components/Home/Home";
import LoginForm from "../components/LoginForm";
import CreateStudySessionForm from "../Dashboard/Tutor/CreateStudySessionForm";
import AdminDashbord from "../Dashboard/Tutor/AdminDashboard/UserMange";
import RegisterForm from "../components/RegisterForm";
import MyStudySessions from "../Dashboard/ModaratorDashboard/MyStudySessions";
import AdminSessions from "../Dashboard/Tutor/AdminDashboard/AdminSessions";
import UploadMaterialForm from "../Dashboard/ModaratorDashboard/UploadMaterialForm";
 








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
        path:"register",
        element:<RegisterForm></RegisterForm>
      },
      {
        path:"createSession",
        Component : CreateStudySessionForm 
      },
      {
        path:"mySession",
        element:<MyStudySessions></MyStudySessions>
      }
 
    ]
  },
  {
    path:"/dashBoard",
    element:<AdminDashbord></AdminDashbord>
  },
  {
    path:"/adminSession",
    element:<AdminSessions></AdminSessions>
  },{
    path:"/uploadMaterial",
    element:<UploadMaterialForm></UploadMaterialForm>
  }
]);