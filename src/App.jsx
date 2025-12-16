import "./App.css";
import { useState } from "react";
import ChatLog from "./components/ChatLog";
import entriesData from "./data/messages.json";

const App = () => {
  const [entries, setEntries] = useState(entriesData);

  const likedCount = entries.reduce((sum, e) => sum + (e.liked ? 1 : 0), 0);

  function handleToggleLike(entryId) {
    setEntries((prev) =>
      prev.map((e) =>
        e.id === entryId ? { ...e, liked: !e.liked } : e
      )
    );
  }

  return (
    <div id="App">
      <header>
        <h1>Application title</h1>
        <p className="liked-count">{likedCount} ❤️s</p>
      </header>

      <main>
        <ChatLog entries={entries} onToggleLike={handleToggleLike} />
      </main>
    </div>
  );
};

export default App;
