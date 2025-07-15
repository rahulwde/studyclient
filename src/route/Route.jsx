import { createBrowserRouter } from "react-router";
import MainLayout from "../Mainlayout/MainLayout";
import Home from "../components/Home/Home";
import LoginForm from "../components/LoginForm";
import CreateStudySessionForm from "../Dashboard/Tutor/CreateStudySessionForm";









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
      }
    ]
  },
]);