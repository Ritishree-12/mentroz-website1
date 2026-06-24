import React from "react";
import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { Image } from "@mui/icons-material";
import CompanyLogo from "../../assets/mentrozlogo.png"

const navItems = ["Home", "About", "Services", "Contact"];

const Navbar = () => {
  return (
    <AppBar position="static" color="transparent" elevation={0}>
      <Toolbar
        sx={{
          justifyContent: "space-between",
          borderBottom: "1px solid #e0e0e0",
          px: { xs: 2, md: 4 },
        }}
      >
       <img src={CompanyLogo} style={{width:180 , height:70}} />

        <Box sx={{ display: "flex", gap: 1 }}>
          {navItems.map((item) => (
            <Button key={item} sx={{ color: "#374151", textTransform: "none" }}>
              {item}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
