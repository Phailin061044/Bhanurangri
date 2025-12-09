import React, { useLayoutEffect } from "react"; // เพิ่ม useLayoutEffect
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "./Header";
import Footer from "./Footer";
import "./css/Structure.css";

const StructureHos = () => {
  const navigate = useNavigate();

  // ✅ Scroll ไปบนสุดเมื่อ component โหลด
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector(".page-container")?.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
    >
      <Header />
      <div className="page-container">
        <div className="image-Steucture">
          <div>
            <img
              src="/image/P5.png"
              alt="Icon"
              className="activity-page"
              style={{ width: 500 }}
            />
          </div>
          <div className="image-SH">
            <div>
              <img
                src="/image/ST1.png"
                alt="Icon"
                className="ST-page"
                style={{ width: 880 }}
              />
            </div>
          </div>
        </div>
        <div className="button-Steucture">
          <button className="btn-Steucture" onClick={() => navigate("/HomePage")}>
            ย้อนกลับหน้าหลัก
          </button>
        </div>
      </div>
      <Footer />
    </motion.div>
  );
};

export default StructureHos;
