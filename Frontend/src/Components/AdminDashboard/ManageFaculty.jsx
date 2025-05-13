import React, { useState, useEffect } from "react";
import axios from "axios";

const ManageFaculty = () => {
  const [facultyList, setFacultyList] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [newRole, setNewRole] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch faculty list from backend
  const fetchFaculty = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:3000/api/v1/users");
      setFacultyList(res.data);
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
        await fetchFaculty(); // Refresh list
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
      await axios.put(`http://localhost:3000/api/v1/users/${faculty.id}/role`, { role: newRole });
      setIsModalOpen(false);
      await fetchFaculty(); // Refresh list
    } catch (error) {
      console.error("Error updating role:", error);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br font-serif from-slate-100 via-blue-50 to-purple-100 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl p-8">
        <h2 className="text-4xl font-bold text-center mb-8 text-black-700 drop-shadow-md">
          Faculty Management System
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full table-auto bg-white border border-purple-200 rounded-lg shadow-lg">
            <thead>
              <tr className="bg-purple-200 text-black-800 text-left text-sm uppercase tracking-wide">
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Email</th>
                <th className="px-6 py-3">Phone</th>
                <th className="px-6 py-3">Department</th>
                <th className="px-6 py-3">Role</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-500 italic">
                    Loading faculty data...
                  </td>
                </tr>
              ) : facultyList.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-500 italic">
                    No faculty members found.
                  </td>
                </tr>
              ) : (
                facultyList.map((faculty, index) => (
                  <tr
                    key={faculty.id}
                    className="border-t border-gray-200 hover:bg-purple-50 transition duration-150"
                  >
                    <td className="px-6 py-3 text-sm">{faculty.name}</td>
                    <td className="px-6 py-3 text-sm">{faculty.email}</td>
                    <td className="px-6 py-3 text-sm">{faculty.phone}</td>
                    <td className="px-6 py-3 text-sm">{faculty.department}</td>
                    <td className="px-6 py-3 text-sm capitalize font-medium text-black-700">
                      {faculty.role}
                    </td>
                    <td className="px-6 py-3 flex gap-4">
                      <button
                        onClick={() => handleDelete(faculty.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm shadow-md transition"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => handleToggleRole(index)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm shadow-md transition"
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

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg p-8 w-96 shadow-lg">
            <h3 className="text-2xl font-semibold text-center text-purple-700 mb-6">
              Manage Access
            </h3>
            <form onSubmit={handleSubmitRoleChange}>
              <div className="mb-6">
                <label
                  htmlFor="role"
                  className="block text-sm text-gray-700 font-medium mb-2"
                >
                  Select Role
                </label>
                <select
                  id="role"
                  value={newRole}
                  onChange={handleRoleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300 font-serif"
                >
                  <option value="faculty">Faculty</option>
                  <option value="admin">Admin</option>
                  <option value="exam_duty_officer">Exam Duty Officer</option>
                </select>
              </div>
              <div className="flex justify-end gap-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="bg-gray-500 text-white px-6 py-2 rounded-lg text-sm shadow-md transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-500 text-white px-6 py-2 rounded-lg text-sm shadow-md transition"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default ManageFaculty;
