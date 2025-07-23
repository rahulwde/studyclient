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

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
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
        path: "createSession",
        Component: CreateStudySessionForm,
      },
      {
        path: "mySession",
        element: <MyStudySessions></MyStudySessions>,
      },
      {
        path: "studySession",
        Component: StudySessionsPage,
      },

      {
        path: "studySession/:id",
        Component: StudySessionDetailsPage,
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
        path: "allSession",
        element: <AdminSessions></AdminSessions>,
      },
      {
        path: "allMaterials",
        element: <AdminAllMaterials></AdminAllMaterials>,
      },
      {
        path: "allUser",
        element: <UserManage></UserManage>,
      },
      {
        path: "createSession",
        element: <CreateStudySession></CreateStudySession>,
      },
      {
        path: "mySession",
        element: <MyStudySessions></MyStudySessions>,
      },
      {
        path: "material",
        element: <TutorMaterials></TutorMaterials>,
      },
      {
        path: "myBookedSessions",
        element: <MyBookedSessions />,
      },
      {
        path: "bookedSessionDetails/:id",
        element: <BookedSessionDetailsPage></BookedSessionDetailsPage>,
      },
      {path:"createNote",
        element:<CreateNoteForm></CreateNoteForm>

      },
      {
        path:"PersonalNotes",
        element:<ManagePersonalNotes></ManagePersonalNotes>
      },
      {
        path:"viewMaterials",
        element:<ViewSessionsForMaterials></ViewSessionsForMaterials>
      }
    ],
  },
]);
