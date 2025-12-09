// components/Content.js
import React from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle } from "@fortawesome/free-solid-svg-icons";
import { faFilePdf } from "@fortawesome/free-solid-svg-icons";
import ActivityPage from "./ActivityPage";
import "./css/Contents.css";
import "./css/App.css";
import NewPageAll from "./NewPageAll";

const agencyImages = [
  {
    src: "/image/M1.svg",
    alt: "กระทรวงกลาโหม",
    link: "https://www.mod.go.th/Home.aspx?lang=th-th",
    width: "80px",
    height: "70px",
    cardWidth: "120px",
    cardHeight: "120px",
    borderRadius: "10px",
    objectFit: "cover",
  },
  {
    src: "/image/M2.png",
    alt: "กองบัญชาการกองทัพไทย",
    link: "https://www.rtarf.mi.th/index",
    width: "100px",
    height: "65px",
    cardWidth: "120px",
    cardHeight: "120px",
    borderRadius: "10px",
    objectFit: "cover",
  },
  {
    src: "/image/M3.png",
    alt: "กองทัพบก",
    link: "https://rta.mi.th/",
    width: "45px",
    height: "90px",
    cardWidth: "120px",
    cardHeight: "120px",
    borderRadius: "10px",
    objectFit: "cover",
  },
  {
    src: "/image/M4.png",
    alt: "กองทัพอากาศ",
    link: "https://welcome-page.rtaf.mi.th/",
    width: "102px",
    height: "80px",
    cardWidth: "120px",
    cardHeight: "120px",
    borderRadius: "10px",
    objectFit: "cover",
  },
  {
    src: "/image/M5.svg",
    alt: "กองทัพเรือ",
    link: "https://www.navy.mi.th/",
    width: "40px",
    height: "80px",
    cardWidth: "125px",
    cardHeight: "120px",
    borderRadius: "10px",
    objectFit: "cover",
  },
  {
    src: "/image/M6.png",
    alt: "โรงพยาบาลพระมงกุฏเกล้า",
    link: "https://www.pmk.ac.th/",
    width: "60px",
    height: "80px",
    cardWidth: "120px",
    cardHeight: "120px",
    borderRadius: "10px",
    objectFit: "cover",
  },
  {
    src: "/image/M7.png",
    alt: "วิทยาลัยแพทย์ศาสตร์พระมงกุฏเกล้า",
    link: "https://pcm.ac.th/",
    width: "65px",
    height: "90px",
    cardWidth: "125px",
    cardHeight: "140px",
    borderRadius: "10px",
    objectFit: "cover",
  },
  {
    src: "/image/M8.png",
    alt: "ระบบการจัดซื้อจัดจ้างภาครัฐ",
    link: "https://www.gprocurement.go.th/new_index.html",
    width: "80px",
    height: "85px",
    cardWidth: "125px",
    cardHeight: "140px",
    borderRadius: "10px",
    objectFit: "cover",
  },
  {
    src: "/image/M9.png",
    alt: "กระทรวงสาธารณะสุข",
    link: "https://www.moph.go.th/",
    width: "70px",
    height: "70px",
    cardWidth: "120px",
    cardHeight: "120px",
    borderRadius: "10px",
    objectFit: "cover",
  },
];

const pdfList = [
  {
    url: "/PDF/pdf1.pdf",
    title:
      "ขออนุมัติ ประกาศผลผู้ชนะการจัดซื้อจัดจ้างหรือผู้ได้รับคัดเลือก และสาระสำคัญของสัญญา หรือ ข้อตกลงเป็นหนังสือ กรณีไม่ได้ดำเนินการในระบบ e-GP",
  },
 
];

