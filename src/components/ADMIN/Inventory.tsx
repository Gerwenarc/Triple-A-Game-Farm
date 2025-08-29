import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaEdit } from "react-icons/fa";
import logo from "../../assets/lOGO.png"; // Adjust the path if needed
import { Link } from "react-router-dom";
const Inventory: React.FC = () => {
  const [activeTab, setActiveTab] = useState("feeds");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const sidebarStyle: React.CSSProperties = {
    position: "absolute",
    top: "-35px",
    left: sidebarOpen ? "0" : "-480px",
    width: "290px",
    height: "450px",
    background: "linear-gradient(to right, #B2E4A4, #558846)",
    padding: "60px 20px",
    transition: "0.4s",
    zIndex: 1,
    margin: "78px",
    marginTop: "115px",
  };

  const headerStyle: React.CSSProperties = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px",
  };

  const logoStyle: React.CSSProperties = {
    width: "110px",
    height: "120px",
    marginRight: "30px",
  };

  const mainContainerStyle: React.CSSProperties = {
    display: "flex",
    padding: "20px",
    margin: "10px 0",
  };

  const tabContainer: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#4c5c3ca3",
    padding: "60px",
    borderRadius: "10px",
    marginRight: "50px",
    height: "425px",
  };

  const tabStyle = (isActive: boolean): React.CSSProperties => ({
    background: isActive ? "white" : "none",
    border: "none",
    color: isActive ? "black" : "white",
    fontSize: "30px",
    margin: "25px 0",
    cursor: "pointer",
    textShadow: "1px 1px 2px black",
    transition: "0.3s",
    padding: isActive ? "5px 10px" : undefined,
    borderRadius: isActive ? "5px" : undefined,
  });

  const tabContent: React.CSSProperties = {
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    color: "white",
    flex: 1,
    padding: "20px",
    borderRadius: "10px",
    minHeight: "510px",
  };

  const tabHeader: React.CSSProperties = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  };

  const divider: React.CSSProperties = {
    height: "3px",
    backgroundColor: "white",
    margin: "10px 0",
  };

  const tableStyle: React.CSSProperties = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "15px",
  };

  const thtd: React.CSSProperties = {
    padding: "12px",
    textAlign: "left",
    fontSize: "18px",
  };

  return (
    <div
      style={{
        background: "linear-gradient(to bottom right, #a0f77a, #83d161e6)",
        minHeight: "100vh",
        fontFamily: '"Moul", serif',
      }}
    >
      {/* Sidebar */}
      <div style={sidebarStyle}>
        {[
          { name: "HOME", path: "/admin/home" },
          { name: "TASK", path: "/admin/task" },
          { name: "INVENTORY", path: "/admin/inventory" },
          { name: "HISTORY", path: "/admin/history" },
          { name: "RATINGS", path: "/admin/rating" },
          { name: "SALES", path: "/admin/sales" },
        ].map((link, i) => (
          <Link
            key={i}
            to={link.path}
            style={{
              display: "block",
              textDecoration: "none",
              color: "white",
              padding: "15px 75px",
              fontSize: "18px",
            }}
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* Header */}
      <div style={headerStyle}>
        <div
          style={{ fontSize: "60px", cursor: "pointer", zIndex: 2 }}
          onClick={toggleSidebar}
        >
          ☰
        </div>
        <h1 style={{ fontSize: "60px", margin: 0 }}>INVENTORY</h1>
        <img src={logo} alt="Triple A Game Farm Logo" style={logoStyle} />
      </div>

      {/* Main Container */}
      <div style={mainContainerStyle}>
        {/* Tabs */}
        <div style={tabContainer}>
          <button
            style={tabStyle(activeTab === "feeds")}
            onClick={() => setActiveTab("feeds")}
          >
            Feeds
          </button>
          <button
            style={tabStyle(activeTab === "medicine")}
            onClick={() => setActiveTab("medicine")}
          >
            Medicine
          </button>
          <button
            style={tabStyle(activeTab === "equipment")}
            onClick={() => setActiveTab("equipment")}
          >
            Equipment
          </button>
        </div>

        {/* Tab Content */}
        <div style={tabContent}>
          <div style={tabHeader}>
            <h2 style={{ fontSize: "35px" }}>
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h2>
            <FaEdit
              className="edit-icon"
              style={{ fontSize: "40px", cursor: "pointer" }}
            />
          </div>

          <div style={divider} />

          {activeTab === "feeds" && (
            <div>
              <div></div>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thtd}>Type of Feed</th>
                    <th style={thtd}>No. of Sacks</th>
                    <th style={thtd}>Last Updated</th>
                  </tr>
                </thead>
              </table>
            </div>
          )}

          {activeTab === "medicine" && (
            <div>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thtd}>Medicine Name</th>
                    <th style={thtd}>Dosage</th>
                    <th style={thtd}>Last Restock</th>
                  </tr>
                </thead>
              </table>
            </div>
          )}

          {activeTab === "equipment" && (
            <div>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thtd}>Equipment Name</th>
                    <th style={thtd}>Quantity</th>
                    <th style={thtd}>Last Checked</th>
                  </tr>
                </thead>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Inventory;
