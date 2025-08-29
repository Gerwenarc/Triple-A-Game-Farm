import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import logo from "../assets/logo.png";
import staff1 from "../assets/staff.jpg";
import staff2 from "../assets/staff2.jpg";
import { Link } from "react-router-dom";

const Information: React.FC = () => {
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
          <Link to="/home" className="nav-link text-black ">
            HOME
          </Link>
          <Link to="/history" className="nav-link text-black">
            HISTORY
          </Link>
          <Link to="/information" className="nav-link text-black">
            INFORMATION
          </Link>
          <Link to="/ratings" className="nav-link text-black">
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

      {/* Divider */}
      <div
        className="mx-auto my-4"
        style={{ width: "80%", height: "2px", backgroundColor: "black" }}
      ></div>

      {/* Owner, Staff, and Address Section */}
      <section className="my-5 text-center">
        <h2 className="text-start ps-5">OWNER AND STAFF</h2>

        {/* Owner + Staff */}
        <div className="row justify-content-center g-5 mt-4">
          {/* Staff Card */}
          <div className="col-md-5 d-flex flex-column align-items-center">
            <img
              src={staff1}
              className="img-fluid rounded shadow"
              style={{
                width: "330px",
                height: "370px",
                boxShadow: "10px 12px 7px rgba(0,0,0,0.6)",
              }}
              alt="Staff"
            />
            <div className="mt-3">
              <h3 className="fs-5 text-black">STAFF</h3>
              <p className="fw-bold my-1 text-black">PERCIVAL DELEON</p>
              <p className="fw-bold my-1 text-black">ANGELICA JOY CANDELARIO</p>
            </div>
          </div>

          {/* Owner Card */}
          <div className="col-md-5 d-flex flex-column align-items-center">
            <img
              src={staff2}
              className="img-fluid rounded shadow"
              style={{
                width: "330px",
                height: "370px",
                boxShadow: "10px 12px 7px rgba(0,0,0,0.6)",
              }}
              alt="Owner"
            />
            <div className="mt-3">
              <h3 className="fs-5 text-black">OWNER</h3>
              <p className="fw-bold my-1 text-black">MARY ANN CANDELARIO</p>
            </div>
          </div>
        </div>

        {/* Address Section */}
        <div className="mt-5">
          <h3 className="fw-bold fs-4 text-black">ADDRESS</h3>
          <p className="fw-bold fs-5 mt-2 text-black">FULL ADDRESS</p>

          <h3 className="fw-bold fs-4 mt-4 text-black">GOOGLE MAP PIN LOC.</h3>
          <p className="fw-bold fs-5 mt-2 text-black">KAP. AUGUST GAME FARM</p>
          <p className="fw-bold fs-5 mt-1 text-black">
            (KABILANG KALSADA AND TRIPLE A GAME FARM)
          </p>
        </div>
      </section>
    </main>
  );
};

export default Information;

/* Extra CSS (animation lang ng door icon) */
<style>
  {`
.closed { opacity: 1; transition: opacity .3s, transform .4s; }
.open { opacity: 0; transition: opacity .3s, transform .4s; }
.nav-link:hover .closed { opacity: 0; transform: rotateY(90deg); }
.nav-link:hover .open { opacity: 1; transform: rotateY(0deg); }
`}
</style>;
