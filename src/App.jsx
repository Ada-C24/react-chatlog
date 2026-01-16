import './App.css';
import { useState } from 'react';

import ChatLog from './components/ChatLog';
import ColorChoice from './components/ColorChoice';
import { dataUpdated } from './dataUtilities';

const App = () => {
  const [messages, setMessages] = useState(dataUpdated);
  const [localColor, setLocalColor] = useState('green');
  const [remoteColor, setRemoteColor] = useState('blue');

  const REMOTE = messages[1];
  const LOCAL = messages[0];

  const ifLiked = (total, msg) => {
    if (msg && msg.liked) {
      return total + 1;
    } return total;
  };

  const numHearts = messages.reduce(ifLiked, 0);

  const handleClickHeart = (messageId) => {
    setMessages(prevMsgs =>
      prevMsgs.map(msg => {
        return msg.id === messageId
          ? {...msg, liked: !msg.liked}
          : msg;
      })
    );
  };

  const handleClickColor = (sender, buttonColor) => {
    setMessages(prevMsgs =>
      prevMsgs.map(msg => {
        return msg.sender === sender
          ? {...msg, color: buttonColor}
          : msg;
      })
    );
  };

  return (
    <div id="App">
      <header>

        <h1>
          Chat Between{' '}
          <mark className={LOCAL.color}>{LOCAL.sender}</mark> and{' '}
          <mark className={REMOTE.color}>{REMOTE.sender}</mark>
        </h1>

        <section className='status'>
          <ColorChoice
            name={LOCAL.sender}
            color={LOCAL.color}
            onClickColor={handleClickColor}
          />

          <h2>{numHearts} ❤️s</h2>

          <ColorChoice
            name={REMOTE.sender}
            color={REMOTE.color}
            onClickColor={handleClickColor}
          />
        </section>
      </header>

      <main>
        <ChatLog
          entries={messages}
          onClickHeart={handleClickHeart}>
        </ChatLog>
      </main>
    </div>
  );
};

export default App;
