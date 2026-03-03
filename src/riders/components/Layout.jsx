// components/Layout.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
// import { useNavigate } from "react-router-dom";
import {
  AppBar,
  Box,
  CssBaseline,
  Drawer,
  IconButton,
  Toolbar,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Dashboard,
  VerifiedUser,
  LocalShipping,
  AccountCircle,
  Logout,
} from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";

const drawerWidth = 240;

const Layout = ({ children }) => {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [riderName, setRiderName] = useState("");

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const menuItems = [
    { text: "Dashboard", icon: <Dashboard />, path: "/rider/dashboard" },
    { text: "KYC Status", icon: <VerifiedUser />, path: "/rider/kyc" },
    { text: "Deliveries", icon: <LocalShipping />, path: "/rider/deliveries" },
    { text: "Revenue", icon: <Dashboard />, path: "/rider/revenue" },
    { text: "Profile", icon: <AccountCircle />, path: "/rider/profile" },
    { text: "Logout",
      icon: <Logout />,
      action: async () => {
        try {
          // Notify backend to destroy the session
          await fetch("http://localhost:5000/api/riders/logout", {
            method: "POST",
            credentials: "include", 
          });
          localStorage.removeItem("riderToken");
          navigate("/rider/login");
        } catch (error) {
          console.error("Logout failed:", error);
          alert("Logout failed. Please try again.");
        }
      },
    },    
  ];

  useEffect(() => {
    const fetchRiderSession = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/riders/session", {
          withCredentials: true,
        });
        setRiderName(res.data.rider.name || "Rider");
      } catch (err) {
        console.error("❌ Failed to get session:", err);

        if (err.response && err.response.status === 401) {
          navigate("/rider/login");
        }
      }
    };

    fetchRiderSession();
  }, [navigate]);

  const drawer = (
    <div>
      <Box sx={{ p: 2, backgroundColor: "#1a365d", color: "#fff" }}>
        <Typography variant="h6" fontWeight="bold">
          Rider Panel 
        </Typography>
      </Box>
      <List>
        {menuItems.map((item, index) => (
          <ListItem
            button
            key={index}
            onClick={
              item.action ? item.action : () => navigate(item.path)
            }
            selected={location.pathname === item.path}
          >
            <ListItemIcon sx={{ color: "#1a365d" }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </div>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ backgroundColor: "#1a365d", zIndex: 1300 }}>
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            Rider Dashboard - {riderName}
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Sidebar drawer */}
      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        {/* Mobile Drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>

        {/* Desktop Drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mt: 8,
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
