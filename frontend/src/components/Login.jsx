import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  // Validation function
  const handleLogin = () => {
    // Email pattern
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    // If everything is valid
    setError("");
    alert("Login successful! (You can replace this with backend login)");
  };

  return (
    <div>
      <dialog id="my_modal_3" className="modal">
        <div className="modal-box">

          {/* Close Button */}
          <form method="dialog">
            <button
              type="button"
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
              onClick={() => {
                document.getElementById("my_modal_3")?.close();
                navigate("/");
              }}
            >
              ✕
            </button>
          </form>

          <h3 className="font-bold text-lg">Login</h3>

          {/* Email */}
          <div className="mt-4 space-y-2">
            <span>Email</span>
            <br />
            <input
              type="email"
              placeholder="Enter your email"
              className="w-80 px-1 border rounded-md outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="mt-4 space-y-2">
            <span>Password</span>
            <br />
            <input
              type="password"
              placeholder="Enter your password"
              className="w-80 px-1 border rounded-md outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-500 text-sm mt-2 text-center">{error}</p>
          )}

          {/* Login Button */}
          <div className="flex justify-around mt-4">
            <button
              className="bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200"
              onClick={handleLogin}
            >
              Login
            </button>
          </div>

          {/* New User Signup Option */}
          <div className="text-center mt-4">
            <p className="text-sm">
              New user?{" "}
              <button
                className="text-blue-600 hover:underline"
                onClick={() => {
                  document.getElementById("my_modal_3")?.close();
                  navigate("/signup");
                }}
              >
                Sign up
              </button>
            </p>
          </div>

        </div>
      </dialog>
    </div>
  );
}

export default Login;
