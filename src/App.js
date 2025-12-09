// App.js
import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import ScrollToTop from "./components/ScrollToTop";
import WelcomePage from "./pages/WelcomePage";
import HomePage from "./pages/HomePage";
import NewPageAll from "./components/NewPageAll";
import ActivityPageAll from "./components/ActivityPageAll";
import PersonnelTable from "./components/PersonnelTable";
import HistoryHospital from "./components/HistoryHospital";
import StructureHos from "./components/StructureHos";

function AppWrapper() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/HomePage" element={<HomePage />} />
          <Route path="/HomePage/NewPageAll" element={<NewPageAll />} />
          <Route path="/HomePage/ActivityPageAll" element={<ActivityPageAll />} />
          <Route path="/HomePage/Personnel" element={<PersonnelTable />} />
          <Route path="/HomePage/HistoryHospital" element={<HistoryHospital />} />
          <Route path="/HomePage/Structure" element={<StructureHos />} />

          {/* แก้ path ให้ตรงกับลิงก์ที่ใช้งาน */}
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}
