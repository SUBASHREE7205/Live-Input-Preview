import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div className="container">
      <h1>Live Input Preview</h1>

      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={handleChange}
      />

      <h2>You typed: {text}</h2>
    </div>
  );
}

export default App;