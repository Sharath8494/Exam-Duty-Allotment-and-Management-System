import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

// User Import
import UserLogin from "./UserLogin";
import UserDashboard from "./Components/UserDashboard/UserDashboard";  // Modified import for User Dashboard
import AdminDashboard from "./Components/AdminDashboard/AdminDashboard";  // Modified import for Admin Dashboard

import Profile from "./Components/shared/Profile"; // Importing Profile component
import PrivateRoutes from "./PrivateRoutes"


const App = () => {
  const [examDates, setExamDates] = useState([]);
  return (
    <Router>
      <Routes>
        
     
    
   
        <Route path="/" element={<UserLogin />} />
        <Route path="/user" element={<PrivateRoutes><UserDashboard /></PrivateRoutes>} /> 
        <Route path="/admindashboard" element={<PrivateRoutes><AdminDashboard /></PrivateRoutes>} />
      </Routes>
    </Router>
  );
};

export default App;
