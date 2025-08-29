import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import logo from "../../assets/logo.png"; // Adjust the path as necessary
import { Link } from "react-router-dom";
export default function Sales() {
  const staffChartRef = useRef<HTMLCanvasElement>(null);
  const overallChartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef1 = useRef<Chart | null>(null);
  const chartInstanceRef2 = useRef<Chart | null>(null);

  const toggleMenu = () => {
    const menu = document.getElementById("dropdownMenu");
    if (menu) {
      menu.style.display = menu.style.display === "block" ? "none" : "block";
    }
  };

  useEffect(() => {
    // Staff Sales Chart
    if (chartInstanceRef1.current) chartInstanceRef1.current.destroy();
    if (staffChartRef.current) {
      const ctx = staffChartRef.current.getContext("2d");
      if (ctx) {
        chartInstanceRef1.current = new Chart(ctx, {
          type: "bar",
          data: {
            labels: ["ANGELITO", "ANGELICA", "PERCIVAL", "PRINCESS"],
            datasets: [
              {
                label: "Monthly Sales",
                data: [12250, 22500, 33250, 41000],
                backgroundColor: "green",
              },
            ],
          },
          options: {
            scales: {
              y: { beginAtZero: true },
            },
            plugins: {
              legend: { display: false },
            },
          },
        });
      }
    }

    // Overall Sales Chart
    if (chartInstanceRef2.current) chartInstanceRef2.current.destroy();
    if (overallChartRef.current) {
      const ctx = overallChartRef.current.getContext("2d");
      if (ctx) {
        chartInstanceRef2.current = new Chart(ctx, {
          type: "line",
          data: {
            labels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
            datasets: [
              {
                label: "Line A",
                data: [
                  160000, 125000, 172000, 165000, 100000, 90000, 80000, 65000,
                  50000, 40000, 30000, 20000,
                ],
                borderColor: "yellow",
                backgroundColor: "yellow",
                fill: false,
                tension: 0.3,
              },
              {
                label: "Line B",
                data: [
                  50000, 20000, 65000, 70000, 60000, 55000, 70000, 85000, 42000,
                  37000, 25000, 10000,
                ],
                borderColor: "white",
                backgroundColor: "white",
                fill: false,
                tension: 0.3,
              },
            ],
          },
          options: {
            scales: {
              y: { beginAtZero: true },
            },
          },
        });
      }
    }
  }, []);

  return (
    <div
      style={{
        background: "linear-gradient(to right, #a0f77a, #83d161e6)",
        minHeight: "100vh",
        fontFamily: "'Moul', serif",
        fontWeight: 400,
        fontStyle: "normal",
      }}
    >
      {/* HEADER */}
      <div
        className="header"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          alignItems: "center",
          padding: "18px",
          position: "relative",
        }}
      >
        <div
          className="hamburger"
          onClick={toggleMenu}
          style={{
            fontSize: "60px",
            cursor: "pointer",
            zIndex: 1001,
            justifySelf: "start",
          }}
        >
          ☰
        </div>

        <div
          className="title"
          style={{
            fontSize: "60px",
            textAlign: "center",
            justifySelf: "center",
          }}
        >
          SALES
        </div>

        <div className="logo-container" style={{ justifySelf: "end" }}>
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
      </div>
      {/* DROPDOWN MENU */}
      <div
        className="menu"
        id="dropdownMenu"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "300px",
          height: "450px",
          background: "linear-gradient(to bottom right, #B2E4A4, #558846)",
          color: "white",
          padding: "65px 20px",
          margin: "70px",
          transition: "0.4s",
          zIndex: 1000,
        }}
      >
        {[
          { label: "HOME", link: "/admin/home" },
          { label: "TASK", link: "/admin/task" },
          { label: "INVENTORY", link: "/admin/inventory" },
          { label: "HISTORY", link: "/admin/history" },
          { label: "RATINGS", link: "/admin/rating" },
          { label: "SALES", link: "/admin/sales" },
        ].map((item, index) => (
          <Link
            key={index}
            to={item.link}
            style={{
              padding: "15px 78px",
              textDecoration: "none",
              color: "white",
              display: "block",
              fontSize: "18px",
              transition: "background-color 0.3s ease",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "#4c5c3c")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "transparent")
            }
          >
            {item.label}
          </Link>
        ))}
      </div>

      {/* CHARTS */}
      <div className="container">
        <div style={chartSectionStyle}>
          <div style={chartTitleStyle}>SALES PER STAFF (PER MONTH)</div>
          <canvas ref={staffChartRef} style={canvasStyle}></canvas>
        </div>

        <div style={chartSectionStyle}>
          <div style={chartTitleStyle}>OVERALL SALES (PER YEAR)</div>
          <canvas ref={overallChartRef} style={canvasStyle}></canvas>
        </div>
      </div>
    </div>
  );
}

// Inline style objects
const chartSectionStyle: React.CSSProperties = {
  margin: "20px auto",
  maxWidth: "800px",
  background: "#2e3b2e",
  padding: "20px",
  borderRadius: "10px",
};

const chartTitleStyle: React.CSSProperties = {
  color: "white",
  fontSize: "20px",
  textAlign: "left",
  marginBottom: "10px",
};

const canvasStyle: React.CSSProperties = {
  background: "#2e3b2e",
};
