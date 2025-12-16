import "./App.css";
import ChatLog from "./components/ChatLog";
import entries from "./data/messages.json";

const App = () => {
  return (
    <div id="App">
      <header>
        <h1>Application title</h1>
      </header>
      <main>
        <ChatLog entries={entries} />
      </main>
    </div>
  );
};

export default App;
