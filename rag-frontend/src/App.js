import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import Answer from "./pages/Answer";
import Chat from "./pages/Chat";


function App() {
  return (
    <BrowserRouter>

      {/* 🔥 BACKGROUND BLOBS (GLOBAL) */}
      <div className="background-blob"></div>
      <div className="background-blob-2"></div>

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/history" element={<History />} />
        <Route path="/answer" element={<Answer />} />
        <Route path="/chat" element={<Chat />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;