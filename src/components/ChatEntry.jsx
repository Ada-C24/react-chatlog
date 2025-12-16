import './ChatEntry.css';
import PropTypes from 'prop-types';
import TimeStamp from './TimeStamp';

const ChatEntry = ({ id, sender, body, timeStamp, toggleLikeChoice, liked, color }) => {
  const isLocal = sender === 'Vladimir';
  return (
    // Replace the outer tag name with a semantic element that fits our use case
    <article className={`chat-entry ${isLocal ? 'local' : 'remote'}`}>
      <h2 className="entry-name">{sender}</h2>
      <section className={`entry-bubble ${color}`}>
        <p>{body}</p>
        <span className="entry-time">
          <TimeStamp time={timeStamp} />
        </span>
        <button className="like" onClick={() => toggleLikeChoice(id)}>{liked ? '❤️' : '🤍'}</button>
      </section>
    </article>
  );
};

ChatEntry.propTypes = {
  id: PropTypes.number.isRequired,
  sender: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  timeStamp: PropTypes.string.isRequired,
  liked: PropTypes.bool.isRequired,
  toggleLikeChoice: PropTypes.func,
  color: PropTypes.string
};

export default ChatEntry;
