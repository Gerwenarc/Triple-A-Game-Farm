import React, { useState } from "react";
import styles from "./AdminHistory.module.css";
import { FaTimes } from "react-icons/fa"; // npm install react-icons
import logo from "../../assets/logo.png"; // <-- fixed path
import { Link } from "react-router-dom";
const ClientHistory: React.FC = () => {
  const [roosters, setRoosters] = useState<
    { breed: string; date: string; staff: string }[]
  >([]);
  const [form, setForm] = useState({ breed: "", date: "", staff: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const toggleMenu = () => {
    const menu = document.getElementById("dropdownMenu");
    if (menu) {
      menu.style.display = menu.style.display === "block" ? "none" : "block";
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.hamburger} onClick={toggleMenu}>
          ☰
        </div>
        <div className={styles.title}>HISTORY</div>
        <div className={styles.logoContainer}>
          <img src={logo} alt="Triple A Game Farm Logo" />
        </div>
        <div className={styles.menu} id="dropdownMenu">
          <Link to="/admin/home">HOME</Link>
          <Link to="/admin/task">TASK</Link>
          <Link to="/admin/inventory">INVENTORY</Link>
          <Link to="/admin/history">HISTORY</Link>
          <Link to="/admin/rating">RATINGS</Link>
          <Link to="/admin/sales">SALES</Link>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.subHeader}>SOLD HISTORY</div>
        <div className={styles.tableHeader}>
          <div>
            BREED OF THE <br /> ROOSTER
          </div>
          <div>DATE OF PURCHASE</div>
          <div>SOLD BY (STAFF)</div>
        </div>
        <table>
          <tbody id="inventory">
            {roosters.map((entry, index) => (
              <tr key={index}>
                <td>{entry.breed}</td>
                <td>{entry.date}</td>
                <td>
                  {entry.staff}
                  {(entry.breed || entry.date || entry.staff) && (
                    <button
                      type="button"
                      className={styles.ekisBtn}
                      title="Remove entry"
                      onClick={() => {
                        const updated = [...roosters];
                        updated[index] = { breed: "", date: "", staff: "" };
                        setRoosters(updated);
                      }}
                    >
                      <FaTimes />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className={styles.formSection}>
          <label>Breed</label>
          <input
            name="breed"
            placeholder="breed"
            value={form.breed}
            onChange={handleChange}
          />
          <label>Date</label>
          <input
            name="date"
            type="date"
            placeholder="date"
            value={form.date}
            onChange={handleChange}
          />
          <label>Staff</label>
          <input
            name="staff"
            placeholder="staff"
            value={form.staff}
            onChange={handleChange}
          />
          <button
            type="button"
            onClick={() => {
              setRoosters([...roosters, form]);
              setForm({ breed: "", date: "", staff: "" });
            }}
          >
            Add Entry
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClientHistory;
