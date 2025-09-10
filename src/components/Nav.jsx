import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const bar = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "14px 24px",
  borderBottom: "1px solid #dcdcdc",
  backgroundColor: "#ffffff", // pure white for clean look
  position: "sticky",
  top: 0,
  zIndex: 10,
  boxShadow: "0 1px 4px rgba(0,0,0,0.05)" // subtle shadow
};

const brand = {
  fontWeight: 700,
  color: "#4a4a4a", // neutral dark gray
  textDecoration: "none",
  fontSize: 22,
  letterSpacing: "0.5px"
};

const link = {
  color: "#5a5a5a", // softer gray
  textDecoration: "none",
  marginLeft: 16,
  fontSize: 15
};

const btn = {
  background: "#4a90e2", // soft blue
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: 6,
  cursor: "pointer",
  marginLeft: 12,
  fontSize: 14,
  boxShadow: "0 1px 2px rgba(0,0,0,0.1)"
};

export default function Nav() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav style={bar}>
      <Link to="/" style={brand}>Bookly</Link>
      <div>
        {!user ? (
          <>
            <Link to="/login" style={link}>Login</Link>
            <Link to="/signup" style={link}>Signup</Link>
          </>
        ) : (
          <>
            <span style={{ color: "#777", fontSize: 14 }}>Hi, {user.name}</span>
            <button style={btn} onClick={() => { logout(); navigate("/"); }}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}