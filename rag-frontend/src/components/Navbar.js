import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(false);

  // ✅ Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      document.body.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  // ✅ Toggle theme
  const toggleTheme = () => {
    if (darkMode) {
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }

    setDarkMode(!darkMode);
  };

  // ✅ Logout fix (clear user)
  const handleLogout = () => {
    localStorage.removeItem("user_id");
    navigate("/");
  };

  return (
    <div className="navbar">
      <h2 onClick={() => navigate("/dashboard")}>
        🤖 AI Assistant
      </h2>

      <div className="nav-buttons">
        <button onClick={() => navigate("/dashboard")}>Dashboard</button>
        <button onClick={() => navigate("/history")}>History</button>

        {/* 🌙 DARK MODE BUTTON */}
        <button onClick={toggleTheme} className="theme-btn">
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;