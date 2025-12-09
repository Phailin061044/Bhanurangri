import React, { useLayoutEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./css/Activity.css";
import ActivityCard from "../components/ActivityCard"

const activityData = [
  {
    images: [
      "/image/A1.jpg",
      "/image/A2.jpg",
      "/image/A3.jpg",
      "/image/A4.jpg",
    ],
    title: "กิจกรรมวันสงกรานต์ รพ.ค่ายภาณุรังษี",
    date: "วันที่ 23 เม.ย. พ.ศ.2568",
  },
  {
    images: [
      "/image/A5.jpg",
      "/image/A6.jpg",
      "/image/A7.jpg",
      "/image/A8.jpg",
    ],
    title: "การซักซ้อมแผนเผชิญเหตุอัคคีภัย\nรพ.ค่ายภาณุรังษี",
    date: "วันที่ 20 พ.ค. พ.ศ.2568",
  },
  {
    images: [
      "/image/A9.jpg",
      "/image/A10.jpg",
      "/image/A11.jpg",
      "/image/A12.jpg",
    ],
    title:
      "กิจกรรมทำบุญตักบาตร เนื่องในวันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าสุทิดา พัชรสุธาพิมลลักษณพระบรมราชินี",
    date: "วันที่ 29 พ.ค. พ.ศ.2568",
  },
];

const ActivityPageAll = () => {
  const navigate = useNavigate();

  // ✅ Scroll ไปบนสุดเมื่อ component โหลด
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector(".page-container")?.scrollTo(0, 0);
  }, []);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -100 }}
        transition={{ duration: 0.5 }}
      >
        <Header />
        <div className="activity-page-all">
          <div className="img-activity2">
            <div>
              <img
                src="/image/P2.png"
                alt="Icon"
                className="activity-page"
                style={{ width: 400 }}
              />
            </div>
            <div className="activity-page-all-container">
              {activityData.map((activity, index) => (
                <ActivityCard
                  key={index}
                  images={activity.images}
                  title={activity.title}
                  date={activity.date}
                />
              ))}
            </div>
          </div>
          <div className="button-activity">
            <button
              className="btn-Activity"
              onClick={() => navigate("/HomePage")}
            >
              ย้อนกลับหน้าหลัก
            </button>
          </div>
        </div>
      </motion.div>

      <Footer />
    </>
  );
};

export default ActivityPageAll;
