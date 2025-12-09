import React from "react";

const ActivityCard = ({ images, title, date }) => {
  return (
    <div className="a-box-ac">
      <div
        className="box2"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "8px",
          backgroundColor: "#fff",
          borderRadius: "10px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          padding: "10px",
          width: "auto",
          height: "auto",
          margin: "20px auto",
        }}
      >
        {/* รูปภาพ */}
        {images.map((src, idx) => (
          <img
            key={idx}
            src={src}
            alt={`activity-${idx}`}
            style={{
              width: "100%",
              height: "120px",
              borderRadius: "8px",
              objectFit: "cover",
            }}
          />
        ))}

        {/* กล่องข้อความ */}
        <div
          style={{
            gridColumn: "1 / -1",
            backgroundColor: "#C5E6FF",
            padding: "15px 10px",
            borderRadius: "10px",
            textAlign: "center",
            color: "#004A93",
            fontSize: "16px",
            lineHeight: "1.5",
            fontWeight: "500",
            whiteSpace: "pre-line", // เพิ่มให้รองรับ \n ด้วย
          }}
        >
          {title.split("\n").map((line, idx) => (
            <React.Fragment key={idx}>
              {line}
              <br />
            </React.Fragment>
          ))}
          <div>{date}</div>
        </div>
      </div>
    </div>
  );
};

export default ActivityCard;
