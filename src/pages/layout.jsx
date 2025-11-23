import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import SensorCard from "../components/SensorCard";
import Sidebar from "../components/SideBar";
import Navbar from "../components/NavBar";
import Anylist from "../components/AnylistFigurs";
import CostPrediction from "../components/CostPrediction";

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="relative min-h-screen bg-[#0B0B0B] overflow-x-hidden">
      {/* Top Navigation Bar */}
      <Navbar onMenuToggle={handleMenuToggle} isSidebarOpen={isSidebarOpen} />

      <div className="flex">
        {/* Sidebar */}
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        {/* Main Content */}
        <main className="ml-64 mt-16 w-[calc(100%-256px)] min-h-[calc(100vh-64px)] p-4">
          <Routes>
            <Route path="/" element={<SensorCard />} />
            <Route path="/anylist" element={<Anylist />} />
            <Route path="/cost-prediction" element={<CostPrediction />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default Layout;
