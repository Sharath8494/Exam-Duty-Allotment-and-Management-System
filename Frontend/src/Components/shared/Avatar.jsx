import React from "react";

const Avatar = ({ 
  user, 
  size = "md", 
  className = "", 
  showBorder = false,
  borderColor = "border-white"
}) => {
  const sizeClasses = {
    xs: "w-6 h-6",
    sm: "w-8 h-8", 
    md: "w-12 h-12",
    lg: "w-16 h-16",
    xl: "w-24 h-24",
    "2xl": "w-32 h-32"
  };

  const sizePx = {
    xs: 24,
    sm: 32,
    md: 48,
    lg: 64,
    xl: 96,
    "2xl": 128
  };

  const borderClass = showBorder ? `border-4 ${borderColor}` : "";
  
  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map(word => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const generateAvatarUrl = (name, size) => {
    const initials = getInitials(name);
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=3b82f6&color=ffffff&size=${size}&font-size=0.6&bold=true`;
  };

  const defaultImage = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=" + sizePx[size] + "&h=" + sizePx[size] + "&q=80";

  return (
    <div className={`${sizeClasses[size]} rounded-full ${borderClass} overflow-hidden bg-gradient-to-br from-blue-400 to-purple-500 shadow-lg ${className}`}>
      <img
        src={user?.profile_picture ? `/${user.profile_picture}` : defaultImage}
        alt={`${user?.name || "User"}'s profile`}
        className="w-full h-full object-cover"
        onError={(e) => {
          e.target.src = generateAvatarUrl(user?.name, sizePx[size]);
        }}
      />
    </div>
  );
};

export default Avatar;
