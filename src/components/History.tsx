"use client";
import styles from "./DESIGN/History.module.css"; // Adjust the path as necessary
import logo from "../assets/logo.png"; // Adjust the path as necessary
const History: React.FC = () => {
  return (
    <main className="container py-4">
      {/* HEADER */}
      <header className="d-flex justify-content-between align-items-center mb-4">
        <a href="/" title="Sign In/Out" className="nav-link door-toggle">
          <span className="door-icon">
            <i className="bi bi-door-closed closed"></i>
            <i className="bi bi-door-open open"></i>
          </span>
        </a>
        <nav className="d-flex" style={{ gap: "80px" }}>
          <a href="/home" className="nav-link">
            HOME
          </a>
          <a href="/history" className="nav-link">
            HISTORY
          </a>
          <a href="/Information" className="nav-link">
            INFORMATION
          </a>
          <a href="/ratings" className="nav-link">
            RATINGS
          </a>
        </nav>
        <div>
          <img
            src={logo}
            alt="Triple A Logo"
            style={{
              width: "120px",
              height: "120px",
              objectFit: "contain",
              margin: "25px",
            }}
          />
        </div>
      </header>
      <div className={styles.content}>
        <div className={styles.subHeader}>SOLD HISTORY</div>
        <div className={styles.tableHeader}>
          <div>
            BREED OF THE <br /> ROOSTER
          </div>
          <div>DATE OF PURCHASE</div>
          <div>SOLD BY (STAFF)</div>
        </div>
      </div>
    </main>
  );
};

export default History;
