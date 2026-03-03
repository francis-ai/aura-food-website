import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import {
  Typography,
  Box,
  Paper,
  List,
  ListItem,
  ListItemText,
  CircularProgress,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  TextField,
  Alert,
  Pagination,
} from "@mui/material";
import axios from "axios";

export default function Deliveries() {
  const [riderName, setRiderName] = useState("");
  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const fetchRiderSession = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/riders/session", {
          withCredentials: true,
        });

        const { id, name } = res.data.rider;
        setRiderName(name || "Rider");

        fetchDeliveries(id);
      } catch (err) {
        console.error("❌ Failed to get session:", err);
        setLoading(false);
      }
    };

    const fetchDeliveries = async (riderId) => {
      try {
        const res = await axios.get(`http://localhost:5000/api/riders/deliveries/${riderId}`);
        if (res.data.success) {
          setDeliveries(res.data.deliveries);
        }
      } catch (err) {
        console.error("❌ Failed to fetch deliveries:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRiderSession();
  }, []);

  const handleFeedbackChange = (deliveryId, newFeedback) => {
    setDeliveries((prev) =>
      prev.map((d) =>
        d.id === deliveryId ? { ...d, feedback: newFeedback } : d
      )
    );
  };

  const submitFeedback = async (deliveryId, feedback) => {
    if (!feedback) {
      setMessage({ type: "error", text: "Please select a feedback status." });
      return;
    }

    try {
      const res = await axios.put(
        `http://localhost:5000/api/riders/update-feedback/${deliveryId}`,
        { feedback }
      );

      if (res.data.success) {
        setMessage({ type: "success", text: "Feedback updated successfully." });
      } else {
        setMessage({ type: "error", text: "Failed to update feedback." });
      }
    } catch (err) {
      console.error("❌ Feedback update error:", err);
      setMessage({ type: "error", text: "Server error occurred." });
    }
  };

  const filteredDeliveries = deliveries.filter((d) =>
    d.order_no.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const paginatedDeliveries = filteredDeliveries.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <Layout>
      <Typography variant="h5" gutterBottom>
        Welcome, {riderName}
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Here is your dashboard overview.
      </Typography>

      <Box mt={3} mb={2}>
        <TextField
          label="Search by Order No"
          variant="outlined"
          size="small"
          fullWidth
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setPage(1);
          }}
        />
      </Box>

      {message.text && (
        <Box mb={2}>
          <Alert severity={message.type}>{message.text}</Alert>
        </Box>
      )}

      <Box>
        {loading ? (
          <CircularProgress />
        ) : filteredDeliveries.length > 0 ? (
          <>
            <Paper elevation={3}>
              <List>
                {paginatedDeliveries.map((delivery) => (
                  <ListItem key={delivery.id} divider>
                    <Box sx={{ width: "100%" }}>
                      <ListItemText
                        primary={`Order No: ${delivery.order_no}`}
                        secondary={`Status: ${delivery.status} | Assigned At: ${new Date(
                          delivery.assigned_at
                        ).toLocaleString()}`}
                      />

                      <Box mt={2} display="flex" alignItems="center" gap={2}>
                        <FormControl size="small" sx={{ minWidth: 160 }}>
                          <InputLabel>Feedback</InputLabel>
                          <Select
                            value={delivery.feedback || ""}
                            label="Feedback"
                            onChange={(e) =>
                              handleFeedbackChange(delivery.id, e.target.value)
                            }
                          >
                            <MenuItem value="">Select</MenuItem>
                            <MenuItem value="Pending">Pending</MenuItem>
                            <MenuItem value="In-Transit">In-Transit</MenuItem>
                            <MenuItem value="Delivered">Delivered</MenuItem>
                          </Select>
                        </FormControl>

                        <Button
                          variant="contained"
                          onClick={() =>
                            submitFeedback(delivery.id, delivery.feedback)
                          }
                        >
                          Save
                        </Button>
                      </Box>
                    </Box>
                  </ListItem>
                ))}
              </List>
            </Paper>

            <Box mt={3} display="flex" justifyContent="center">
              <Pagination
                count={Math.ceil(filteredDeliveries.length / itemsPerPage)}
                page={page}
                onChange={(e, value) => setPage(value)}
                color="primary"
              />
            </Box>
          </>
        ) : (
          <Typography>No deliveries found.</Typography>
        )}
      </Box>
    </Layout>
  );
}
