
/*(ไฟล์ใหม่สำหรับควบคุม animation)*/

import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import WelcomePage from "./pages/WelcomePage";
import HomePage from "./pages/HomePage";
import NewPageAll from "./components/NewPageAll";
import PersonnelTable from "./components/PersonnelTable";

const AppWrapper = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/HomePage" element={<HomePage />} />
        <Route path="/HomePage/NewPageAll" element={<NewPageAll />} />
        <Route path="/HomePage/Personnel" element={<PersonnelTable />} />
      </Routes>
    </AnimatePresence>
  );
};

export default AppWrapper;
