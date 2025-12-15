import ChatEntry from './ChatEntry';
import './ChatLog.css';
import PropTypes from 'prop-types';

const ChatLog = ({ entries, toggleLikeChoice, senderColors}) => {

  const chatEntryComponents = entries.map(entry => {
    return (
      <ChatEntry
        key={entry.id}
        id={entry.id}
        sender={entry.sender}
        body={entry.body}
        timeStamp={entry.timeStamp}
        toggleLikeChoice={toggleLikeChoice}
        liked={entry.liked}
        color={senderColors[entry.sender]}
      />
    );
  });

  return (
    <ul>
      {chatEntryComponents}
    </ul>
  );
};

ChatLog.propTypes = {
  entries: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      sender: PropTypes.string.isRequired,
      body: PropTypes.string.isRequired,
      timeStamp: PropTypes.string.isRequired,
      liked: PropTypes.bool.isRequired,
    })
  ).isRequired,
  toggleLikeChoice: PropTypes.func.isRequired,
  senderColors: PropTypes.object.isRequired,
};


export default ChatLog;