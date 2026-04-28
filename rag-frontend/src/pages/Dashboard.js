import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Dashboard() {
  const navigate = useNavigate();
  const user_id = localStorage.getItem("user_id");

  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ Check login
  useEffect(() => {
    if (!user_id) {
      alert("Please login first");
      navigate("/login");
    }
  }, [user_id, navigate]);

  // ================= UPLOAD =================
  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("user_id", user_id);
    formData.append("file", file);

    try {
      const res = await fetch("http://127.0.0.1:8000/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        alert("Uploaded successfully ✅");

        // ✅ Go to chat
        navigate("/chat");
      } else {
        alert(data.detail || "Upload failed ❌");
      }
    } catch (err) {
      console.error(err);
      alert("Upload failed ❌");
    } finally {
      setLoading(false);
    }
  };

  // ================= DRAG EVENTS =================
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();

    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  // ================= LOGOUT =================
  const handleLogout = () => {
    localStorage.removeItem("user_id");
    navigate("/login");
  };

  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <h1 className="dashboard-title">📊 Dashboard</h1>

        {/* ===== Upload Section ===== */}
        <div className="upload-section">

          <h2 className="upload-title">Upload your document</h2>

          <div
            className={`upload-box ${dragActive ? "active" : ""}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              id="fileInput"
              hidden
              onChange={(e) => setFile(e.target.files[0])}
            />

            <label htmlFor="fileInput" className="upload-content">
              <p className="upload-main">
                Click here or drag file to upload
              </p>

              <p className="upload-sub">
                PDF, DOC, TXT supported
              </p>

              {file && (
                <p className="file-name">
                  📄 {file.name}
                </p>
              )}
            </label>
          </div>

          <button
            className="upload-btn"
            onClick={handleUpload}
            disabled={loading}
          >
            {loading ? "Uploading..." : "🚀 Upload & Start Chat"}
          </button>
        </div>

        {/* ===== Logout ===== */}
        <button className="logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>
    </>
  );
}

export default Dashboard;