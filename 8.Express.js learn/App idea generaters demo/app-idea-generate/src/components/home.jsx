import React, { useState } from "react";
import "./home.css";

const Home = () => {
  const [prompt, setPrompt] = useState("");
  const [idea, setidea] = useState("");
  const [loading, setLoading] = useState(false);

  const generateIdea = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ customPrompt: prompt }),
      });

      const data = await res.json();
      setidea(data.idea);
    } catch (err) {
      console.log(err);
      alert("error connecting to server");
    }
    setLoading(false);
  };
  return (
    <div className="container">
      <div className="card">
        <h1 className="title">🚀 App Idea Generator</h1>

        <div className="inputRow">
          <input
            className="input"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <button className="button" onClick={generateIdea}>
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>

        {idea && <div className="result">{idea}</div>}
      </div>
    </div>
  );
};

export default Home;
