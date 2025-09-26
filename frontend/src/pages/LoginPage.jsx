// import React from "react";

// const LoginPage = () => {
//   return (
//     <div className="flex items-center justify-center min-h-screen bg-blue-50">
//       <div className="w-full max-w-md p-8 bg-white shadow-lg rounded-2xl">
//         {/* Top Icon */}
//         <div className="flex justify-center mb-4">
//           <div className="w-16 h-16 bg-blue-100 flex items-center justify-center rounded-full">
//             <span className="text-blue-600 text-3xl">🔑</span>
//           </div>
//         </div>

//         {/* Heading */}
//         <h2 className="text-2xl font-bold text-center text-gray-800">
//           Hey, good to see you again!
//         </h2>
//         <p className="text-sm text-center text-gray-500 mb-6">
//           Log in to get going.
//         </p>

//         {/* Form */}
//         <form>
//           <div className="mb-4">
//             <label
//               htmlFor="email"
//               className="block text-sm font-medium text-gray-600 mb-1"
//             >
//               Email or Username
//             </label>
//             <input
//               type="text"
//               id="email"
//               className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
//               placeholder="Enter your email or username"
//             />
//           </div>

//           <div className="mb-6">
//             <label
//               htmlFor="password"
//               className="block text-sm font-medium text-gray-600 mb-1"
//             >
//               Password
//             </label>
//             <input
//               type="password"
//               id="password"
//               className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
//               placeholder="Enter your password"
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
//           >
//             Sign in
//           </button>
//         </form>

//         {/* Links */}
//         <div className="flex justify-between mt-6 text-sm text-blue-600">
//           <a href="#" className="hover:underline">
//             Start a free trial
//           </a>
//           <a href="#" className="hover:underline">
//             Forgot your password?
//           </a>
//         </div>

//         {/* Back Button */}
//         <div className="mt-6 text-center">
//           <a href="#" className="text-sm text-blue-600 hover:underline">
//             Back
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please fill in both fields.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:4000/api/auth/login", {
        email,
        password,
      });

      // Save token (optional)
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      alert("Login successful!");
      navigate("/dashboard"); // redirect after login
    } catch (err) {
      setError(
        err.response?.data?.error || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-50">
      <div className="w-full max-w-md p-8 bg-white shadow-lg rounded-2xl">
        {/* Top Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-blue-100 flex items-center justify-center rounded-full">
            <span className="text-blue-600 text-3xl">🔑</span>
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Hey, good to see you again!
        </h2>
        <p className="text-sm text-center text-gray-500 mb-6">
          Log in to get going.
        </p>

        {/* Error message */}
        {error && (
          <div className="mb-4 text-red-500 text-sm text-center">{error}</div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-600 mb-1"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-6 relative">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-600 mb-1"
            >
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
              placeholder="Enter your password"
            />
            <button
              type="button"
              className="absolute right-3 top-8 text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>

          <button
            type="submit"
            className={`w-full py-2 rounded-lg text-white ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-500 hover:bg-green-600 transition"
            }`}
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        {/* Links */}
        <div className="flex justify-between mt-6 text-sm text-blue-600">
          <a href="#" className="hover:underline">
            Start a free trial
          </a>
          <a href="#" className="hover:underline">
            Forgot your password?
          </a>
        </div>

        {/* Back Button */}
        <div className="mt-6 text-center">
          <button
            onClick={() => navigate(-1)}
            className="text-sm text-blue-600 hover:underline"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