function Contents() {
  const navigate = useNavigate();
  return (
    <main>
      <div className="main-container">
        <div className="container-columns">
          <div className="columns1">
            <div className="person-photo">
              <img
                src="/image/T2.png"
                alt="ผู้อำนวยการ"
                className="im-person"
              />
              <div className="person-caption">
                <p className="person-name">พ.อ.สุรภัทร ศรีนนท์</p>
                <p>ผอ.โรงพยาบาลค่ายภาณุรังษี</p>
              </div>
            </div>
          </div>
          <div className="columns2">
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
            <div className="new-box">
              <div
                className="box1"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  backgroundColor: "#fff",
                  borderRadius: "15px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                  padding: "20px",
                  Width: "auto",
                  margin: "28px auto",
                  left: "-3px",
                }}
              >
                <img
                  src="/image/N1.jpg"
                  alt="activity-image"
                  style={{
                    width: "200px",
                    height: "120px",
                    borderRadius: "10px",
                    objectFit: "cover",
                    marginRight: "20px",
                    marginTop: "-10px",
                  }}
                />
                <div
                  style={{
                    fontSize: "16px",
                    lineHeight: "1.6",
                    color: "#333",
                    textAlign: "left",
                    marginTop: "-15px",
                    flex: 1, // ทำให้ข้อความใช้พื้นที่ที่เหลือในกล่อง
                  }}
                >
                  {" "}
                  ตรวจเยี่ยมหน่วยฝึก และทำกิจกรรมลดเครียดให้น้อง ให้กับทหารใหม่
                  ผลัดที่ 2/68 เมื่อ 12 พ.ย.68 พล.ต.สุรวิชญ์ แดงจันทร์ ผบ.มทบ.16
                  ได้ตรวจเยี่ยมหน่วยฝึก มทบ.16
                  และให้ความสำคัญในการดูแลสุขภาวะทางจิตทหารใหม่
                  พร้อมให้มีการกิจกรรม “ไพรเราะรักษา” ซึ่งเป็นส่วนหนึ่งในโครงการ
                  “ลดเครียดให้น้อง” ของ รพ.ค่ายภาณุรังษี โดยมี พ.อ.สุรภัทร
                  ศรีนนท์ ผอ.รพ.ค่ายภาณุรังษี ร่วมคณะด้วย
                  <br />
                </div>
              </div>
            </div>
            <div className="new-box">
              <div
                className="box1"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  backgroundColor: "#fff",
                  borderRadius: "15px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                  padding: "20px",
                  Width: "auto",
                  margin: "28px auto",
                  left: "-3px",
                }}
              >
                <img
                  src="/image/N2.jpg"
                  alt="activity-image"
                  style={{
                    width: "200px",
                    height: "120px",
                    borderRadius: "10px",
                    objectFit: "cover",
                    marginRight: "20px",
                    marginTop: "-10px",
                  }}
                />
                <div
                  style={{
                    fontSize: "16px",
                    lineHeight: "1.6",
                    color: "#333",
                    textAlign: "left",
                    marginTop: "-15px",
                    flex: 1, // ทำให้ข้อความใช้พื้นที่ที่เหลือในกล่อง
                  }}
                >
                  {" "}
                  ลดเครียดให้น้อง<br></br>
                  วันที่ 4 พ.ย.68 <strong>1030</strong> พ.อ.สุรภัทร ศรีนนท์
                  ผอ.รพ.ค่ายภาณุรังษี ลงพื้นที่หน่วยฝึก พันพัฒนาที่ 1
                  เพื่อติดตามพลทหารใหม่กลุ่มเสี่ยงทางสุขภาพจิตจำนวน 5 นาย
                  อีกทั้งให้คำแนะนำกับผู้ฝึกทหารใหม่และทหารใหม่
                  ในการป้องกันภาวะเครียดช่วงฝึกทหารใหม่ตามโครงการ
                  "ลดเครียดให้น้อง"
                  <br />
                </div>
              </div>
            </div>
            <div className="new-box">
              <div
                className="box1"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  backgroundColor: "#fff",
                  borderRadius: "15px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                  padding: "20px",
                  Width: "auto",
                  margin: "20px auto",
                  left: "-3px",
                }}
              >
                <img
                  src="/image/N3.jpg"
                  alt="activity-image"
                  style={{
                    width: "200px",
                    height: "120px",
                    borderRadius: "10px",
                    objectFit: "cover",
                    marginRight: "20px",
                    marginTop: "-10px",
                  }}
                />
                <div
                  style={{
                    fontSize: "16px",
                    lineHeight: "1.6",
                    color: "#333",
                    textAlign: "left",
                    marginTop: "-15px",
                    flex: 1, // ทำให้ข้อความใช้พื้นที่ที่เหลือในกล่อง
                  }}
                >
                  {" "}
                  คัดกรองทหารใหม่
                  <br></br>
                  วันที่ 1 พ.ย. 68 เวลา <strong>0700-1900</strong>{" "}
                  รพ.ค่ายภาณุรังษี สนับสนุนเจ้าหน้าที่จำนวน 28 นาย
                  ร่วมคัดกรองทหารใหม่ ผลัดที่ 2/68 จำนวน 1,088 นาย
                  และให้บริการทางการแพทย์กับญาติทหารใหม่ ณ มณฑลทหารบก ที่ 16
                  จว.ร.บ.
                  <br />
                </div>
              </div>
            </div>
            <div className="button-news">
              <div className="button-news">
                <button
                  className="btn-news"
                  onClick={() => navigate("/HomePage/NewPageAll")}
                >
                  ทั้งหมด
                </button>
              </div>
            </div>
          </div>
          <div className="columns3">
            <div className="titleName">
              <img src="/image/L.png" alt="Icon" className="logo-icon" />
              <h4 className="main-menu-title">จัดซื้อ - จัดจ้าง</h4>
            </div>

            <div className="section">
              {pdfList.map((item, index) => (
                <div className="announce-icon" key={index}>
                  <FontAwesomeIcon icon={faFilePdf} className="pdf-icon" />
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pdf-link"
                  >
                    {item.title}
                  </a>
                </div>
              ))}
            </div>
          </div>
          <div className="columns4">
            <div className="titleName">
              <img src="/image/L.png" alt="Icon" className="logo-icon" />
              <h4 className="main-menu-title">หน่วยงานที่เกี่ยวข้อง</h4>
            </div>
            <ul className="section-menu">
              {[
                { name: "กองทัพภาคที่ ๑", url: "https://army1.rta.mi.th/" },
                {
                  name: "มณฑลทหารบกที่ ๑๕",
                  url: "https://mtb15.rta.mi.th/web/",
                },
                {
                  name: "กรมการแพทย์ทหารบก",
                  url: "https://amed.rta.mi.th/",
                },
                {
                  name: "วิทยาลัยพยาบาลกองทัพบก",
                  url: "https://rtanc.ac.th/",
                },
                {
                  name: "มณฑลทหารบกที่ ๑๖",
                  url: "https://mtb16.rta.mi.th/Web/MainT.html",
                },
              ].map((item, index) => (
                <li className="menu-item" key={index}>
                  <FontAwesomeIcon
                    icon={faCircle}
                    className="menu-icon"
                    style={{
                      fontSize: "10px",
                      marginRight: "25px",
                      color: "gray",
                      marginLeft: "15px",
                    }}
                  />
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="container-columns2">
          <div className="columns5">
            <div className="titleName1">
              <img src="/image/L.png" alt="Icon" className="logo-icon" />
              <h4 className="main-menu-title">หน่วยงานต่างๆ</h4>
            </div>
            <div className="agency-grid">
              {agencyImages.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="agency-card"
                  style={{
                    width: item.cardWidth,
                    height: item.cardHeight,
                  }}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    style={{
                      width: item.width,
                      height: item.height,
                      borderRadius: item.borderRadius,
                      objectFit: item.objectFit,
                    }}
                  />
                  <div className="agency-label">{item.alt}</div>
                </a>
              ))}
            </div>
          </div>
          <div className="columns6">
            <ActivityPage />
          </div>
          <div className="columns7">
            <div className="titleName">
              <img src="/image/L.png" alt="Icon" className="logo-icon" />
              <h4 className="main-menu-title">ราคากลาง</h4>
            </div>
          </div>
        </div>
        <div className="container-columns3"></div>
      </div>
    </main>
  );
}

export default Contents;
