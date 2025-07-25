import { Lock } from "lucide-react";
import { Link } from "react-router";

const Unauthorized = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-purple-700 via-indigo-800 to-blue-900 text-white p-6">
      <div className="bg-white bg-opacity-10 backdrop-blur-md p-10 rounded-2xl shadow-lg text-center max-w-md w-full">
        <div className="flex justify-center mb-4">
          <Lock size={60} className="text-red-400" />
        </div>
        <h1 className="text-3xl font-bold mb-2">Access Denied</h1>
        <p className="text-lg mb-6 text-gray-200">
          You are not authorized to view this page.
        </p>
        <Link
          to="/"
          className="inline-block mt-4 px-6 py-2 rounded-full bg-red-500 hover:bg-red-600 transition-colors duration-300 font-semibold text-white"
        >
          🔙 Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;
