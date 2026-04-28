import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

function Answer() {
  const location = useLocation();
  const bottomRef = useRef(null);

  const [messages, setMessages] = useState([]);
  const [typingText, setTypingText] = useState("");

  const answer = location.state?.answer || "No answer";

  useEffect(() => {
    setMessages([
      { type: "user", text: location.state?.question || "Your question" }
    ]);

    typeEffect(answer);
  }, []);

  // ✅ FIXED typing logic
  const typeEffect = (text) => {
    let i = 0;
    let current = "";

    const interval = setInterval(() => {
      if (i < text.length) {
        current += text[i];
        setTypingText(current);
        i++;
      } else {
        clearInterval(interval);

        // ✅ ADD FINAL MESSAGE ONLY ONCE
        setMessages((prev) => [
          ...prev,
          { type: "bot", text: text }
        ]);

        setTypingText(""); // ✅ REMOVE typing after done
      }
    }, 10);
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [typingText, messages]);

  return (
    <div className="chat-container">
      <h2 className="chat-title">💬 AI Assistant</h2>

      <div className="chat-box">
        <div className="chat-box-inner">

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`chat-bubble ${msg.type}`}
            >
              {msg.text}
            </div>
          ))}

          {/* ✅ SHOW typing ONLY while typing */}
          {typingText && (
            <div className="chat-bubble bot typing">
              {typingText}
            </div>
          )}

          <div ref={bottomRef}></div>
        </div>
      </div>
    </div>
  );
}

export default Answer;