import React from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./LandingPage.css"; // For background only
import logo from "../assets/lOGO.png"; // Import the logo

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate("/home"); // Navigate to the login page
  };

  return (
    <div className="landing-page d-flex justify-content-center align-items-center">
      <div
        className="d-flex flex-column align-items-center text-center p-4 rounded-4"
        style={{ maxWidth: "500px", width: "90%" }}
      >
        <img
          src={logo}
          alt="Triple A Game Farm Logo"
          className="mb-4"
          style={{
            width: "450px",
            filter: "drop-shadow(6px 9px 1px rgba(0, 0, 0, 0.5))",
          }}
        />
        <button className="sign-in-button" onClick={handleStart}>
          GET STARTED
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
