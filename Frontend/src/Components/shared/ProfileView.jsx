import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  Building,
  Calendar,
  Shield,
  Edit3,
  Camera,
  Clock
} from "lucide-react";
import UpdateProfile from "./UpdateProfile";
import Avatar from "./Avatar";

const ProfileView = ({ user, onUpdate }) => {
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  const handleUpdateSuccess = (updatedUser) => {
    if (onUpdate) {
      onUpdate(updatedUser);
    }
    setShowUpdateModal(false);
  };

  if (!user) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading profile...</p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold">Profile</h2>
            <p className="text-blue-100 mt-1">Faculty Information</p>
          </div>
        </div>

        <div className="p-6">
          {/* Profile Image Section */}
          <div className="flex justify-center -mt-16 mb-6">
            <div className="relative">
              <Avatar
                user={user}
                size="2xl"
                showBorder={true}
                borderColor="border-white"
                className="shadow-xl"
              />
              <button className="absolute bottom-2 right-2 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors shadow-lg">
                <Camera className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* User Name */}
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-gray-900">{user?.name || "Unknown User"}</h3>
            <div className="flex items-center justify-center mt-2">
              <Shield className="w-4 h-4 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1) || "Faculty"}
              </span>
            </div>
          </div>

          {/* User Information Cards */}
          <div className="space-y-4">
            {/* Email */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-gray-400 mr-3" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">Email Address</p>
                  <p className="text-gray-900">{user?.email || "Not provided"}</p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-gray-400 mr-3" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">Phone Number</p>
                  <p className="text-gray-900">{user?.phone || "Not provided"}</p>
                </div>
              </div>
            </div>

            {/* Department */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center">
                <Building className="w-5 h-5 text-gray-400 mr-3" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">Department</p>
                  <p className="text-gray-900">{user?.department || "Not assigned"}</p>
                </div>
              </div>
            </div>

            {/* Member Since */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 text-gray-400 mr-3" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">Member Since</p>
                  <p className="text-gray-900">
                    {user?.created_at 
                      ? new Date(user.created_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })
                      : "Unknown"
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* Last Updated */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center">
                <Clock className="w-5 h-5 text-gray-400 mr-3" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">Last Updated</p>
                  <p className="text-gray-900">
                    {new Date().toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="mt-8">
            <button
              onClick={() => setShowUpdateModal(true)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>
      </div>

      {/* Update Modal */}
      <UpdateProfile
        isOpen={showUpdateModal}
        onClose={() => setShowUpdateModal(false)}
        user={user}
        onUpdateSuccess={handleUpdateSuccess}
      />
    </>
  );
};

export default ProfileView;
