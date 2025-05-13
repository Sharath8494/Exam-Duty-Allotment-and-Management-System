import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

// User Import
import UserLogin from "./UserLogin";
import UserDashboard from "./Components/UserDashboard/UserDashboard";  // Modified import for User Dashboard
import AdminDashboard from "./Components/AdminDashboard/AdminDashboard";  // Modified import for Admin Dashboard
import Faculty from "./Components/faculty/Faculty"; // Importing Faculty component
import Profile from "./Components/shared/Profile"; // Importing Profile component

const App = () => {
  const [examDates, setExamDates] = useState([]);
  return (
    <Router>
      <Routes>
        {/* User Routes */}
     
    
        <Route path="/faculty" element={<Faculty />} /> {/* Corrected route to Faculty */}
        <Route path="/" element={<UserLogin />} />
        <Route path="/user" element={<UserDashboard />} /> {/* Corrected route to UserDashboard */}
        <Route path="/admindashboard" element={<AdminDashboard />} /> {/* Corrected route to AdminDashboard */}
      </Routes>
    </Router>
  );
};

export default App;
