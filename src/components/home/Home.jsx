import React, { useState } from "react";
// import Navbar from "./Navbar";
import Sidebar from "../sidebar/Sidebar";
// Import external CSS

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen">
      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex flex-1">
        <Sidebar isOpen={sidebarOpen} />
        <main className="main-content">
          <h2 className="text-2xl font-semibold">Welcome to the Dashboard</h2>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
