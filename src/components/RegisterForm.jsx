import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useLocation } from "react-router";
import { AuthContext } from "./Context/AuthContext";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { FcGoogle } from "react-icons/fc";

const RegisterForm = () => {
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";
  const axiosSecure = useAxiosSecure();
  const { createUser, setUser, updateUserProfile, googleSignIn } = useContext(AuthContext);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleImageUpload = async (imageFile) => {
    const formData = new FormData();
    formData.append("image", imageFile);

    const imgbbApi = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`;
    const res = await fetch(imgbbApi, {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    return data.data.url;
  };

  const onSubmit = async (data) => {
    try {
      setUploading(true);

      const imageURL = await handleImageUpload(data.image[0]);
      const userCredential = await createUser(data.email, data.password);

      await updateUserProfile({
        displayName: data.name,
        photoURL: imageURL,
      });

      setUser({
        ...userCredential.user,
        displayName: data.name,
        photoURL: imageURL,
      });

      const usersData = {
        role: "student",
        name: data.name,
        email: data.email,
        image: imageURL,
      };

      await axiosSecure.post("/users", usersData);
      navigate(from, { replace: true });
    } catch (err) {
      console.error("Signup Error:", err.message);
      alert(err.message);
    } finally {
      setUploading(false);
    }
  };

const handleGoogleLogin = async () => {
  try {
    const result = await googleSignIn();
    const loggedInUser = result.user;

    const usersData = {
      role: "student",
      name: loggedInUser.displayName,
      email: loggedInUser.email,
      image: loggedInUser.photoURL,
    };

    // even if same email, backend will skip insert
    await axiosSecure.post("/users", usersData);

    setUser(loggedInUser);
    navigate(from, { replace: true });
  } catch (error) {
    console.error("Google Sign-in Error:", error.message);
    alert("Google login failed. Please try again.");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-blue-200 p-4">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-md p-6 space-y-6">
        <h2 className="text-2xl font-bold text-center">Register</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              {...register("name", { required: "Name is required" })}
              className="w-full px-4 py-2 border rounded-md"
            />
            {errors.name && <p className="text-red-500">{errors.name.message}</p>}
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Profile Image</label>
            <input
              type="file"
              {...register("image", { required: "Image is required" })}
              className="w-full px-4 py-2 border rounded-md"
              accept="image/*"
            />
            {errors.image && <p className="text-red-500">{errors.image.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              className="w-full px-4 py-2 border rounded-md"
            />
            {errors.email && <p className="text-red-500">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Minimum 6 characters" },
                maxLength: { value: 20, message: "Maximum 20 characters" },
              })}
              className="w-full px-4 py-2 border rounded-md"
            />
            {errors.password && <p className="text-red-500">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={uploading}
            className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 transition"
          >
            {uploading ? "Creating..." : "Sign Up"}
          </button>
        </form>

        {/* Google Sign In */}
        <div className="text-center">
          <p className="my-2 text-gray-500">or</p>
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full flex justify-center items-center gap-2 bg-white border border-gray-300 hover:shadow-md text-gray-700 py-2 rounded-md transition"
          >
            <FcGoogle className="text-2xl" />
            Sign up with Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;
