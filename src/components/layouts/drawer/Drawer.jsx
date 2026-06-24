import React from "react";
import { Box, Drawer, Divider, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Avatar, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import SchoolIcon from "@mui/icons-material/School";
import ChecklistIcon from "@mui/icons-material/Checklist";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import pp1 from "../../../assets/pp.png";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { logout } from "../../../features/authSlice"; 
import Footer from "../footer/Footer";

const drawerWidth = 240;
const drawerHeight = "100vh";

const CustomDrawer = ({ mobileOpen, handleDrawerToggle, window, }) => {
  const navigate = useNavigate();
   const users = useSelector((state) => state.auth.user);
  const menuItems = [
    { text: "Choose Best Career", path: "/main-layout/career", icon: <SchoolIcon /> },
    { text: "Plan & Execute", path: "/main-layout/plan", icon: <ChecklistIcon /> },
    { text: "Upskilled", path: "/main-layout/upskilled", icon: <TrendingUpIcon /> },
    // { text: "Assessment", path: "/main-layout/assessment", icon: <TrendingUpIcon /> },
  ];

  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout()); // Dispatch the Redux logout action
    localStorage.removeItem("token"); // Clear token if stored
    navigate("/"); // Redirect to login or home page
  };

  const profile = (
    <Box sx={{ textAlign: "center", p: 2 }}>
      <Avatar alt="image" src={pp1} sx={{ width: 74, height: 74, margin: "auto" }} />
      <Typography variant="h6" sx={{ mt: 1 }}>
        {users.firstName} {users.lastName}
      </Typography>
      <Typography variant="body2" color="#4174dd">
        User ID: {users.id}
      </Typography>
    </Box>
  );

  const drawerContent = (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {profile}
      <Divider />
      <List sx={{ flexGrow: 1 }}>
        {menuItems.map(({ text, path, icon }) => (
          <ListItem key={text} disablePadding>
            <ListItemButton onClick={() => navigate(path)}>
              <ListItemIcon>{icon}</ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        <ListItem disablePadding>
          <ListItemButton onClick={handleLogout}>
            <ListItemIcon><ExitToAppIcon /></ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  const container = window !== undefined ? () => window().document.body : undefined;

  return (
    <>


    <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 }, height: drawerHeight }} aria-label="navigation menu">
      {/* Mobile Drawer */}
      <Drawer
        container={container}
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{ display: { xs: "block", sm: "none" }, "& .MuiDrawer-paper": { width: drawerWidth, height: drawerHeight } }}
      >
        {drawerContent}
      </Drawer>

      {/* Permanent Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{ display: { xs: "none", sm: "block" }, "& .MuiDrawer-paper": { width: drawerWidth, height: drawerHeight } }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
    <Footer />
    </>
  );
};

export default CustomDrawer;