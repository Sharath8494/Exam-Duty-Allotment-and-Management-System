"use client";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { BackgroundBeams } from "./Components/ui/Background-beams";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setErrorMessage("");
    setIsLoading(true);

    if (!email) {
      setErrorMessage("Please enter your email address.");
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/api/v1/auth/forgot-password", {
        email,
      });

      setMessage(response.data.message);
      setEmail("");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen font-sans bg-gradient-to-br from-[#0f172a] to-[#1e293b] flex items-center justify-center px-4">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white dark:bg-[#0f172a] rounded-2xl shadow-xl p-8 space-y-6 backdrop-blur-sm"
      >
        <h2 className="text-3xl font-semibold text-center text-gray-900 dark:text-white">
          Forgot Password
        </h2>
        
        <p className="text-center text-gray-600 dark:text-gray-400">
          Enter your email address and we'll send you a link to reset your password.
        </p>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="mt-1 w-full px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your email"
          />
        </div>

        {message && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-green-600 text-sm text-center bg-green-50 dark:bg-green-900/20 p-3 rounded-lg"
          >
            {message}
          </motion.div>
        )}

        {errorMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-red-600 text-sm text-center bg-red-50 dark:bg-red-900/20 p-3 rounded-lg"
          >
            {errorMessage}
          </motion.div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-2 px-4 rounded-xl transition duration-300"
        >
          {isLoading ? "Sending..." : "Send Reset Link"}
        </button>

        <div className="text-center">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="text-blue-500 hover:underline text-sm"
          >
            Back to Login
          </button>
        </div>
      </motion.form>
      
      <div className="pointer-events-none">
        <BackgroundBeams />
      </div>
    </div>
  );
};

export default ForgotPassword; 