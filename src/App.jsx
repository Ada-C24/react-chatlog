import './App.css';
import messagesData from './data/messages.json';
import ChatLog from './components/ChatLog';
import { useState } from 'react';

const toggleLikes = entry => {
  return {...entry, liked: !entry.liked};
};

const countTotalLikes = messages => {
  let total = 0;
  for ( const entry of messages){
    if (entry.liked) {
      total += 1;
    }
  }
  return total;
};

function App() {
  const[messages, setMessages] = useState(messagesData);

  const handleLikes = id => {
    setMessages(prevMessages=>{
      return prevMessages.map(entry => {
        if(entry.id === id){
          return toggleLikes(entry);
        } else {
          return entry;
        }
      });
    });

  };

  const totalLikes = countTotalLikes(messages);
    return (
      <div id="App">
        <header>
          <h1>Chat between Vladimir and Estragon</h1>
          <h2>{`${totalLikes} ❤️s`}</h2>
        </header>
        <main>
          <ChatLog entries={messages}
          onLikeEntry={handleLikes}
         />
        </main>
      </div>
  );
};


export default App;

