import './App.css';
import ChatLog from './components/ChatLog';
import MessageData from './data/messages.json';
import { useState } from 'react';

const App = () => {
  const [messages, setMessages] = useState(MessageData);
  const onClickLike = (id) => {
    setMessages((prevMessages) =>
      prevMessages.map((entry) =>
        entry.id === id ? { ...entry, liked: !entry.liked } : entry
      )
    );
  };

  const likeCount = messages.filter((e) => e.liked).length;

  return (
    <div id="App">
      <header>
        <h1>Chat between Vladimir and Estragon</h1>
        <section>
          <span className="widget" id="heartWidget">{`${likeCount} ❤️s`}</span>
        </section>
      </header>
      <main>
        <ChatLog entries={messages} onClickLike={onClickLike} />
      </main>
    </div>
  );
};

export default App;