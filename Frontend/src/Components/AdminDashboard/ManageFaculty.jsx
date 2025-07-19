import React, { useState, useEffect } from "react";
import axios from "axios";

const ManageFaculty = () => {
  const [facultyList, setFacultyList] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [newRole, setNewRole] = useState("");
  const [loading, setLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false); // 💡 Dark Mode toggle

  // Detect user's system preference for dark mode
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDarkMode(mediaQuery.matches);

    const handleThemeChange = (e) => {
      setIsDarkMode(e.matches);
    };

    mediaQuery.addEventListener("change", handleThemeChange);
    return () => mediaQuery.removeEventListener("change", handleThemeChange);
  }, []);

  const fetchFaculty = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:3000/api/v1/users");
      setFacultyList(res.data.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching faculty data:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaculty();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this faculty?");
    if (confirmDelete) {
      try {
        await axios.delete(`http://localhost:3000/api/v1/users/${id}`);
        await fetchFaculty();
      } catch (error) {
        console.error("Error deleting faculty:", error);
      }
    }
  };

  const handleToggleRole = (index) => {
    setSelectedFaculty(index);
    setNewRole(facultyList[index].role);
    setIsModalOpen(true);
  };

  const handleRoleChange = (e) => {
    setNewRole(e.target.value);
  };

  const handleSubmitRoleChange = async (e) => {
    e.preventDefault();
    const faculty = facultyList[selectedFaculty];
    try {
      await axios.put(`http://localhost:3000/api/v1/users/${faculty.id}/role`, {
        role: newRole,
      });
      setIsModalOpen(false);
      await fetchFaculty();
    } catch (error) {
      console.error("Error updating role:", error);
    }
  };

  return (
    <div
      className={`w-full flex justify-center px-2 sm:px-4 md:px-6 py-8 ${
        isDarkMode ? "bg-zinc-900 text-white" : "bg-gray-100 text-gray-800"
      }`}
    >
      <div className="max-w-6xl mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-4 sm:p-6 md:p-10">
        <h2 className="text-2xl sm:text-4xl font-bold text-center text-indigo-600 dark:text-indigo-400 mb-6 sm:mb-8">
          Faculty Management
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full table-auto border-separate border-spacing-y-2 sm:border-spacing-y-3 text-xs sm:text-sm">
            <thead>
              <tr className="bg-indigo-100 dark:bg-gray-900 text-gray-500 dark:text-gray-100 text-left uppercase">
                <th className="px-3 sm:px-6 py-2 sm:py-3 rounded-l-xl">Name</th>
                <th className="px-3 sm:px-6 py-2 sm:py-3">Email</th>
                <th className="px-3 sm:px-6 py-2 sm:py-3">Phone</th>
                <th className="px-3 sm:px-6 py-2 sm:py-3">Department</th>
                <th className="px-3 sm:px-6 py-2 sm:py-3">Role</th>
                <th className="px-3 sm:px-6 py-2 sm:py-3 rounded-r-xl">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-500 dark:text-gray-300 italic">
                    Loading faculty data...
                  </td>
                </tr>
              ) : facultyList.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-500 dark:text-gray-300 italic">
                    No faculty members found.
                  </td>
                </tr>
              ) : (
                facultyList.map((faculty, index) => (
                  <tr
                    key={faculty.id}
                    className="bg-white dark:bg-gray-800 text-xs sm:text-sm text-gray-800 dark:text-gray-200 shadow-md rounded-xl transition hover:scale-[1.01] hover:ring-2 hover:ring-indigo-300 dark:hover:ring-indigo-600 duration-200"
                  >
                    <td className="px-3 sm:px-6 py-2 sm:py-4 font-medium">{faculty.name}</td>
                    <td className="px-3 sm:px-6 py-2 sm:py-4">{faculty.email}</td>
                    <td className="px-3 sm:px-6 py-2 sm:py-4">{faculty.phone}</td>
                    <td className="px-3 sm:px-6 py-2 sm:py-4">{faculty.department}</td>
                    <td className="px-3 sm:px-6 py-2 sm:py-4 capitalize font-semibold">{faculty.role}</td>
                    <td className="px-3 sm:px-6 py-2 sm:py-4 flex flex-wrap gap-2">
                      <button
                        onClick={() => handleDelete(faculty.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 sm:px-4 py-1 rounded-lg text-xs transition"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => handleToggleRole(index)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 sm:px-4 py-1 rounded-lg text-xs transition"
                      >
                        Manage Access
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Role Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-2">
          <div className="bg-white dark:bg-gray-900 p-4 sm:p-6 rounded-xl shadow-xl w-full max-w-md">
            <h3 className="text-lg sm:text-xl font-semibold text-center mb-3 sm:mb-4 text-indigo-600 dark:text-indigo-400">
              Update Role
            </h3>
            <form onSubmit={handleSubmitRoleChange} className="space-y-4 sm:space-y-6">
              <div>
                <label
                  htmlFor="role"
                  className="block mb-2 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Select Role
                </label>
                <select
                  id="role"
                  value={newRole}
                  onChange={handleRoleChange}
                  className="w-full px-3 sm:px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-gray-800 dark:text-white dark:border-gray-600 text-xs sm:text-sm"
                >
                  <option value="faculty">Faculty</option>
                  <option value="admin">Admin</option>
                  <option value="exam_duty_officer">Exam Duty Officer</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3 sm:px-4 py-2 text-xs sm:text-sm bg-gray-500 hover:bg-gray-600 text-white rounded-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3 sm:px-4 py-2 text-xs sm:text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-md"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageFaculty;
