import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "./Header";
import Footer from "./Footer";
import "./css/History.css";
import "./css/Footer.css";


const HistoryHospital = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
    >
      <Header />
      <div className="page-container">
        <div className="image-History">
          <div>
            <img
              src="/image/P4.png"
              alt="Icon"
              className="activity-page"
              style={{ width: 420 }}
            />
          </div>
        </div>
        <div className="image-HH">
          <div>
            <img
              src="/image/HH.jpg"
              alt="Icon"
              className="activity-page"
              style={{ width: 540 }}
            />
          </div>
        </div>
        <div className="button-History">
          <button className="btn-History" onClick={() => navigate("/HomePage")}>
            ย้อนกลับหน้าหลัก
          </button>
        </div>
      </div>
      <Footer />
    </motion.div>
  );
};

export default HistoryHospital;
