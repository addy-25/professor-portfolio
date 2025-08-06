// src/components/StudentCard.jsx

import React from "react";
import { Link } from "react-router-dom";
import "./StudentCard.css";

const cardStyle = {
  backgroundColor: "#f1f5f9",
  padding: "20px",
  borderRadius: "12px",
  width: "250px",
  textAlign: "center",
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  transition: "transform 0.3s ease",
};

const imageStyle = {
  width: "100px",
  height: "100px",
  borderRadius: "50%",
  objectFit: "cover",
  marginBottom: "16px",
};

const nameStyle = {
  fontSize: "1.2rem",
  fontWeight: "600",
  color: "#1e293b",
  marginBottom: "8px",
};

const courseStyle = {
  fontSize: "1rem",
  color: "#475569",
};

const StudentCard = ({ student }) => {
  return (
    <Link to={`/students/${student.id}`} className="student-card-link" style={{ textDecoration: "none" }}>
      <div
        style={cardStyle}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        <img src={student.image} alt={student.name} style={imageStyle} />
        <div style={nameStyle}>{student.name}</div>
        <div style={courseStyle}>{student.course}</div>
      </div>
    </Link>
  );
};

export default StudentCard;

