import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import UpdateProfile from "./UpdateProfile";

const Profile = ({ isOpen, onClose }) => {
  const [user, setUser] = useState(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      try {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Failed to parse user from localStorage", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
  }, [isOpen]);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-[360px] z-50 bg-zinc-900 text-white shadow-2xl border-l border-zinc-800 overflow-y-auto"
          >
            <div className="relative p-6">
              {/* Close Icon */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-zinc-800 transition"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              {/* Profile Image */}
              <div className="flex justify-center mt-4">
                <div className="w-24 h-24 rounded-full border-4 border-indigo-400 shadow-lg overflow-hidden hover:scale-105 transition-all duration-300">
                  <img
                    src={
                      user?.profile_picture
                        ? `/${user.profile_picture}`
                        : "https://via.placeholder.com/150"
                    }
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* User Info */}
              <div className="text-center mt-6 space-y-1">
                <h2 className="text-2xl font-bold">{user?.name || "Unknown"}</h2>
                <p className="text-zinc-400">{user?.email}</p>
                <p className="text-zinc-400">{user?.phone}</p>
                <p className="text-sm text-zinc-300 mt-2">
                  Department: <span className="font-semibold">{user?.department || "N/A"}</span>
                </p>
              </div>

              {/* Update Button */}
              <button
                onClick={() => setShowUpdateModal(true)}
                className="mt-6 w-full bg-indigo-600 hover:bg-indigo-500 text-white py-2 px-4 rounded-lg font-semibold transition-all"
              >
                Update Profile
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Update Modal */}
      <UpdateProfile
        isOpen={showUpdateModal}
        onClose={() => setShowUpdateModal(false)}
        user={user}
      />
    </>
  );
};

export default Profile;
