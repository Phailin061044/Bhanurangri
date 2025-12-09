
// HomePage.jsx
import { motion } from 'framer-motion';
import React, { useEffect } from "react";
import Header from '../components/Header';
import Banner from '../components/Banner';
import Contents from '../components/Contents';
import Footer from '../components/Footer';
import SocialSidebar from "../sidebar/SocialSidebar.jsx";
import "../components/css/App.css";


export default function HomePage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // 👈 รีเซต scroll ให้รีเฟรซขึ้นด้านบน ทุกครั้งที่เข้า HomePage
  }, []);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}   // เริ่มจากด้านล่างเล็กน้อย
      animate={{ opacity: 1, y: 0 }}    // เลื่อนขึ้นมาพร้อมเฟด
      exit={{ opacity: 0, y: -30 }}     // ออกไปด้านบน
      transition={{ duration: 0.5 }}
    >
    <div>
      <SocialSidebar />
      <Header />
      <Banner />
      <Contents />
      <Footer />
    </div>
    </motion.div>
  );
}

 
    
 
