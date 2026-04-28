import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">

      {/* NAVBAR */}
      <div className="navbar">
        <h2>🤖 AI Assistant</h2>
        <div>
          <button onClick={() => navigate("/login")}>Login</button>
          <button onClick={() => navigate("/signup")}>Signup</button>
        </div>
      </div>

      {/* HERO */}
      <div className="hero">

        <div className="hero-left">
          <h1>Document Intelligence Made Simple</h1>

          <p>
            Upload documents and get AI-powered answers instantly.
            Fast, smart, and efficient.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => navigate("/signup")}
            >
              Get Started 🚀
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </div>
        </div>

        <div className="hero-right">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
            alt="AI"
          />
        </div>

      </div>

      {/* FEATURES */}
      <div className="features">
        <div className="feature-card">
          <h3>📄 Upload Docs</h3>
          <p>Upload PDFs easily</p>
        </div>

        <div className="feature-card">
          <h3>⚡ Fast Search</h3>
          <p>Instant AI answers</p>
        </div>

        <div className="feature-card">
          <h3>🧠 Smart AI</h3>
          <p>RAG-based system</p>
        </div>
      </div>

    </div>
  );
}