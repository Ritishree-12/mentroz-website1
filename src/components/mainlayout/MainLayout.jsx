import React, { useState } from "react";
import { Box, CssBaseline } from "@mui/material";
import Navbar from "../layouts/navbar/Navbar";
import CustomDrawer from "../layouts/drawer/Drawer";
import MainContent from "../layouts/maincontainer/MainContent";
import Footer from "../layouts/footer/Footer";

const MainLayout = () => {
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(mobileOpen);
    };

    return (
        <Box sx={{ display: "flex" }}>
            <CssBaseline />
            <Navbar/>
            {/* <Sidebar /> */}
            {/* <CustomDrawer mobileOpen={mobileOpen} handleDrawerToggle={handleDrawerToggle} /> */}
            <MainContent />
            <Footer sx={{ width: "100%" }} />
        </Box>
    );
};

export default MainLayout;
