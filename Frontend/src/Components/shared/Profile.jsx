import React, { useEffect, useState } from "react";
import { Drawer, IconButton, CircularProgress, Typography, Button, Box } from "@mui/material";
import { X } from "lucide-react";
import axios from "axios";
import UpdateProfile from "./UpdateProfile";

const Profile = ({ isOpen, onClose }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/v1/users/1");
        setUser(response.data);
        console.log(response);
      } catch (error) {
        console.error("Error fetching user profile:", error);
      } finally {
        setLoading(false);
      }
    };

    if (isOpen) {
      fetchUserProfile();
    }
  }, [isOpen]);

  return (
    <>
      <Drawer anchor="right" open={isOpen} onClose={onClose}>
        <Box sx={{ width: 350, p: 3, position: "relative" }}>
          {/* Close Button */}
          <IconButton
            onClick={onClose}
            sx={{ position: "absolute", top: 16, right: 16, color: "grey.500" }}
          >
            <X size={24} />
          </IconButton>

          {/* Loading */}
          {loading ? (
            <Box
              display="flex"
              flexDirection="column"
              alignItems="center"
              justifyContent="center"
              height="80%"
            >
              <CircularProgress color="primary" />
            </Box>
          ) : user ? (
            <>
              {/* Profile Picture */}
              <Box display="flex" justifyContent="center" mb={2}>
                <Box
                  sx={{
                    width: 96,
                    height: 96,
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: "4px solid #c7d2fe",
                    boxShadow: 3,
                  }}
                >
                  <img
                    src={user.profile_picture ? `/${user.profile_picture}` : "https://via.placeholder.com/150"}
                    alt="Profile"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </Box>
              </Box>

              {/* Name */}
              <Typography variant="h5" align="center" fontWeight={600} gutterBottom>
                {user.name}
              </Typography>

              {/* Email */}
              <Typography variant="body2" align="center" color="textSecondary">
                {user.email}
              </Typography>

              {/* Mobile */}
              <Typography variant="body2" align="center" color="textSecondary" mt={1}>
                {user.phone}
              </Typography>

              {/* Department */}
              <Typography variant="body2" align="center" color="textSecondary" mt={2}>
                Department: <b>{user.department}</b>
              </Typography>

              {/* Update Profile Button */}
              <Button
                variant="contained"
                fullWidth
                sx={{ mt: 4 }}
                onClick={() => setShowUpdateModal(true)}
              >
                Update Profile
              </Button>
            </>
          ) : (
            <Typography align="center" color="textSecondary">
              Failed to load profile.
            </Typography>
          )}
        </Box>
      </Drawer>

      {/* Update Profile Modal */}
      <UpdateProfile
        isOpen={showUpdateModal}
        onClose={() => setShowUpdateModal(false)}
        user={user}
      />
    </>
  );
};

export default Profile;
