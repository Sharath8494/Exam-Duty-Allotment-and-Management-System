import React, { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const AddFaculty = ({ onAddFaculty }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    department: "",
    role: "faculty",
  });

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
      const response = await axios.post("http://localhost:3000/api/v1/auth/register", formData);

      if (response.status === 200 || response.status === 201) {
        toast.success("Faculty added successfully!");
      
        // Delay navigation or state updates slightly
        setTimeout(() => {
          onAddFaculty?.(formData);
        }, 1000);
      
        // Reset form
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
        error.response?.data?.message || "Failed to add faculty. Please try again.";
      toast.error(errorMsg);
    }
  };

  return (
    <div className="min-h-screen font-serif mt-14 ml-5 bg-gradient-to-br from-blue-50 via-purple-100 to-pink-200 flex items-center justify-center p-4 sm:p-6 md:p-10">
      <ToastContainer />
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl p-6 sm:p-8 md:p-12 border border-purple-200 hover:shadow-gray-900 transition-shadow duration-300">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center text-black animate-pulse drop-shadow-md mb-8">
          🎓 Add New Faculty
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block mb-1 text-sm sm:text-base font-medium">Faculty Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="w-full border border-gray-300 p-2 sm:p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="email" className="block mb-1 text-sm sm:text-base font-medium">Email</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className="w-full border border-gray-300 p-2 sm:p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="password" className="block mb-1 text-sm sm:text-base font-medium">Password</label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                  className="w-full border border-gray-300 p-2 sm:p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="phone" className="block mb-1 text-sm sm:text-base font-medium">Mobile Number</label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="w-full border border-gray-300 p-2 sm:p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="department" className="block mb-1 text-sm sm:text-base font-medium">Department</label>
                <input
                  id="department"
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  placeholder="Department"
                  className="w-full border border-gray-300 p-2 sm:p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="role" className="block mb-1 text-sm sm:text-base font-medium">Role</label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full border border-gray-300 p-2 sm:p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                >
                  <option value="faculty">Faculty</option>
                  <option value="admin">Admin</option>
                  <option value="examdutyofficer">Exam Duty Officer</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 sm:px-8 md:px-10 rounded-lg font-semibold shadow-lg transition-transform transform hover:scale-105 hover:shadow-2xl"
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
