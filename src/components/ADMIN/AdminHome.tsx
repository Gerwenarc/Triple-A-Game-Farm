import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import img1 from "../../assets/1ST.jpg";
import img2 from "../../assets/2ND.jpg";
import img3 from "../../assets/3RD.jpg";
import img4 from "../../assets/4TH.jpg";
import img5 from "../../assets/5TH.jpg";
import img6 from "../../assets/6TH.jpg";
import img7 from "../../assets/7TH.jpg";
import img8 from "../../assets/8TH.jpg";
import img9 from "../../assets/9TH.jpg";
import "bootstrap/dist/css/bootstrap.min.css";
import "./AdminHome.css";

const roostersData = [
  { id: 1, image: img1 },
  { id: 2, image: img2 },
  { id: 3, image: img3 },
  { id: 4, image: img4 },
  { id: 5, image: img5 },
  { id: 6, image: img6 },
  { id: 7, image: img7 },
  { id: 8, image: img8 },
  { id: 9, image: img9 },
];

const AdminHome: React.FC = () => {
  const [selectedRooster, setSelectedRooster] = useState<number | null>(null);
  const [details, setDetails] = useState({ breed: "", medicine: "", age: "" });
  const [isOpen, setIsOpen] = useState(false);

  const openDetails = (id: number) => {
    setSelectedRooster(id);
    setDetails({ breed: "", medicine: "", age: "" });
  };

  const closeDetails = () => setSelectedRooster(null);

  const toggleDropdown = () => setIsOpen((prev) => !prev);

  return (
    <main className="container py-4">
      <header className="mb-4">
        <nav className="navbar d-flex justify-content-between align-items-center px-3 py-2">
          <div className="menu-icon fs-60px" onClick={toggleDropdown}>
            ☰
          </div>

          <div className={`dropdown ${isOpen ? "show" : ""}`}>
            <div>
              <Link to="/admin/home">HOME</Link>
              <Link to="/admin/task">TASK</Link>
              <Link to="/admin/inventory">INVENTORY</Link>
              <Link to="/admin/history">HISTORY</Link>
              <Link to="/admin/rating">RATINGS</Link>
              <Link to="/admin/sales">SALES</Link>
              <Link to="/" className="dropdown-link logout-icon">
                <i className="bi bi-door-closed-fill"></i>
              </Link>
            </div>
          </div>

          <img
            src={logo}
            alt="Triple A Game Farm"
            className="logo"
            style={{ width: "110px", height: "120px", objectFit: "contain" }}
          />
        </nav>
      </header>

      <section className="gallery">
        {roostersData.map((rooster) => (
          <div
            key={rooster.id}
            className="card"
            style={{
              backgroundColor: "#33333352",
              borderRadius: "10px",
              padding: "15px",
              textAlign: "center",
              width: "200px",
              height: "320px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
            }}
          >
            <img
              src={rooster.image}
              alt={`Rooster ${rooster.id}`}
              style={{
                width: "95%",
                height: "80%",
                borderRadius: "10px",
                objectFit: "cover",
              }}
            />
            <button
              className="view-btn"
              onClick={() => openDetails(rooster.id)}
              style={{
                marginTop: "auto",
                marginBottom: "10px",
              }}
            >
              VIEW DETAILS
            </button>
          </div>
        ))}
      </section>

      {selectedRooster && (
        <div
          className="modal-overlay"
          onClick={closeDetails}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            justifyContent: "center", // Center horizontally
            alignItems: "center", // Center vertically
            zIndex: 20,
          }}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#81b06e",
              display: "flex",
              padding: "35px,",
              gap: "40px",
              borderRadius: "10px",
              position: "relative",
              width: "90%",
              maxWidth: "590px", // Increased from 550px
            }}
          >
            <div className="d-flex  justify-content-between w-100 gap-5">
              {/* Image Section */}
              <div
                className="rooster-modal-image"
                style={{
                  width: "40%",
                  maxWidth: "240px",
                  height: "320px",
                  borderRadius: "8px",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <img
                  src={
                    roostersData.find((r) => r.id === selectedRooster)?.image
                  }
                  alt="Rooster"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    paddingBottom: "10px",
                  }}
                />
              </div>

              {/* Details Section */}
              <div className="details-info d-flex flex-column gap-4">
                <div className="details-row">
                  <label className="details-label">Breed:</label>
                  <input
                    type="text"
                    title="breed"
                    style={{
                      backgroundColor: "#365329",
                      color: "white",
                      padding: "16px",
                      width: "268px",
                      border: "none",
                      borderRadius: "5px",
                    }}
                    value={details.breed}
                    onChange={(e) =>
                      setDetails((prev) => ({
                        ...prev,
                        breed: e.target.value,
                      }))
                    }
                  />
                </div>
                <div className="details-row">
                  <label className="details-label">Medicine:</label>
                  <input
                    type="text"
                    title="medicine"
                    style={{
                      backgroundColor: "#365329",
                      color: "white",
                      padding: "16px",
                      width: "268px",
                      border: "none",
                      borderRadius: "5px",
                    }}
                    value={details.medicine}
                    onChange={(e) =>
                      setDetails((prev) => ({
                        ...prev,
                        medicine: e.target.value,
                      }))
                    }
                  />
                </div>
                <div className="details-row">
                  <label className="details-label">Age:</label>
                  <input
                    type="text"
                    title="Age in months"
                    style={{
                      backgroundColor: "#365329",
                      color: "white",
                      padding: "16px",
                      width: "268px",
                      border: "none",
                      borderRadius: "5px",
                    }}
                    value={details.age}
                    onChange={(e) =>
                      setDetails((prev) => ({
                        ...prev,
                        age: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="d-flex justify-content-end mt-3">
                  <button
                    className="btn"
                    style={{
                      backgroundColor: "#2D4C25",
                      color: "white",
                      padding: "10px 40px",
                      border: "none",
                      borderRadius: "5px",
                      fontFamily: "Moul, serif",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      // Add submit logic here
                      closeDetails();
                    }}
                  >
                    SUBMIT
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default AdminHome;
