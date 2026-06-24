import React, { useState } from "react";
import { AppBar, Box, Toolbar, Typography, Button, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Sidebar from "../drawer/Drawer";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate(); // ✅ Use navigate for routing

  const toggleDrawer = (state) => () => {
    setOpen(state);
  };

  // Sidebar Menu Items with Navigation Paths
  const menuItems = [
    { title: "Career", path: "/main-layout/career" },
    { title: "Plans", path: "/main-layout/plan" },
    { title: "Upskilled", path: "/main-layout/upskilled" },
  ];

  return (
    <Box>
      {/* Top Navbar */}
      <AppBar position="fixed">
        <Toolbar>
          <IconButton size="large" edge="start" color="inherit" aria-label="menu" onClick={toggleDrawer(true)}>
            <MenuIcon />
          </IconButton>

          {/* App Title */}
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Mentroz
          </Typography>

          {/* Navigation Titles */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 4, mr: 3 }}>
            <Typography color="inherit" style={{ whiteSpace: "nowrap" }} onClick={() => navigate("/main-layout/subscription")}>Subscription</Typography>
            <Typography color="inherit" onClick={() => navigate("/main-layout/profile")}>Profile</Typography>
          </Box>

          {/* Logout Button */}
          <Button color="inherit">Logout</Button>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawer */}
      <Sidebar open={open} toggleDrawer={toggleDrawer} menuItems={menuItems} navigate={navigate} />
    </Box>
  );
};

export default Navbar;
