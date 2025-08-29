import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../components/context/AuthContext"; // ✅ import auth context
import logo from "../assets/logo.png";

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [idNo, setIdNo] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth(); // ✅ get login function from context

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!idNo.trim() || !password.trim()) {
      alert("Please enter ID No. and password");
      return;
    }

    // ✅ Use AuthContext login
    const success = login(idNo, password);
    if (success) {
      navigate("/admin/home");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom right, #a0f77a, #83d161e6)",
        fontFamily: "'Moul', serif",
        position: "relative",
      }}
    >
      {/* Background Logo */}
      <img
        src={logo}
        alt="Triple A Game Farm Logo"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "100%",
          maxWidth: "600px",
          opacity: 0.5,
          zIndex: 1,
          filter: "drop-shadow(8px 5px 2px rgba(0, 0, 0, 0.5))",
        }}
      />

      {/* Login Form */}
      <div
        className="container text-center"
        style={{ maxWidth: "415px", position: "relative", zIndex: 2 }}
      >
        <form
          onSubmit={handleLogin}
          className="p-4 rounded"
          style={{
            background: "rgba(0, 0, 0, 0.7)",
            color: "white",
            width: "100%",
            height: "578px",
          }}
        >
          {/* ID No. */}
          <label
            htmlFor="idNo"
            className="form-label text-start w-100 mt-4"
            style={{ fontSize: "14px" }}
          >
            ID NO.
          </label>
          <input
            type="text"
            id="idNo"
            value={idNo}
            onChange={(e) => setIdNo(e.target.value)}
            className="form-control mb-4"
            style={{
              height: "55px",
              backgroundColor: "#D9D9D9",
              fontSize: "16px",
              margin: "15px auto 30px auto",
              border: "none",
              borderRadius: "5px",
              padding: "15px",
            }}
          />

          {/* Password */}
          <label
            htmlFor="password"
            className="form-label text-start w-100 mt-3"
            style={{ fontSize: "14px" }}
          >
            PASSWORD.
          </label>
          <div className="position-relative mx-auto" style={{ width: "345px" }}>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-control"
              style={{
                width: "328px",
                backgroundColor: "#D9D9D9",
                height: "55px",
                fontSize: "16px",
                paddingRight: "40px",
                padding: "10px",
                border: "none",
                borderRadius: "5px",
              }}
            />
            {password && (
              <span
                className="position-absolute"
                style={{
                  top: "50%",
                  left: "85%",
                  transform: "translateY(-50%)",
                  cursor: "pointer",
                  fontSize: "20px",
                  color: "#555",
                }}
                onClick={togglePasswordVisibility}
              >
                {showPassword ? "👁️" : "🙈"}
              </span>
            )}
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            className="btn mt-4 d-flex justify-content-center align-items-center"
            style={{
              width: "328px",
              height: "55px",
              backgroundColor: "#4b8b3b",
              color: "white",
              fontSize: "20px",
              border: "none",
              borderRadius: "5px",
              fontFamily: "'Moul', serif",
              boxShadow: "4px 6px 6px 0px #3a6e2c",
              transition: "transform 0.15s ease, box-shadow 0.15s ease",
              textDecoration: "none",
            }}
          >
            SIGN IN
          </button>

          {/* Sign Up Link */}
          <p
            className="mt-4 text-center"
            style={{
              textDecoration: "underline",
              position: "absolute",
              bottom: "20px",
              left: "0",
              right: "0",
            }}
          >
            <Link
              to="/admin/signin"
              className="text-white text-decoration-none "
              style={{
                fontSize: "14px",
                textShadow: "1px 1px 2px black",
                fontFamily: "'Moul', serif",
                letterSpacing: "1px",
              }}
            >
              SIGN UP NEW ID
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
