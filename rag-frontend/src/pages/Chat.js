import React, { useState, useRef, useEffect } from "react";
import Sidebar from "./Sidebar";

function Chat() {
  const user_id = localStorage.getItem("user_id");

  const [messages, setMessages] = useState([]);
  const [newQuestion, setNewQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  // ================= LOAD FROM HISTORY =================
  const handleSelectChat = (chat) => {
    if (!chat) {
      setMessages([]); // 🆕 new chat
      return;
    }

    setMessages([
      { type: "user", text: chat.question },
      { type: "bot", text: chat.answer }
    ]);
  };

  // ================= SEND QUESTION =================
  const handleSend = async () => {
    if (!newQuestion.trim()) return;

    const question = newQuestion;

    const updatedMessages = [
      ...messages,
      { type: "user", text: question }
    ];

    setMessages(updatedMessages);
    setNewQuestion("");
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_id: user_id,
          question: question,
          history: updatedMessages   // 🔥 IMPORTANT (memory)
        })
      });

      const data = await res.json();
      const answer = data.response || data.answer || "No response";

      setMessages([
        ...updatedMessages,
        { type: "bot", text: answer }
      ]);

    } catch (err) {
      setMessages([
        ...updatedMessages,
        { type: "bot", text: "❌ Error generating answer" }
      ]);
    }

    setLoading(false);
  };

  // ================= AUTO SCROLL =================
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="chat-layout">

      {/* ===== SIDEBAR ===== */}
      <Sidebar user_id={user_id} onSelectChat={handleSelectChat} />

      {/* ===== CHAT AREA ===== */}
      <div className="chat-main">
        <h2>💬 AI Assistant</h2>

        <div className="chat-box">

          {messages.length === 0 && (
            <p className="empty-text">
              Ask something about your document 👇
            </p>
          )}

          {messages.map((msg, i) => (
            <div key={i} className={`chat-bubble ${msg.type}`}>
              {msg.text}
            </div>
          ))}

          {loading && (
            <div className="chat-bubble bot">
              🤖 Thinking...
            </div>
          )}

          <div ref={bottomRef}></div>
        </div>

        {/* ===== INPUT ===== */}
        <div className="chat-input-area">
          <input
            type="text"
            placeholder="Ask a question..."
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />

          <button onClick={handleSend} disabled={loading}>
            {loading ? "..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Chat;