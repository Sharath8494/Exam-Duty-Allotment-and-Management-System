import React, { useEffect, useState } from "react";
import { Drawer, IconButton, CircularProgress, Typography, Button, Box } from "@mui/material";
import { X } from "lucide-react";
import UpdateProfile from "./UpdateProfile";

const Profile = ({ isOpen, onClose }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      try {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
        } else {
          console.warn("No user found in localStorage");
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
      <Drawer anchor="right" open={isOpen} onClose={onClose}>
        <Box sx={{ width: 350, p: 3, position: "relative" }}>
          <IconButton
            onClick={onClose}
            sx={{ position: "absolute", top: 16, right: 16, color: "grey.500" }}
          >
            <X size={24} />
          </IconButton>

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
                    src={
                      user.profile_picture
                        ? `/${user.profile_picture}`
                        : "https://via.placeholder.com/150"
                    }
                    alt="Profile"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </Box>
              </Box>

              <Typography variant="h5" align="center" fontWeight={600} gutterBottom>
                {user.name}
              </Typography>

              <Typography variant="body2" align="center" color="textSecondary">
                {user.email}
              </Typography>

              <Typography variant="body2" align="center" color="textSecondary" mt={1}>
                {user.phone}
              </Typography>

              <Typography variant="body2" align="center" color="textSecondary" mt={2}>
                Department: <b>{user.department || "N/A"}</b>
              </Typography>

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

      <UpdateProfile
        isOpen={showUpdateModal}
        onClose={() => setShowUpdateModal(false)}
        user={user}
      />
    </>
  );
};

export default Profile;
