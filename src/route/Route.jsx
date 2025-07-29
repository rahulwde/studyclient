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
import StudySessionDetailsPage from "../page/SessionDetailsPage";
import DashBoard from "../Dashboard/DashBoard";
import PrivateRoute from "../components/PrivateRoute";
import Payment from "../Dashboard/payment/Payment";
import UserManage from "../Dashboard/Tutor/AdminDashboard/UserMange";
import CreateStudySession from "../Dashboard/Tutor/CreateStudySessionForm";
import MyBookedSessions from "../Dashboard/Student/MyBookedSession";
import BookedSessionDetailsPage from "../Dashboard/Student/BookedSessionDetailsPage";
import CreateNoteForm from "../Dashboard/Student/CreateNoteForm";
import ManagePersonalNotes from "../Dashboard/Student/ManagePersonalNotes";
import ViewSessionsForMaterials from "../Dashboard/Student/ViewSessionsForMaterials";
import AdminRoute from "../root/AdminRoute";
import Unauthorized from "../components/Unauthorized";
import TutorRoute from "../root/TutorRoute";
import StudentRoute from "../root/StudentRoute";
import DashboardHome from "../Dashboard/DashboardHome";
import ErrorElement from "../components/ErrorElement";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement:<ErrorElement></ErrorElement>,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "login",
        element: <LoginForm />,
      },
      {
        path: "register",
        element: <RegisterForm></RegisterForm>,
      },
      
     
      {
        path: "studySession",
        element:<PrivateRoute><StudySessionsPage></StudySessionsPage></PrivateRoute>
       },{
       path:"unauthorized",
       element:<Unauthorized></Unauthorized>
      },

      {
        path: "studySession/:id",
        element:<PrivateRoute><StudySessionDetailsPage></StudySessionDetailsPage></PrivateRoute>
       },
      {
        path: "payment/:id",
        element: <Payment></Payment>,
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashBoard></DashBoard>{" "}
      </PrivateRoute>
    ),
    children: [
      {
        path:"home",
        Component:<DashboardHome></DashboardHome>
      },
      {
        path: "allSession",
        element: <AdminRoute><AdminSessions></AdminSessions></AdminRoute>
      },
      {
        path: "allMaterials",
        element:<AdminRoute><AdminAllMaterials></AdminAllMaterials></AdminRoute>
      },
      {
        path: "allUser",
        element: <AdminRoute><UserManage></UserManage></AdminRoute>
      },
      {
        path: "createSession",
        element: <TutorRoute><CreateStudySession></CreateStudySession></TutorRoute>,
      },
      {
        path: "mySession",
        element: <TutorRoute><MyStudySessions></MyStudySessions></TutorRoute>,
      },
      {
        path: "material",
        element: <TutorRoute><TutorMaterials></TutorMaterials></TutorRoute>,
      },
      {
        path: "myBookedSessions",
        element:<StudentRoute> <MyBookedSessions /></StudentRoute>,
      },
      {
        path: "bookedSessionDetails/:id",
        element: <StudentRoute><BookedSessionDetailsPage></BookedSessionDetailsPage></StudentRoute>,
      },
      {path:"createNote",
        element:<StudentRoute><CreateNoteForm></CreateNoteForm></StudentRoute>

      },
      {
        path:"PersonalNotes",
        element:<StudentRoute><ManagePersonalNotes></ManagePersonalNotes></StudentRoute>
      },
      {
        path:"viewMaterials",
        element:<StudentRoute><ViewSessionsForMaterials></ViewSessionsForMaterials></StudentRoute>
      }
    ],
  },
]);
