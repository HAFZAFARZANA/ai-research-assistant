import React, { useEffect, useState } from "react";

function History() {
  const [history, setHistory] = useState([]);

  const user_id = localStorage.getItem("user_id");

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/history/${user_id}`)
      .then(res => res.json())
      .then(data => setHistory(data.history))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container">
      <h1>History</h1>

      {history.map((item, index) => (
        <div key={index} className="card">
          <p><strong>Q:</strong> {item.question}</p>
          <p><strong>A:</strong> {item.answer}</p>
        </div>
      ))}
    </div>
  );
}

export default History;