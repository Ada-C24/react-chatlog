import './App.css';
import messages from './data/messages.json';
import ChatLog from './components/ChatLog';
import { useState } from 'react';

const App = () => {
  const [chatMessages, setChatMessages] = useState(messages);
  // const [likeButton, setLikeButton] = useState(false);
  // const [countLikes, setCountLikes] = useState(0);
  // const [heart, setHeart] = useState('🤍');
  const senderColors = useState({
    Vladimir: 'red',
    Estragon: 'green',
  });

  const toggleLikeChoice = (id) => {
    const updatedMessages = chatMessages.map(message => {
      if (message.id === id) {
        return { ...message, liked: !message.liked};
      } else {
        return message;
      }
    });
    setChatMessages(updatedMessages);
  };

  //   setLikeButton(likeButton => !likeButton);
  //   if (!likeButton) {
  //     setHeart('❤️');
  //   } else {
  //     setHeart('🤍');
  //   }
  // };

  // const countTotalLikes = (messages) => {
  //   for (const message of messages) {
  //     if (message.liked) {
  //       setCountLikes(preCountLikes => preCountLikes + 1);
  //     };
  //   };
  // };
  const countLikes = chatMessages.filter(msg => msg.liked).length;

  const participants = Array.from(new Set(chatMessages.map(msg => msg.sender)));
  const headerTitle = `Chat between ${participants.join(' and ')}`;


  return (
    <div id="App">
      <header>
        <h1 className='header'>{headerTitle}</h1>
      </header>
      <main className='main'>
        <p id='heartWidget'>{countLikes} ❤️s</p>
        <ChatLog
          entries={chatMessages}
          toggleLikeChoice={toggleLikeChoice}
          senderColors={senderColors}
        />
      </main>
    </div>
  );
};

export default App;