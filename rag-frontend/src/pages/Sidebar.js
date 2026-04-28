import React, { useEffect, useState } from "react";

function Sidebar({ user_id, onSelectChat }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/history/${user_id}`)
      .then(res => res.json())
      .then(data => {
        setHistory(data.history || []);
      });
  }, [user_id]);

  return (
    <div className="sidebar">
      <h3>📚 Previous Chats</h3>
    <button className="new-chat-btn" onClick={() => onSelectChat(null)}>
  ➕ New Chat
</button>
      {history.map((chat, index) => (
        <div
          key={index}
          className="history-item"
          onClick={() => onSelectChat(chat)}
        >
          {chat.question}
        </div>
      ))}
    </div>
  );
}

export default Sidebar;