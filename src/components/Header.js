import React from "react";
import { Link } from "react-router-dom"; // ✅ ใช้ Link จาก react-router-dom
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import "./css/Header.css";

function Header() {
   const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-column">
          <img
            src="/image/H.png"
            className="Header-logo"
            alt="logo"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/HomePage")}
          />
        </div>
        <ul className="menu-header">
          <li>
            <Link to="/HomePage/HistoryHospital" className="link-button">
              ประวัติโรงพยาบาล
            </Link>
          </li>
          <li>
            <Link to="/HomePage/StructureHospital" className="link-button">
              โครงสร้างการบริหาร
            </Link>
          </li>
          <li>
            <button
              onClick={() => (window.location.href = "#")}
              className="link-button"
            >
              งานบริการ
            </button>
          </li>
          <li>
            <Link to="/HomePage/Personnel" className="link-button">
              กำลังพล
            </Link>
          </li>
        </ul>
        <div className="contact-column">
          <div className="tel-header">
            <FontAwesomeIcon icon={faPhone} className="phone-icon" />
            <h4 className="tel-num">032-328163</h4>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
