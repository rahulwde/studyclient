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
import TutorMaterials from "../Dashboard/ModaratorDashboard/TutorMaterials";
import AdminAllMaterials from "../Dashboard/Tutor/AdminDashboard/AdminAllMaterials";
import StudySessionsPage from "../page/StudySessionsPage";
import StudySessionDetailsPage from "../page/StudySessionsPage";
 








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
      },
      {
        path:"studySession",
        Component:StudySessionsPage
      },
 
      {
        path:"studySession/:id",
        Component:StudySessionDetailsPage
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
  },{
    path:"tutormaterials",
    Component:TutorMaterials
  },
  {
    path:"adminMaterials",
    Component:AdminAllMaterials
  }
]);