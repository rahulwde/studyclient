import {  NavLink, Outlet, useLocation } from "react-router";
import { Link } from "react-router";
import useUserRole from "../hooks/useUserRole";

const DashBoard = () => {
  const location = useLocation();
  const {role , roleLoading} = useUserRole()
  console.log(role)

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-72 bg-white shadow-md p-5 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-6 text-center text-indigo-600">Dashboard</h2>

          <ul className="space-y-2">
            <li>
              <NavLink
                to="dashboard/home"
                className={({ isActive }) =>
                  isActive
                    ? "block bg-indigo-500 text-white font-semibold rounded px-4 py-2"
                    : "block hover:bg-indigo-100 rounded px-4 py-2"
                }
              >
                Dashboard Home
              </NavLink>
            </li>
         {
          !roleLoading && role ==="admin" && 
          <>
           <li>
              <NavLink
                to="/dashboard/allSession"
                className={({ isActive }) =>
                  isActive
                    ? "block bg-indigo-500 text-white font-semibold rounded px-4 py-2"
                    : "block hover:bg-indigo-100 rounded px-4 py-2"
                }
              >
                All Sessions
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/dashboard/allMaterials"
                className={({ isActive }) =>
                  isActive
                    ? "block bg-indigo-500 text-white font-semibold rounded px-4 py-2"
                    : "block hover:bg-indigo-100 rounded px-4 py-2"
                }
              >
                All Materials
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/dashboard/allUser"
                className={({ isActive }) =>
                  isActive
                    ? "block bg-indigo-500 text-white font-semibold rounded px-4 py-2"
                    : "block hover:bg-indigo-100 rounded px-4 py-2"
                }
              >
                 All User
              </NavLink>
            </li>
          
          </> 
         }
           
            {
               !roleLoading && role ==="tutor" && 
               <>
               <li>
              <NavLink
                to="/dashboard/createSession"
                className={({ isActive }) =>
                  isActive
                    ? "block bg-indigo-500 text-white font-semibold rounded px-4 py-2"
                    : "block hover:bg-indigo-100 rounded px-4 py-2"
                }
              >
                Create Session
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/mySession"
                className={({ isActive }) =>
                  isActive
                    ? "block bg-indigo-500 text-white font-semibold rounded px-4 py-2"
                    : "block hover:bg-indigo-100 rounded px-4 py-2"
                }
              >
                My Study Session
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/material"
                className={({ isActive }) =>
                  isActive
                    ? "block bg-indigo-500 text-white font-semibold rounded px-4 py-2"
                    : "block hover:bg-indigo-100 rounded px-4 py-2"
                }
              >
                My Materials
              </NavLink>
            </li>
               </>
            }
            {
                !roleLoading && role ==="student" && 
                <>
                             
                <li>
              <NavLink
                to="/dashboard/myBookedSessions"
                className={({ isActive }) =>
                  isActive
                    ? "block bg-indigo-500 text-white font-semibold rounded px-4 py-2"
                    : "block hover:bg-indigo-100 rounded px-4 py-2"
                }
              >
               myBookedSessions
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/createNote"
                className={({ isActive }) =>
                  isActive
                    ? "block bg-indigo-500 text-white font-semibold rounded px-4 py-2"
                    : "block hover:bg-indigo-100 rounded px-4 py-2"
                }
              >
               createNote
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/PersonalNotes"
                className={({ isActive }) =>
                  isActive
                    ? "block bg-indigo-500 text-white font-semibold rounded px-4 py-2"
                    : "block hover:bg-indigo-100 rounded px-4 py-2"
                }
              >
               ManagePersonalNotes
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/viewMaterials"
                className={({ isActive }) =>
                  isActive
                    ? "block bg-indigo-500 text-white font-semibold rounded px-4 py-2"
                    : "block hover:bg-indigo-100 rounded px-4 py-2"
                }
              >
               ViewMaterials
              </NavLink>
            </li>                
                
                
                </>
            }
          </ul>
        </div>

        <div>
          <Link to="/">
            <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium w-full py-2 rounded shadow mt-6">
              ⬅ Back to Home
            </button>
          </Link>
        </div>
      </aside>

      {/* Main Content / Outlet */}
      <main className="flex-1 p-6">
        {/* Optional top header inside main */}
        <h1 className="text-2xl font-bold text-indigo-600 mb-4">
          {location.pathname === "/dashboard"
            ? "Welcome to your Dashboard"
            : "Dashboard - " + location.pathname.split("/").pop()}
        </h1>

        <div className="bg-white p-6 rounded shadow">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashBoard;
