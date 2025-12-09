import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "../WelcomPage.css"; // CSS สำหรับ background และ effect

const WelcomePage = () => {
  return (
    <motion.div
      className="welcome-page"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
    >
      <div className="welcome-black">
          <img
            src="/image/HP13.jpg"
            alt="พระฉายาลักษณ์"
          />
        </div>
      <div className="welcome-container">
        <div className="welcome-left">
          <img
            src="/image/HHP13.svg"
            alt="พระฉายาลักษณ์"
            style={{ width: 690, height: "auto" }}
          />
        </div>
        <div className="welcome-right">
          <img
            src="/image/HP14.svg"
            alt="รายละเอียด"
            style={{ width: 640, height: "auto" }}
          />
          <div className="button-group">
            {/*<a href="https://example.com/sign" target="_blank" rel="noreferrer">
              <img
                src="/image/BT11.svg"
                alt="ลงนาม"
                className="hover-lift"
                style={{ width: 260, marginRight: 15, marginTop: -10}}
              />
            </a>*/}
            <Link to="/HomePage">
              <img
                src="/image/BT13.svg"
                alt="เข้าเว็บไซต์"
                className="hover-lift"
                style={{ width: 260 }}
              />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default WelcomePage;
