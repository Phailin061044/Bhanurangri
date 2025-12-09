import React from "react";
import "./css/Footer.css";

const styles = {
  footer: {
    background: "linear-gradient(to right, #C5E6FF, #48B0FF, #0083E7)",
    color: "#fff",
    padding: "10px 0",
    marginTop: "40px",
    maxWidth: "1520px", // ทำให้พอดีกับ header ด้านนอก
    marginLeft: "auto",
    marginRight: "auto",
  },
  wrapper: {
    maxWidth: "1440px", //  ทำให้พอดีกับ header-container
    margin: "0 auto",
    padding: "0 20px", //  เหมือนกับ header-container
  },
  container: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
  logo: {
    width: "250px",
    height: "90px",
    objectFit: "cover",
    marginLeft: "-5px",
  },
  textGroup: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    textAlign: "right",
  },
  text_bhabu: {
    fontSize: "14px",
    color: "#fff",
    marginBottom: "5px",
  },
  text_bhanu2: {
    fontSize: "14px",
    color: "#fff",
  },
  text_email: {
    fontSize: "16px",
    color: "#fff",
    marginTop: "5px",
  },
};

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.wrapper}>
        {" "}
        {/* ✅ เพิ่ม wrapper */}
        <div style={styles.container}>
          <img src="/image/H.png" alt="โลโก้" style={styles.logo} />
          <div style={styles.textGroup}>
            <div style={styles.text_bhabu}>โรงพยาบาลค่ายภาณุรังษี</div>
            <div style={styles.text_bhanu2}>
              285/1 หมู่ 3 ตำบลโคกหม้อ อำเภอเมือง จังหวัดราชบุรี 70000
            </div>
            <div style={styles.text_email}>phanurangsi@gmail.com</div>
          </div>
        </div>
      </div>
    </footer>
  );
}


export default Footer;
