import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import logo from "../../assets/logo.png"; // Adjust the path as necessary
import { Link } from "react-router-dom";

const Rating: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  // Sample submitted feedbacks (since wala nang input dito)
  const [submittedFeedbacks] = useState<
    { name: string; rating: number; feedback: string }[]
  >([
    { name: "Juan Dela Cruz", rating: 5, feedback: "Excellent service!" },
    { name: "Maria Clara", rating: 4, feedback: "Good but can improve." },
  ]);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #a0f77a, #83d161e6)",
        fontFamily: "'Moul', serif",
      }}
    >
      {/* HEADER */}
      <div
        className="d-grid p-3 position-relative text-white"
        style={{
          gridTemplateColumns: "1fr 1fr 1fr",
          alignItems: "center",
        }}
      >
        {/* Menu Button */}
        <div
          style={{
            fontSize: "60px",
            cursor: "pointer",
            justifySelf: "start",
            zIndex: 1001,
            color: "black",
          }}
          onClick={toggleMenu}
        >
          ☰
        </div>

        {/* Title */}
        <div
          className="text-center fw-bold"
          style={{ fontSize: "60px", justifySelf: "center", color: "black" }}
        >
          RATINGS
        </div>

        {/* Logo */}
        <div className="d-flex justify-content-end">
          <img
            src={logo}
            alt="Triple A Game Farm Logo"
            style={{
              width: "110px",
              height: "120px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
        </div>

        {/* DROPDOWN MENU */}
        {menuOpen && (
          <div
            className="position-absolute"
            style={{
              top: "0",
              width: "290px",
              height: "480px",
              background: "linear-gradient(to right bottom, #B2E4A4, #558846)",
              color: "white",
              padding: "60px 20px",
              margin: "70px",
              zIndex: 1000,
            }}
          >
            {[
              { name: "HOME", path: "/admin/home" },
              { name: "TASK", path: "/admin/task" },
              { name: "INVENTORY", path: "/admin/inventory" },
              { name: "HISTORY", path: "/admin/history" },
              { name: "RATINGS", path: "/admin/rating" },
              { name: "SALES", path: "/admin/sales" },
            ].map((link, idx) => (
              <Link
                key={idx}
                to={link.path}
                className="d-block text-white text-decoration-none mb-2"
                style={{ padding: "15px 75px", fontSize: "18px" }}
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* FEEDBACK MONITORING */}
      <div className="container py-4">
        <div className="mt-5 p-4 bg-light rounded shadow">
          <h3 className="text-center mb-3">📋 Feedback Monitoring</h3>
          <ul className="list-group">
            {submittedFeedbacks.map((fb, idx) => (
              <li
                key={idx}
                className="list-group-item d-flex justify-content-between align-items-start"
              >
                <div>
                  <strong>{fb.name}</strong> <br />
                  {fb.feedback}
                </div>
                <span className="badge bg-success rounded-pill">
                  {Array.from({ length: fb.rating })
                    .map(() => "★")
                    .join("")}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Rating;
