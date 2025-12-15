import ChatEntry from './ChatEntry';
import './ChatLog.css';
import { useState } from 'react';

const ChatLog = ({ entries }) => {
  const [count, setCount] = useState(0);

  const countLikes = () => {
    setCount(preCount => preCount + 1);
  };

  const chatEntryComponents = entries.map(entry => {
    return (
      <ChatEntry
        key={entry.id}
        sender={entry.sender}
        body={entry.body}
        timeStamp={entry.timeStamp}
        onLike={countLikes}
      />
    );
  });

  return (
    <>
      <p>{count}❤️s</p>
      <ul>
        {chatEntryComponents}
      </ul>
    </>
  );
};

export default ChatLog;