// pages/DashboardPage.jsx
import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import {
  Typography,
  Box,
  Paper,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
} from "@mui/material";
import axios from "axios";

export default function Dashboard() {
  const [riderName, setRiderName] = useState("");
  const [riderId, setRiderId] = useState("");
  const [kycStatus, setKycStatus] = useState("");
  const [availability, setAvailability] = useState('inactive');

  useEffect(() => {
    const fetchRiderSession = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/riders/session", {
          withCredentials: true,
        });
        setRiderName(res.data.rider.name || "Rider");
        setRiderId(res.data.rider.id || "Id");
      } catch (err) {
        console.error("❌ Failed to get session:", err);
      }
    };

    fetchRiderSession();
  }, []);

  // Get KYC status
  useEffect(() => {
    const fetchKycStatus = async () => {
      if (!riderId) return;

      try {
        const res = await axios.get(`http://localhost:5000/api/riders/kyc-status/${riderId}`);
        if (res.data.success) {
          setKycStatus(res.data.status);
        }
      } catch (err) {
        console.error("KYC status fetch error:", err);
      }
    };

    fetchKycStatus();
  }, [riderId]);

   

  const handleAvailabilityChange = async (e) => {
    const status = e.target.value;
    setAvailability(status);

    try {
      const response = await axios.put(`http://localhost:5000/api/riders/update-availability/${riderId}`, {
        availability_status: status,
      });

      if (!response.data.success) {
        console.error('Failed to update availability');
      }
    } catch (error) {
      console.error('Error updating availability:', error);
    }
  };

  useEffect(() => {
    // Optionally fetch current availability on mount
    const fetchAvailability = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/riders/${riderId}`);
        setAvailability(response.data.rider.availability_status || 'inactive');
      } catch (err) {
        console.error('Failed to fetch availability');
      }
    };

    fetchAvailability();
  }, [riderId]);

  return (
    <Layout>
      <Typography variant="h5" gutterBottom>
        Welcome, {riderName} 
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Here is your dashboard overview.
      </Typography>

      <Box mt={4}>
        <Paper elevation={3} sx={{ p: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
            <FormControl sx={{ minWidth: 200 }}>
              <InputLabel>Availability</InputLabel>
              <Select
                value={availability}
                label="Availability"
                onChange={handleAvailabilityChange}
              >
                <MenuItem value="available">Available</MenuItem>
                <MenuItem value="busy">Busy</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
              </Select>
            </FormControl>
            {kycStatus ? (
              <Chip
                label={
                  kycStatus === "approved"
                    ? "KYC Approved"
                    : kycStatus === "rejected"
                    ? "KYC Rejected"
                    : "KYC Pending"
                }
                color={
                  kycStatus === "approved"
                    ? "success"
                    : kycStatus === "rejected"
                    ? "error"
                    : "warning"
                }
                variant="outlined"
              />
            ) : (
              <Chip label="Loading KYC..." color="default" variant="outlined" />
            )}

          </Stack>
        </Paper>
      </Box>
    </Layout>
  );
}