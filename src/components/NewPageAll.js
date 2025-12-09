import React, { useLayoutEffect } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import { motion } from "framer-motion";
import Footer from "./Footer";
import "./css/NewPageAll.css";

const NewsData = [
  {
    img: "/image/N1.jpg",
    text: `ตรวจเยี่ยมหน่วยฝึก และทำกิจกรรมลดเครียดให้น้องให้กับทหารใหม่ ผลัดที่ 2/68
          เมื่อ 12 พ.ย.68 พล.ต.สุรวิชญ์ แดงจันทร์ ผบ.มทบ.16 ได้ตรวจเยี่ยมหน่วยฝึก มทบ.16 
          และให้ความสำคัญในการดูแลสุขภาวะทางจิตทหารใหม่ พร้อมให้มีการกิจกรรม “ไพรเราะรักษา” ซึ่งเป็นส่วนหนึ่งในโครงการ 
          “ลดเครียดให้น้อง” ของ รพ.ค่ายภาณุรังษี โดยมี พ.อ.สุรภัทร ศรีนนท์  ผอ.รพ.ค่ายภาณุรังษี ร่วมคณะด้วย`,
  },
  {
    img: "/image/N2.jpg",
    text: `ลดเครียดให้น้อง
          <br />
          วันที่ 4 พ.ย.68 เวลา 1030 พ.อ.สุรภัทร ศรีนนท์ ผอ.รพ.ค่ายภาณุรังษี ลงพื้นที่หน่วยฝึก พันพัฒนาที่ 1 
          เพื่อติดตามพลทหารใหม่กลุ่มเสี่ยงทางสุขภาพจิตจำนวน 5 นาย อีกทั้งให้คำแนะนำกับผู้ฝึกทหารใหม่และทหารใหม่
          ในการป้องกันภาวะเครียดช่วงฝึกทหารใหม่ตามโครงการ "ลดเครียดให้น้อง"`,
  },
  {
    img: "/image/N3.jpg",
    text: `คัดกรองทหารใหม่
          <br />
          วันที่ 1 พ.ย. 68 เวลา 0700-1900 รพ.ค่ายภาณุรังษี สนับสนุนเจ้าหน้าที่จำนวน 28 นาย 
          ร่วมคัดกรองทหารใหม่ ผลัดที่ 2/68 จำนวน 1,088 นาย และให้บริการทางการแพทย์กับญาติทหารใหม่ 
          ณ มณฑลทหารบก ที่ 16 จว.ร.บ.`,
  },
  // ข้อมูลอื่น ๆ ตามที่มี
];

const NewPageAll = () => {
  const navigate = useNavigate();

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
        <div className="New-Container">
          <div className="img-new1">
            <div>
              <img
                src="/image/P1.png"
                alt="Icon"
                className="activity-page"
                style={{ width: 400 }}
              />
            </div>
          </div>
          <div className="New-Container">
            <div className="row">
              <div className="box3">
                {NewsData.map((item, index) => (
                  <div className="news-box" key={index}>
                    <div className="news-content">
                      <img
                        src={item.img}
                        alt={`ข่าวที่ ${index + 1}`}
                        className="news-img"
                      />
                      <div
                        className="news-text"
                        dangerouslySetInnerHTML={{ __html: item.text }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="button-news">
            <div className="button-news">
              <button
                className="btn-News"
                onClick={() => navigate("/HomePage")}
              >
                ย้อนกลับหน้าหลัก
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </motion.div>
    </>
  );
};

export default NewPageAll;
