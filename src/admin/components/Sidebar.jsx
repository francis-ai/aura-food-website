// components/AdminLayout.jsx
import React, { useEffect, useState } from "react";
import {
  AppBar,
  Box,
  CssBaseline,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Toolbar,
  Typography,
  Divider,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Fastfood as FastfoodIcon,
  ShoppingCart as ShoppingCartIcon,
  LocalShipping as LocalShippingIcon,
  Message as MessageIcon,
  Report as ReportIcon,
  Settings as SettingsIcon,
  Edit as EditIcon,
  Logout as LogoutIcon,
  Inventory2 as InventoryIcon,
  ListAlt as ListAltIcon,
  HelpOutline as HelpIcon,
  Info as InfoIcon,
  AssignmentTurnedIn as BookingIcon,
  Category as CategoryIcon,
  WorkHistory as EngagementIcon,
} from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";

const drawerWidth = 240;

const Sidebar = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin/login");
    }
    const adminData = localStorage.getItem("adminInfo");
    if (adminData) {
      setAdminEmail(JSON.parse(adminData).email);
    }
  }, [navigate]);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const menuSections = [
    {
      title: "Main",
      items: [
        { text: "Dashboard", icon: <DashboardIcon />, path: "/admin" },
        { text: "Settings", icon: <SettingsIcon />, path: "/admin/settings" },
        { text: "Add Admin", icon: <EditIcon />, path: "/admin/edit-profile" },
      ],
    },
    {
      title: "Management",
      items: [
        { text: "Users", icon: <PeopleIcon />, path: "/admin/users" },
        { text: "Riders", icon: <LocalShippingIcon />, path: "/admin/riders" },
        { text: "Dishes", icon: <FastfoodIcon />, path: "/admin/dishes" },
        { text: "Packages", icon: <InventoryIcon />, path: "/admin/packages" },
        { text: "Services", icon: <CategoryIcon />, path: "/admin/services" },
      ],
    },
    {
      title: "Orders & Bookings",
      items: [
        { text: "Dish Orders", icon: <ShoppingCartIcon />, path: "/admin/dish-orders" },
        { text: "Package Orders", icon: <ListAltIcon />, path: "/admin/orders" },
        { text: "Service Bookings", icon: <BookingIcon />, path: "/admin/service-bookings" },
        { text: "Deliveries", icon: <BookingIcon />, path: "/admin/delivery" },
        { text: "Withdrawal Request", icon: <BookingIcon />, path: "/admin/withdrawal" },
      ],
    },
    {
      title: "Communication",
      items: [
        { text: "Messages", icon: <MessageIcon />, path: "/admin/messages" },
        { text: "FAQs", icon: <HelpIcon />, path: "/admin/faqs" },
        { text: "About Us", icon: <InfoIcon />, path: "/admin/about-us" },
        { text: "Offers", icon: <EngagementIcon />, path: "/admin/offer" },
      ],
    },
    {
      title: "Reports & Analytics",
      items: [
        { text: "Reports", icon: <ReportIcon />, path: "/admin/reports" },
      ],
    },
    {
      title: "Other",
      items: [
        {
          text: "Logout",
          icon: <LogoutIcon />,
          action: () => {
            localStorage.removeItem("adminToken");
            localStorage.removeItem("adminInfo");
            navigate("/admin/login");
          },
        },
      ],
    },
  ];

  const drawer = (
    <div>
      <Box sx={{ p: 2, backgroundColor: "#1a365d", color: "#fff" }}>
        <Typography variant="h6" fontWeight="bold">
          Admin Panel
        </Typography>
      </Box>
      <List>
        {menuSections.map((section, i) => (
          <Box key={i}>
            <Typography variant="caption" sx={{ pl: 2, pt: 1, color: "gray" }}>
              {section.title}
            </Typography>
            {section.items.map((item, index) => (
              <ListItem
                button
                key={index}
                onClick={item.action ? item.action : () => navigate(item.path)}
                selected={location.pathname === item.path}
              >
                <ListItemIcon sx={{ color: "#1a365d" }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItem>
            ))}
            {i < menuSections.length - 1 && <Divider />}
          </Box>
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
          <Box>
            <Typography variant="h6" noWrap component="div">
              Admin Dashboard
            </Typography>
            <Typography variant="body2">{adminEmail}</Typography>
          </Box>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        {/* Mobile Drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>

        {/* Desktop Drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Sidebar;
