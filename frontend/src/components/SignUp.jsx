import React from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import Login from "./Login";

function SignUp() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      // TODO: replace with actual signup API call
      console.log("SignUp data:", data);

      // simulate network delay
      await new Promise((r) => setTimeout(r, 600));

      // on success
      navigate("/");
    } catch (err) {
      console.error("Signup error:", err);
      // handle/display error as needed
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-slate-900 dark:text-white px-4">
      <div className="bg-white dark:bg-slate-800 shadow-lg rounded-lg p-8 w-full max-w-md">
        {/* Back to Home */}
        <button onClick={() => navigate("/")} className="text-blue-500 underline mb-4">
          ← Back to Home
        </button>

        <h2 className="text-2xl font-bold text-center mb-6">Create an Account</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Full Name */}
          <div className="mb-4">
            <label className="block mb-1">Full Name</label>
            <input
              name="name"
              type="text"
              placeholder="Enter your name"
              className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-700"
              {...register("name", {
                required: "Name is required",
                minLength: { value: 3, message: "Name must be at least 3 characters" },
              })}
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block mb-1">Email</label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-700"
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
              })}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="block mb-1">Password</label>
            <input
              name="password"
              type="password"
              placeholder="Enter your password"
              className="w-full px-3 py-2 border rounded-md outline-none dark:bg-slate-700"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Password must be at least 6 characters" },
              })}
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-pink-500 text-white py-2 rounded-md hover:bg-pink-600 duration-200"
          >
            {isSubmitting ? "Signing up..." : "Sign Up"}
          </button>
        </form>

        {/* Login link (opens modal) */}
        <p className="text-center mt-4">
          Already registered?{" "}
          <button
            type="button"
            className="text-blue-500 underline"
            onClick={() => document.getElementById("my_modal_3")?.showModal()}
          >
            Login
          </button>
        </p>
      </div>

      {/* Login Modal (rendered so dialog exists) */}
      <Login />
    </div>
  );
}

export default SignUp;
