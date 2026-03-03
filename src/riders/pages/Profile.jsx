// pages/DashboardPage.jsx
import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import {
  Typography,
  CircularProgress,
  TextField,
  Button,
  Box,
  Alert,
  Divider,
} from "@mui/material";
import axios from "axios";

export default function Profile() {
  const [rider, setRider] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(true);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [passwordData, setPasswordData] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });
  const [passwordMsg, setPasswordMsg] = useState({ type: "", text: "" });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const session = await axios.get("http://localhost:5000/api/riders/session", {
          withCredentials: true,
        });

        const riderId = session.data.rider.id;

        const profile = await axios.get(`http://localhost:5000/api/riders/profile/${riderId}`, {
          withCredentials: true,
        });

        setRider({ ...profile.data.rider, id: riderId }); // Store id too
        setFormData({
          name: profile.data.rider.name,
          email: profile.data.rider.email,
          phone: profile.data.rider.phone,
        });
        setLoading(false);
      } catch (err) {
        console.error("❌ Error loading profile:", err);
        setErrorMsg("Failed to load profile.");
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleUpdateProfile = async () => {
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const res = await axios.put(
        `http://localhost:5000/api/riders/profile/${rider.id}`,
        formData,
        { withCredentials: true }
      );

      setSuccessMsg(res.data.message);
    } catch (err) {
      console.error("❌ Error updating profile:", err);
      setErrorMsg("Failed to update profile.");
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePasswordChange = (e) => {
    setPasswordData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleChangePassword = async () => {
    setPasswordMsg({ type: "", text: "" });

    const { current_password, new_password, confirm_password } = passwordData;

    if (!current_password || !new_password || !confirm_password) {
      setPasswordMsg({ type: "error", text: "Please fill in all password fields." });
      return;
    }

    if (new_password !== confirm_password) {
      setPasswordMsg({ type: "error", text: "New passwords do not match." });
      return;
    }

    try {
      const res = await axios.put(
        `http://localhost:5000/api/riders/change-password/${rider.id}`, // 🔥 rider.id in URL
        {
          current_password,
          new_password,
        },
        { withCredentials: true }
      );

      setPasswordMsg({ type: "success", text: res.data.message });
      setPasswordData({ current_password: "", new_password: "", confirm_password: "" });
    } catch (err) {
      console.error("❌ Error changing password:", err.response || err);
      setPasswordMsg({
        type: "error",
        text: err.response?.data?.message || "Failed to change password.",
      });
    }
  };


  if (loading) {
    return (
      <Layout>
        <CircularProgress />
      </Layout>
    );
  }

  return (
    <Layout>
      <Typography variant="h5" gutterBottom>Edit Profile</Typography>

      {successMsg && <Alert severity="success">{successMsg}</Alert>}
      {errorMsg && <Alert severity="error">{errorMsg}</Alert>}

      <Box sx={{ maxWidth: 400 }}>
        <TextField
          fullWidth
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          fullWidth
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          fullWidth
          label="Phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          margin="normal"
        />

        <Button
          variant="contained"
          sx={{ mt: 2 }}
          onClick={handleUpdateProfile}
        >
          Update Profile
        </Button>
      </Box>

      <Divider sx={{ my: 4 }} />

      <Typography variant="h6" gutterBottom>Change Password</Typography>
      {passwordMsg.text && (
        <Alert severity={passwordMsg.type}>{passwordMsg.text}</Alert>
      )}

      <Box sx={{ maxWidth: 400 }}>
        <TextField
          fullWidth
          label="Current Password"
          name="current_password"
          type="password"
          value={passwordData.current_password}
          onChange={handlePasswordChange}
          margin="normal"
        />
        <TextField
          fullWidth
          label="New Password"
          name="new_password"
          type="password"
          value={passwordData.new_password}
          onChange={handlePasswordChange}
          margin="normal"
        />
        <TextField
          fullWidth
          label="Re-enter New Password"
          name="confirm_password"
          type="password"
          value={passwordData.confirm_password}
          onChange={handlePasswordChange}
          margin="normal"
        />

        <Button
          variant="contained"
          sx={{ mt: 2 }}
          onClick={handleChangePassword}
        >
          Change Password
        </Button>
      </Box>
    </Layout>
  );
}
