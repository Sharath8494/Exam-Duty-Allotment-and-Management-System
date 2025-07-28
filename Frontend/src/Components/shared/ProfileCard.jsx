import React from "react";
import { Mail, Phone, Building, Shield } from "lucide-react";
import Avatar from "./Avatar";

const ProfileCard = ({ user, compact = false, showActions = true, onEdit }) => {
  if (!user) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <div className="animate-pulse">
          <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-4"></div>
          <div className="h-4 bg-gray-300 rounded w-3/4 mx-auto mb-2"></div>
          <div className="h-3 bg-gray-300 rounded w-1/2 mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-t-lg">
        <div className="flex items-center space-x-3">
          <Avatar
            user={user}
            size="md"
            showBorder={true}
            borderColor="border-white"
          />
          <div className="flex-1">
            <h3 className="font-semibold text-lg">{user?.name || "Unknown User"}</h3>
            <div className="flex items-center mt-1">
              <Shield className="w-3 h-3 mr-1" />
              <span className="text-xs text-blue-100">
                {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1) || "Faculty"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {!compact && (
          <div className="space-y-3">
            {/* Email */}
            <div className="flex items-center text-sm">
              <Mail className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0" />
              <span className="text-gray-600 truncate">{user?.email || "Not provided"}</span>
            </div>

            {/* Phone */}
            {user?.phone && (
              <div className="flex items-center text-sm">
                <Phone className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0" />
                <span className="text-gray-600">{user.phone}</span>
              </div>
            )}

            {/* Department */}
            {user?.department && (
              <div className="flex items-center text-sm">
                <Building className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0" />
                <span className="text-gray-600">{user.department}</span>
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        {showActions && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <button
              onClick={onEdit}
              className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors"
            >
              View Profile
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileCard;
