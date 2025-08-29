import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/lOGO.png";
import img1 from "../assets/1ST.jpg";
import img2 from "../assets/2ND.jpg";
import img3 from "../assets/3RD.jpg";
import img4 from "../assets/4TH.jpg";
import img5 from "../assets/5TH.jpg";
import img6 from "../assets/6TH.jpg";
import img7 from "../assets/7TH.jpg";
import img8 from "../assets/8TH.jpg";
import img9 from "../assets/9TH.jpg";
import "bootstrap/dist/css/bootstrap.min.css";
import "./DESIGN/Home.css";

const roostersData = [
  {
    id: 1,
    image: img1,
    breed: "Breed 1",
    medication: "Medication 1",
    age: "1 year",
  },
  {
    id: 2,
    image: img2,
    breed: "Breed 2",
    medication: "Medication 2",
    age: "2 years",
  },
  {
    id: 3,
    image: img3,
    breed: "Breed 3",
    medication: "Medication 3",
    age: "3 years",
  },
  {
    id: 4,
    image: img4,
    breed: "Breed 4",
    medication: "Medication 4",
    age: "4 years",
  },
  {
    id: 5,
    image: img5,
    breed: "Breed 5",
    medication: "Medication 5",
    age: "5 years",
  },
  {
    id: 6,
    image: img6,
    breed: "Breed 6",
    medication: "Medication 6",
    age: "6 years",
  },
  {
    id: 7,
    image: img7,
    breed: "Breed 7",
    medication: "Medication 7",
    age: "7 years",
  },
  {
    id: 8,
    image: img8,
    breed: "Breed 8",
    medication: "Medication 8",
    age: "8 years",
  },
  {
    id: 9,
    image: img9,
    breed: "Breed 9",
    medication: "Medication 9",
    age: "9 years",
  },
];

const Home: React.FC = () => {
  const [selectedRooster, setSelectedRooster] = useState<number | null>(null);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [inputs, setInputs] = useState({ breed: "", medication: "", age: "" });

  const openDetails = (id: number) => {
    setSelectedRooster(id);
    setInputs({ breed: "", medication: "", age: "" });
  };

  const closeDetails = () => {
    setSelectedRooster(null);
    setShowInfoModal(false);
  };

  const handleChange = (field: string, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const showRoosterInfo = () => {
    setShowInfoModal(true);
  };

  return (
    <main className="container py-4">
      {/* HEADER */}
      <header className="d-flex justify-content-between align-items-center mb-4">
        <Link to="/" title="Sign In/Out" className="nav-link door-toggle">
          <span className="door-icon">
            <i className="bi bi-door-closed closed"></i>
            <i className="bi bi-door-open open"></i>
          </span>
        </Link>
        <nav className="d-flex" style={{ gap: "80px" }}>
          <Link to="/home" className="nav-link">
            HOME
          </Link>
          <Link to="/history" className="nav-link">
            HISTORY
          </Link>
          <Link to="/information" className="nav-link">
            INFORMATION
          </Link>
          <Link to="/ratings" className="nav-link">
            RATINGS
          </Link>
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

      {/* ROOSTERS LIST */}
      <section className="roosters-grid">
        {roostersData.map((rooster) => (
          <article className="rooster-card" key={rooster.id}>
            <div className="rooster-image">
              <img src={rooster.image} alt={`Rooster ${rooster.id}`} />
            </div>
            <button
              className="view-details-btn"
              onClick={() => openDetails(rooster.id)}
            >
              View Details
            </button>
          </article>
        ))}
      </section>

      {/* FIRST MODAL */}
      {selectedRooster && !showInfoModal && (
        <div className="modal-overlay" onClick={closeDetails}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="details-container">
              <div className="rooster-modal-image">
                <img
                  src={
                    roostersData.find((r) => r.id === selectedRooster)?.image
                  }
                  alt="Rooster"
                />
              </div>
              <div className="details-info">
                <div className="details-row">
                  <label className="details-label">Breed:</label>
                  <input
                    title="Breed"
                    className="input-field"
                    readOnly
                    type="text"
                    value={inputs.breed}
                    onChange={(e) => handleChange("breed", e.target.value)}
                  />
                </div>
                <div className="details-row">
                  <label className="details-label">Medication:</label>
                  <input
                    title="Medication"
                    className="input-field"
                    type="text"
                    readOnly
                    value={inputs.medication}
                    onChange={(e) => handleChange("medication", e.target.value)}
                  />
                </div>
                <div className="details-row">
                  <label className="details-label">Age:</label>
                  <input
                    title="Age"
                    className="input-field"
                    readOnly
                    type="text"
                    value={inputs.age}
                    onChange={(e) => handleChange("age", e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* BUTTON TO OPEN SECOND MODAL */}
            <div
              className="modal-footer"
              style={{ marginTop: "20px", textAlign: "center" }}
            >
              <button className="btn btn-primary" onClick={showRoosterInfo}>
                Info
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SECOND MODAL (INFO) */}
      {showInfoModal && (
        <div className="modal-overlay" onClick={() => setShowInfoModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="btn-close"
              style={{ float: "right" }}
              onClick={() => setShowInfoModal(false)}
              title="Close Modal"
            ></button>
            <h2>Rooster Facts</h2>
            <div style={{ textAlign: "left", marginTop: "20px" }}>
              <p>
                <strong>1. Roosters Lead to Self-Sufficiency</strong>
                <br /> Most backyard flock owners...
              </p>
              <p>
                <strong>
                  2. Rooster Combs, Wattles, and Feathers are Pretty with a
                  Purpose
                </strong>
                <br /> When we humans look for a mate...
              </p>
              <p>
                <strong>3. Roosters are Protectors</strong>
                <br /> If you have a flock that free ranges...
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Home;
