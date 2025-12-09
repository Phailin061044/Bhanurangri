import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "./Footer";
import Header from "./Header";
import "./css/PersonnelTable.css";
import "./css/Footer.css";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
} from "@mui/material";

const personnelRows = [
  { position: "- แพทย์", count: 0, unit: "นาย" },
  { position: "- ทันตแพทย์", count: 0, unit: "นาย" },
  { position: "- พยาบาล", count: 0, unit: "นาย" },
  { position: "- เภสัชกร", count: 0, unit: "นาย" },
  { position: "- เทคนิคการแพทย์", count: 0, unit: "นาย" },
  { position: "- นายสิบพยาบาล", count: 0, unit: "นาย" },
  { position: "- ผู้ช่วยพยาบาล", count: 0, unit: "นาย" },
  { position: "บุคคลากรด้านอื่นๆ", count: 0, unit: "นาย" },
  { position: "ช่วยราชการ", count: 0, unit: "นาย" },
  { position: "ลูกจ้างประจำและสำนักงานราชการ", count: 0, unit: "นาย" },
  { position: "ลูกจ้างชั่วคราว", count: 0, unit: "นาย" },
];

export default function PersonnelTable() {
  const total = personnelRows.reduce((sum, row) => sum + row.count, 0);
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
    >
      < Header />
      <div className="page-container">
        <div className="image-Personnel">
          <div>
            <img
              src="/image/P3.png"
              alt="Icon"
              className="activity-page"
              style={{ width: 420 }}
            />
          </div>
        </div>
        <TableContainer
          component={Paper}
          style={{ width: "550px", margin: "auto", marginTop: 5 }}
        >
          <Table>
            <TableBody>
              {personnelRows.map((row, index) => (
                <TableRow key={index}>
                  <TableCell>{row.position}</TableCell>
                  <TableCell align="center">{row.count}</TableCell>
                  <TableCell>{row.unit}</TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell
                  style={{
                    fontWeight: "bold",
                    fontSize: 18,
                    textAlign: "center",
                  }}
                >
                  รวมกำลังพลทั้งสิ้น
                </TableCell>
                <TableCell
                  align="center"
                  style={{ fontWeight: "bold", fontSize: 18 }}
                >
                  {total}
                </TableCell>
                <TableCell style={{ fontWeight: "bold", fontSize: 18 }}>
                  นาย
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
        <div className="button-personnel">
          <button
            className="btn-personnel"
            onClick={() => navigate("/HomePage")}
          >
            ย้อนกลับหน้าหลัก
          </button>
        </div>
      </div>
      {/* ✅ Footer อยู่ใน page-container เพื่อให้ขนาดเต็มหน้ากว้าง */}
      <Footer />
    </motion.div>
  );
}
