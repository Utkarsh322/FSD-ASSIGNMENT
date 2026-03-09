import React, { useState, useEffect } from "react";

function App() {
  const vibes = ["😀", "😎", "😴", "😡", "🥳"];

  const [selectedVibe, setSelectedVibe] = useState(null);
  const [date, setDate] = useState("");

  const today = new Date().toDateString();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("vibe"));

    if (saved && saved.date === today) {
      setSelectedVibe(saved.vibe);
      setDate(saved.date);
    }
  }, []);

  const handleSelect = (vibe) => {
    const data = {
      vibe: vibe,
      date: today
    };

    localStorage.setItem("vibe", JSON.stringify(data));

    setSelectedVibe(vibe);
    setDate(today);
  };

  const resetVibe = () => {
    localStorage.removeItem("vibe");
    setSelectedVibe(null);
    setDate("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "60px" }}>
      <h1>Vibe of the Day</h1>

      {/* Centered Emoji List */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          fontSize: "50px",
          marginTop: "30px"
        }}
      >
        {vibes.map((vibe, index) => (
          <span
            key={index}
            style={{ cursor: "pointer" }}
            onClick={() => handleSelect(vibe)}
          >
            {vibe}
          </span>
        ))}
      </div>

      {/* Display Selected Vibe */}
      <div style={{ marginTop: "30px" }}>
        {selectedVibe ? (
          <p>
            Your selected vibe is <span style={{ fontSize: "35px" }}>{selectedVibe}</span> on {date}
          </p>
        ) : (
          <p>No vibe selected yet for today</p>
        )}
      </div>

      {/* Reset Button */}
      <button
        onClick={resetVibe}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Reset Vibe
      </button>
    </div>
  );
}

export default App;