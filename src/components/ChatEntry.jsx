import './ChatEntry.css';
import TimeStamp from './TimeStamp';
import PropTypes from 'prop-types';

const ChatEntry = ({id, sender, body, timeStamp, onLike, liked, color = {local: 'blue', remote: 'yellow'}, users = []}) => {
  
  const isLocal = users.length > 0 && sender === users[0];
  return (
    // Replace the outer tag name with a semantic element that fits our use case
    // <article className={`chat-entry ${sender === users[0] ? "local" : "remote"}`}>
      <article className={`chat-entry ${isLocal ? "local" : "remote"}`}>
      <h2 className="entry-name">{sender}</h2>
      <section className="entry-bubble">
        {/* <p className={sender === users[0] ? color.local: color.remote}>{body}</p> */}
        <p className={isLocal ? color.local : color.remote}>{body}</p>
        <p className="entry-time">
          <TimeStamp timeStamp={timeStamp} />
        </p>
        <button className="like" onClick={() => onLike(id)}>{liked ? '❤️' : '🤍'}</button>
      </section>
    </article>
  );
};

ChatEntry.propTypes = {
  id: PropTypes.number.isRequired,
  sender: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  timeStamp: PropTypes.string.isRequired,
  onLike: PropTypes.func.isRequired,
  liked: PropTypes.bool.isRequired,
};
  // Fill with correct proptypes


export default ChatEntry;
