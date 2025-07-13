import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddFaculty = ({ onAddFaculty }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    department: "",
    role: "faculty",
  });

  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDarkMode(mediaQuery.matches);
    const handleThemeChange = (e) => setIsDarkMode(e.matches);
    mediaQuery.addEventListener("change", handleThemeChange);
    return () => mediaQuery.removeEventListener("change", handleThemeChange);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const validateForm = () => {
    const { name, email, password, phone, department } = formData;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;

    if (!name || !email || !password || !phone || !department) {
      toast.error("Please fill out all fields.");
      return false;
    }

    if (!emailPattern.test(email)) {
      toast.error("Please enter a valid email.");
      return false;
    }

    if (!phonePattern.test(phone)) {
      toast.error("Please enter a valid 10-digit phone number.");
      return false;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const response = await axios.post(
        "http://localhost:3000/api/v1/auth/register",
        formData
      );

      if (response.status === 200 || response.status === 201) {
        toast.success("Faculty added successfully!");

        setTimeout(() => {
          onAddFaculty?.(formData);
        }, 1000);

        setFormData({
          name: "",
          email: "",
          password: "",
          phone: "",
          department: "",
          role: "faculty",
        });
      }
    } catch (error) {
      const errorMsg =
        error.response?.data?.message ||
        "Failed to add faculty. Please try again.";
      toast.error(errorMsg);
    }
  };

  return (
    <div
      className={`w-full flex justify-center px-2 sm:px-4 md:px-6 py-8 ${
        isDarkMode ? "bg-zinc-900 text-white" : "bg-gray-100 text-gray-800"
      }`}
    >
      <ToastContainer theme={isDarkMode ? "dark" : "light"} />

      <div
        className={`w-full max-w-4xl border rounded-xl shadow-md p-4 sm:p-6 md:p-8 ${
          isDarkMode
            ? "bg-zinc-800 border-zinc-700 text-white"
            : "bg-white border-gray-200 text-gray-800"
        }`}
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6">
          Add New Faculty
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {/* Column 1 */}
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block mb-1 font-medium">
                  Faculty Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isDarkMode
                      ? "bg-zinc-700 text-white border-zinc-600"
                      : "bg-gray-100 text-gray-800 border-gray-300"
                  }`}
                />
              </div>
              <div>
                <label htmlFor="email" className="block mb-1 font-medium">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isDarkMode
                      ? "bg-zinc-700 text-white border-zinc-600"
                      : "bg-gray-100 text-gray-800 border-gray-300"
                  }`}
                />
              </div>
              <div>
                <label htmlFor="password" className="block mb-1 font-medium">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                  className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isDarkMode
                      ? "bg-zinc-700 text-white border-zinc-600"
                      : "bg-gray-100 text-gray-800 border-gray-300"
                  }`}
                />
              </div>
            </div>

            {/* Column 2 */}
            <div className="space-y-4">
              <div>
                <label htmlFor="phone" className="block mb-1 font-medium">
                  Mobile Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isDarkMode
                      ? "bg-zinc-700 text-white border-zinc-600"
                      : "bg-gray-100 text-gray-800 border-gray-300"
                  }`}
                />
              </div>
              <div>
                <label htmlFor="department" className="block mb-1 font-medium">
                  Department
                </label>
                <input
                  id="department"
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  placeholder="Department"
                  className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isDarkMode
                      ? "bg-zinc-700 text-white border-zinc-600"
                      : "bg-gray-100 text-gray-800 border-gray-300"
                  }`}
                />
              </div>
              <div>
                <label htmlFor="role" className="block mb-1 font-medium">
                  Role
                </label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isDarkMode
                      ? "bg-zinc-700 text-white border-zinc-600"
                      : "bg-gray-100 text-gray-800 border-gray-300"
                  }`}
                >
                  <option value="faculty">Faculty</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold shadow-md text-lg"
            >
              Add Faculty
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddFaculty;
