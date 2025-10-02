import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../App";

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState(""); // For backend/general errors

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // clear field error while typing
    setGeneralError(""); // clear general error on typing
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.fullName) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setErrors({});
      setGeneralError("");
      const res = await axios.post(`${serverUrl}/api/auth/signup`, formData);
      console.log("Signup Success:", res.data);
      alert("Signup successful! Please login.");
      navigate("/login");
    } catch (err) {
      if (err.response) {
        const { status, data } = err.response;
        if (status === 400 || status === 409) {
          // backend might return field-specific errors
          if (data.errors) {
            setErrors(data.errors);
          } else if (data.message) {
            setGeneralError(data.message);
          }
        } else {
          setGeneralError("Something went wrong. Please try again later.");
        }
      } else {
        setGeneralError("Network error. Please check your connection.");
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-3">
          Create an Account ✨
        </h2>
        <p className="text-center text-gray-500 mb-4">
          Sign up to get started with our platform
        </p>

        {/* General backend error */}
        {generalError && (
          <p className="text-red-500 text-center mb-4">{generalError}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              className={`mt-1 block w-full p-3 border rounded-lg focus:ring-2 focus:outline-none ${
                errors.fullName ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-green-500"
              }`}
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
            />
            {errors.fullName && (
              <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              className={`mt-1 block w-full p-3 border rounded-lg focus:ring-2 focus:outline-none ${
                errors.email ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-green-500"
              }`}
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              name="password"
              className={`mt-1 block w-full p-3 border rounded-lg focus:ring-2 focus:outline-none ${
                errors.password ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-green-500"
              }`}
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white font-semibold py-3 rounded-lg hover:bg-green-700 transition duration-200 shadow-md"
          >
            Sign Up
          </button>
        </form>

        <div className="flex items-center my-6">
          <hr className="flex-grow border-gray-300" />
          <span className="px-2 text-gray-400 text-sm">OR</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        <button className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-lg py-3 hover:bg-gray-50 transition shadow-sm">
          <FcGoogle className="w-6 h-6" />
          <span className="text-gray-700 font-medium">Sign up with Google</span>
        </button>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-green-600 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
