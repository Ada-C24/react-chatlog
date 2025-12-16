import './App.css';
import messages from './data/messages.json';
import ChatLog from './components/ChatLog';
import { useState } from 'react';

const SENDER_COLORS = {
  Vladimir: 'red',
  Estragon: 'green',
};

const App = () => {
  const [chatMessages, setChatMessages] = useState(messages);

  const toggleLikeChoice = (id) => {
    setChatMessages(chatMessages => {
      return chatMessages.map(message => {
        if (message.id === id) {
          return { ...message, liked: !message.liked };
        } else {
          return message;
        }
      });
    });
  };

  const countLikes = chatMessages.filter(msg => msg.liked).length;

  const participants = Array.from(new Set(chatMessages.map(msg => msg.sender)));
  const headerTitle = `Chat between ${participants.join(' and ')}`;

  return (
    <div id="App">
      <header>
        <h1 className="header">{headerTitle}</h1>
        <section id="heartWidget" className="widget">{countLikes} ❤️s</section>
      </header>
      <main className="main">
        <ChatLog
          entries={chatMessages}
          toggleLikeChoice={toggleLikeChoice}
          senderColors={SENDER_COLORS}
        />
      </main>
    </div>
  );
};

export default App;