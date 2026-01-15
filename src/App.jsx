import './App.css';
import {useState} from 'react';
import messagesJSON from './data/messages.json';
import ChatLog from './components/ChatLog';


const countTotalLikes = (messageData) => {
  return messageData.reduce((acc, entry) => acc + entry.liked, 0);
  //explain what reduce is doing here
  //
};

const toggleLike = (messageId) => {
  return {
    ...messageId,
    liked: !messageId.liked,
  };
};

const App = () => {

  const [messageData, setMessagesData] = useState(messagesJSON);

  const likeMessage = (messageId) => {
    setMessagesData((prevMessagesData) => {
      return prevMessagesData.map((entry) => {
        if (entry.id === messageId) {
          return toggleLike(entry);
        } else {
          return entry;
        }
      });
    });
  };

  const likeCount = countTotalLikes(messageData);

  const findSenderNames = (messageData) => {
    const senderNames = messageData.map((entry) => {
      return entry.sender;
    });
    return new Set(senderNames);
  };

  const setHeaderTitle = (messageData) => {
    const senderNames = Array.from(findSenderNames(messageData));
    return senderNames.reduce((acc, name, index) => {
      if (index === senderNames.length - 1 && index !== 0) {
        return `${acc} and ${name}`;
      } else if (index === 0) {
        return name;
      } else {
        return `${acc}, ${name}`;
      }
    }, '');
  };

  return (
    <div id="App">
      <header>
        <h1>{setHeaderTitle(messageData)}</h1>
        <section id="widget">
          <h2>
            {likeCount} ❤️s
          </h2>
        </section>
      </header>
      <main>
        <ChatLog
          entries={messageData}
          onLike={likeMessage}>
        </ChatLog>
      </main>
    </div>
  );
};

export default App;
