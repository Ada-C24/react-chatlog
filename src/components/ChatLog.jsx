import './ChatLog.css';
import ChatEntry from './ChatEntry';
import PropTypes from 'prop-types';

const ChatLog = ({ entries, onClickHeart }) => {
  const chatEntryComponents = entries.map((msgData) => {
    return (
      <li key={msgData.id}>
        <ChatEntry
          id={msgData.id}
          sender={msgData.sender}
          body={msgData.body}
          timeStamp={msgData.timeStamp}
          liked={msgData.liked}
          role={msgData.role}
          color={msgData.color}
          onClickHeart={onClickHeart}>
        </ChatEntry>
      </li>
    );
  });

  return (
    <ul className='chat-log'>
      {chatEntryComponents}
    </ul>
  );
};

ChatLog.propTypes = {
  entries: PropTypes.arrayOf(PropTypes.shape({
    sender: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
    timeStamp: PropTypes.string.isRequired,
    liked: PropTypes.bool.isRequired,
    role: PropTypes.string,
    color: PropTypes.string
  })).isRequired,
  onClickHeart: PropTypes.func
};

export default ChatLog;