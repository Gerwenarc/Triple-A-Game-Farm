import React, { useState } from "react";
import { Container, Row, Col, Button, Modal } from "react-bootstrap";
import { BsPlusCircle, BsXCircle } from "react-icons/bs";
import "bootstrap/dist/css/bootstrap.min.css";
import logo from "../../assets/lOGO.png"; // Adjust the path if needed
import { Link } from "react-router-dom";
const TaskPage: React.FC = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [teepees, setTeepees] = useState([
    { id: 1, tasks: [false, false, false] },
    { id: 2, tasks: [false, false, false] },
    { id: 3, tasks: [false, false, false] },
  ]);
  const [popupVisible, setPopupVisible] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [toDelete, setToDelete] = useState<number | null>(null);

  const toggleMenu = () => setShowMenu(!showMenu);

  const handleCheckbox = (teepeeIndex: number, taskIndex: number) => {
    const updated = [...teepees];
    updated[teepeeIndex].tasks[taskIndex] =
      !updated[teepeeIndex].tasks[taskIndex];
    setTeepees(updated);
  };

  const isAllChecked = (tasks: boolean[]) => tasks.every(Boolean);

  const handleAddTeepee = () => {
    const newId = teepees.length + 1;
    setTeepees([...teepees, { id: newId, tasks: [false, false, false] }]);
  };

  const handleSubmit = () => {
    setPopupVisible(true);
    setTimeout(() => setPopupVisible(false), 2500);
  };

  const requestDelete = (id: number) => {
    setToDelete(id);
    setShowConfirm(true);
  };

  const confirmDelete = () => {
    if (toDelete !== null) {
      setTeepees(teepees.filter((t) => t.id !== toDelete));
      setToDelete(null);
      setShowConfirm(false);
    }
  };

  const cancelDelete = () => {
    setToDelete(null);
    setShowConfirm(false);
  };

  return (
    <Container
      fluid
      style={{
        fontFamily: '"Moul", serif',
        fontWeight: "400",
        fontStyle: "normal",
        background: "linear-gradient(to right, #a0f77a, #83d161e6)",
        minHeight: "100vh",
        padding: 0,
      }}
    >
      {/* Header */}
      <div
        className="d-grid"
        style={{
          gridTemplateColumns: "1fr 1fr 1fr",
          alignItems: "center",
          padding: "18px",
          position: "relative",
        }}
      >
        <div
          style={{ cursor: "pointer", fontSize: "60px" }}
          onClick={toggleMenu}
        >
          ☰
        </div>
        <div
          style={{ fontSize: "60px", fontWeight: "bold", textAlign: "center" }}
        >
          TASK
        </div>
        <div className="text-end">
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

        {showMenu && (
          <div
            style={{
              position: "absolute",
              top: 0,
              width: "290px",
              height: "455px",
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
            ].map((link, i) => (
              <Link
                key={i}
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

      {/* Add Teepee Button */}
      <div
        className="ms-4 mt-3 mb-4 d-flex align-items-center gap-2 px-3 py-2 rounded border"
        style={{
          borderColor: "#4b8b3b",
          color: "#4b8b3b",
          width: "fit-content",
          cursor: "pointer",
        }}
        onClick={handleAddTeepee}
      >
        <BsPlusCircle />
      </div>

      {/* Teepee Grid */}
      <Row className="gx-4 gy-4 px-4 justify-content-center">
        {teepees.map((teepee, i) => (
          <Col key={teepee.id} md={4}>
            <div
              className="rounded shadow text-white p-4"
              style={{ backgroundColor: "#2d472c" }}
            >
              <div className="d-flex justify-content-between align-items-center mb-3 text-white fw-bold">
                TEEPEE NO. {teepee.id}
                {teepees.length > 3 && (
                  <BsXCircle
                    size={20}
                    onClick={() => requestDelete(teepee.id)}
                    style={{ cursor: "pointer", color: "#111" }}
                  />
                )}
              </div>
              <ul className="list-unstyled">
                {teepee.tasks.map((checked, idx) => (
                  <li key={idx} className="mb-2 text-start">
                    <input
                      title="Task Checkbox"
                      type="checkbox"
                      className="form-check-input me-2"
                      checked={checked}
                      onChange={() => handleCheckbox(i, idx)}
                    />
                    TASK {idx + 1}
                  </li>
                ))}
              </ul>
              <button
                className="btn mt-3"
                style={{
                  backgroundColor: "#4CAF50",
                  color: "white",
                  borderRadius: "8px",
                  cursor: isAllChecked(teepee.tasks)
                    ? "pointer"
                    : "not-allowed",
                  opacity: isAllChecked(teepee.tasks) ? 1 : 0.6,
                }}
                disabled={!isAllChecked(teepee.tasks)}
                onClick={handleSubmit}
              >
                Submit
              </button>
            </div>
          </Col>
        ))}
      </Row>

      {/* Popup Message */}
      {popupVisible && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            backgroundColor: "#2d472c",
            color: "white",
            padding: "15px 25px",
            borderRadius: "10px",
            zIndex: 999,
          }}
        >
          ✅ Complete your task
        </div>
      )}

      {/* Confirm Modal */}
      <Modal show={showConfirm} onHide={cancelDelete} centered>
        <Modal.Body className="text-center">
          <p>Are you sure you want to delete this Teepee?</p>
          <div className="d-flex justify-content-center gap-3">
            <Button variant="danger" onClick={confirmDelete}>
              Yes
            </Button>
            <Button variant="secondary" onClick={cancelDelete}>
              No
            </Button>
          </div>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default TaskPage;
