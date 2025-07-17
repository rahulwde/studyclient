import React, { use, useState } from "react";
import { useForm } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from "./Context/AuthContext";
import { useLocation, useNavigate } from "react-router";
import axios from "axios";
import useAxiosSecure from "../hooks/useAxiosSecure";

const LoginForm = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";
 const axiosSecure = useAxiosSecure()
  const { signIn, googleSignIn, createUser, setUser } = use(AuthContext);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      if (isLogin) {
        const userCredential = await signIn(data.email, data.password);
        setUser(userCredential.user);
        navigate(from, { replace: true });
      } else {
        const userCredential = await createUser(data.email, data.password);
        await setUser(userCredential.user); 
        // You can also update displayName here
        const usersData = {
          role :"student",
         name : userCredential.user.displayName,
         email : userCredential.user.email,
        }
        axiosSecure.post("/users", usersData ).then(res=>console.log(res.data))
        // axios.post("/users",usersData).then(res=>console.log(res.data))
        navigate(from, { replace: true });
      }
    } catch (error) {
      console.error("Auth Error:", error.message);
      alert(error.message); // You can replace this with toast
    }
  };
  const handleGoogleLogin = () => {
    googleSignIn()
      .then(result => {
        // Swal.fire("Success", "Google Login successful!", "success");
        console.log(result)
                navigate(from, { replace: true });

      
      })
      .catch(error => {
        // Swal.fire("Error", error.message, "error");
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-blue-200 p-4">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-md p-6 space-y-6">
        {/* Tabs */}
        <div className="flex justify-between">
          <button
            onClick={() => setIsLogin(true)}
            className={`w-1/2 py-2 font-medium ${
              isLogin
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`w-1/2 py-2 font-medium ${
              !isLogin
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500"
            }`}
          >
            Signup
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                {...register("name", { required: "Name is required" })}
                className="w-full px-4 py-2 border rounded-md"
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              className="w-full px-4 py-2 border rounded-md"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
                maxLength: {
                  value: 20,
                  message: "Password must be at most 20 characters",
                },
              })}
              className="w-full px-4 py-2 border rounded-md"
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 transition"
          >
            {isLogin ? "Login" : "Signup"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center justify-center">
          <div className="h-px bg-gray-300 w-full" />
          <span className="mx-2 text-gray-500">OR</span>
          <div className="h-px bg-gray-300 w-full" />
        </div>

        {/* Google Login */}
        <button
          onClick={handleGoogleLogin}
          type="button"
          className="flex items-center justify-center gap-3 w-full border border-gray-300 py-2 rounded-md hover:bg-gray-100 transition"
        >
          <FcGoogle className="text-2xl" />
          <span className="font-medium text-gray-700">
            {isLogin ? "Login" : "Signup"} with Google
          </span>
        </button>
      </div>
    </div>
  );
};

export default LoginForm;
