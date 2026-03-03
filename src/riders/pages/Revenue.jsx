import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import {
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  TablePagination 
} from "@mui/material";
import axios from "axios";

export default function Revenue() {
  const [riderName, setRiderName] = useState("");
  const [riderId, setRiderId] = useState(null);
  const [summary, setSummary] = useState({});
  const [history, setHistory] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [formData, setFormData] = useState({
    account_name: "",
    account_number: "",
    bank_name: "",
  });

  useEffect(() => {
    const fetchRiderSession = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/riders/session", {
          withCredentials: true,
        });
        setRiderName(res.data.rider.name || "Rider");
        setRiderId(res.data.rider.id);
      } catch (err) {
        console.error("❌ Failed to get session:", err);
      }
    };

    fetchRiderSession();
  }, []);

  useEffect(() => {
    const fetchRevenue = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/riders/revenue-summary/${riderId}`);
        setSummary(res.data.summary);
        setHistory(res.data.revenue_history);
      } catch (err) {
        console.error("❌ Failed to fetch revenue:", err);
      }
    };

    const fetchWithdrawals = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/riders/withdrawals/${riderId}`);
        setWithdrawals(res.data);
      } catch (err) {
        console.error("❌ Failed to fetch withdrawals:", err);
      }
    };

    if (riderId) {
      fetchRevenue();
      fetchWithdrawals();
    }
  }, [riderId]);

  const handleOpenModal = () => setOpenModal(true);
  const handleCloseModal = () => setOpenModal(false);

  const handleWithdraw = async () => {
    if (
      !formData.account_name ||
      !formData.account_number ||
      !formData.bank_name
    ) {
      alert("⚠️ Please fill in all bank details.");
      return;
    }

    try {
      const res = await axios.post(
        `http://localhost:5000/api/riders/request-withdrawal`,
        { rider_id: riderId, ...formData }
      );

      alert(res.data.message);
      setFormData({ account_name: "", account_number: "", bank_name: "" });
      setOpenModal(false);

      // Refresh withdrawals and summary
      const summaryRes = await axios.get(`http://localhost:5000/api/riders/revenue-summary/${riderId}`);
      setSummary(summaryRes.data.summary);

      const withdrawalRes = await axios.get(`http://localhost:5000/api/riders/withdrawals/${riderId}`);
      setWithdrawals(withdrawalRes.data);
    } catch (err) {
      console.error("❌ Withdrawal request failed:", err);
      alert("⚠️ Withdrawal failed.");
    }
  };

  // Revenue table pagination
  const [revPage, setRevPage] = useState(0);
  const [revRowsPerPage] = useState(5);

  // Withdrawal table pagination
  const [withPage, setWithPage] = useState(0);
  const [withRowsPerPage] = useState(5);


  return (
    <Layout>
      <Typography variant="h5" gutterBottom>
        Welcome, {riderName}
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Below is your delivery revenue summary
      </Typography>

      <Grid container spacing={3} marginY={2}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary">
                Total Earned
              </Typography>
              <Typography variant="h6">₦{summary.total_earned || 0}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary">
                Total Withdrawn
              </Typography>
              <Typography variant="h6">₦{summary.total_withdrawn || 0}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary">
                Available Balance
              </Typography>
              <Typography variant="h6">₦{summary.available_balance || 0}</Typography>
              <Divider sx={{ my: 1 }} />
              <Button
                variant="contained"
                color="primary"
                fullWidth
                onClick={handleOpenModal}
                disabled={summary.available_balance < 2000}
              >
                Request Withdrawal
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Withdrawal Modal */}
      <Dialog open={openModal} onClose={handleCloseModal}>
        <DialogTitle>Withdrawal Request</DialogTitle>
        <DialogContent>
          <TextField
            label="Account Name"
            fullWidth
            margin="dense"
            value={formData.account_name}
            onChange={(e) => setFormData({ ...formData, account_name: e.target.value })}
          />
          <TextField
            label="Account Number"
            fullWidth
            margin="dense"
            value={formData.account_number}
            onChange={(e) => setFormData({ ...formData, account_number: e.target.value })}
          />
          <TextField
            label="Bank Name"
            fullWidth
            margin="dense"
            value={formData.bank_name}
            onChange={(e) => setFormData({ ...formData, bank_name: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal}>Cancel</Button>
          <Button onClick={handleWithdraw} variant="contained" color="primary">
            Submit
          </Button>
        </DialogActions>
      </Dialog>

      <Typography variant="h6" gutterBottom>
        Revenue History
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell>Order No</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Date</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {history.length > 0 ? (
            history
              .slice(revPage * revRowsPerPage, revPage * revRowsPerPage + revRowsPerPage)
              .map((item, index) => (
                <TableRow key={item.id}>
                  <TableCell>{revPage * revRowsPerPage + index + 1}</TableCell>
                  <TableCell>{item.order_no}</TableCell>
                  <TableCell>₦{item.delivery_fee}</TableCell>
                  <TableCell>{item.status}</TableCell>
                  <TableCell>{new Date(item.created_at).toLocaleString()}</TableCell>
                </TableRow>
              ))
          ) : (
            <TableRow>
              <TableCell colSpan={5}>No revenue history found.</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <TablePagination
        rowsPerPageOptions={[5]}
        component="div"
        count={history.length}
        rowsPerPage={revRowsPerPage}
        page={revPage}
        onPageChange={(e, newPage) => setRevPage(newPage)}
        labelDisplayedRows={({ from, to, count }) => `${from}-${to} of ${count}`}
      />


      <Typography variant="h6" sx={{ mt: 5 }}>
        Withdrawal History
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell>Account</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Date</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {withdrawals.length > 0 ? (
            withdrawals
              .slice(withPage * withRowsPerPage, withPage * withRowsPerPage + withRowsPerPage)
              .map((item, index) => (
                <TableRow key={item.id}>
                  <TableCell>{withPage * withRowsPerPage + index + 1}</TableCell>
                  <TableCell>
                    {item.account_name} ({item.bank_name}, {item.account_number})
                  </TableCell>
                  <TableCell>₦{item.amount}</TableCell>
                  <TableCell>{item.status}</TableCell>
                  <TableCell>{new Date(item.created_at).toLocaleString()}</TableCell>
                </TableRow>
              ))
          ) : (
            <TableRow>
              <TableCell colSpan={5}>No withdrawal history found.</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <TablePagination
        rowsPerPageOptions={[5]}
        component="div"
        count={withdrawals.length}
        rowsPerPage={withRowsPerPage}
        page={withPage}
        onPageChange={(e, newPage) => setWithPage(newPage)}
        labelDisplayedRows={({ from, to, count }) => `${from}-${to} of ${count}`}
      />
    </Layout>
  );
}
