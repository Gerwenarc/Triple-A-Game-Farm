import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import logo from "../assets/logo.png"; // adjust path if needed

const Ratings: React.FC = () => {
  const [names, setNames] = useState(["", "", "", ""]);
  const [ratings, setRatings] = useState([0, 0, 0, 0]);
  const [feedbacks, setFeedbacks] = useState(["", "", "", ""]);

  const handleStarClick = (cardIndex: number, starIndex: number) => {
    const newRatings = [...ratings];
    newRatings[cardIndex] = starIndex + 1;
    setRatings(newRatings);
  };

  const handleNameChange = (cardIndex: number, value: string) => {
    const newNames = [...names];
    newNames[cardIndex] = value;
    setNames(newNames);
  };

  const handleFeedbackChange = (cardIndex: number, value: string) => {
    const newFeedbacks = [...feedbacks];
    newFeedbacks[cardIndex] = value;
    setFeedbacks(newFeedbacks);
  };

  const handleSubmit = (index: number) => {
    const name = names[index].trim();
    const rating = ratings[index];
    const feedback = feedbacks[index].trim();

    if (!name || !feedback || rating === 0) {
      alert("Please complete Name, Rating and Feedback before submitting.");
      return;
    }

    alert(
      `Feedback submitted by ${name}:\nRating: ${rating} stars\nFeedback: ${feedback}`
    );
  };

  return (
    <main className="container py-4">
      {/* HEADER */}
      <header className="d-flex justify-content-between align-items-center mb-4">
        <a
          href="/"
          title="Sign In/Out"
          className="nav-link door-toggle text-black"
        >
          <span className="door-icon">
            <i className="bi bi-door-closed closed"></i>
            <i className="bi bi-door-open open"></i>
          </span>
        </a>
        <nav className="d-flex" style={{ gap: "80px" }}>
          <a href="/home" className="nav-link text-black">
            HOME
          </a>
          <a href="/history" className="nav-link text-black">
            HISTORY
          </a>
          <a href="/information" className="nav-link text-black">
            INFORMATION
          </a>
          <a href="/ratings" className="nav-link text-black">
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

      {/* RATING CARDS */}
      <div className="container py-4">
        <div className="row g-4 justify-content-center">
          {ratings.map((rating, index) => (
            <div className="col-md-6" key={index}>
              <div
                className="p-3 rounded text-white"
                style={{ backgroundColor: "rgb(45, 66, 47)" }}
              >
                {/* Customer Name */}
                <div className="mb-3">
                  <label
                    htmlFor={`customerName${index}`}
                    className="form-label"
                  >
                    Name of Customer
                  </label>
                  <input
                    type="text"
                    id={`customerName${index}`}
                    className="form-control"
                    placeholder="Enter customer name"
                    value={names[index]}
                    onChange={(e) => handleNameChange(index, e.target.value)}
                  />
                </div>

                {/* Stars */}
                <div className="text-center mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      style={{
                        fontSize: "28px",
                        cursor: "pointer",
                        color: i < rating ? "gold" : "gray",
                        margin: "0 4px",
                      }}
                      onClick={() => handleStarClick(index, i)}
                    >
                      ★
                    </span>
                  ))}
                </div>

                {/* Feedback */}
                <textarea
                  className="form-control mb-3"
                  rows={3}
                  placeholder="Feedback of Customer"
                  value={feedbacks[index]}
                  onChange={(e) => handleFeedbackChange(index, e.target.value)}
                />

                {/* Button */}
                <div className="text-center">
                  <button
                    className="btn btn-success px-4"
                    title="Submit feedback"
                    onClick={() => handleSubmit(index)}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Ratings;
