import ChatEntry from './ChatEntry';
import PropTypes from 'prop-types';



const ChatLog = ({entries, onLike, color, users}) => {
    const chatEntries = entries.map(entry => (
        <ChatEntry 
        key={entry.id}
        id={entry.id}
        sender={entry.sender}
        body={entry.body}
        timeStamp={entry.timeStamp}
        liked={entry.liked}
        onLike={onLike}
        color={color} 
        users={users}/>));
                
    return (
    <div className="chat-log">
      {chatEntries}
    </div>
  );
};

ChatLog.propTypes = {
  entries: PropTypes.array.isRequired,
  onLike:PropTypes.func.isRequired,
  color: PropTypes.object,
  users: PropTypes.array,
};

export default ChatLog;