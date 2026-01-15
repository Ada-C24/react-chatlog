import './ChatEntry.css';
import PropTypes from 'prop-types';
import TimeStamp from './TimeStamp';

const ChatEntry = ({
  id,
  sender,
  body,
  timeStamp,
  liked = false,
  onToggleLike = () => {},
  isLocal = true,
}) => {

  const entryClass = `chat-entry ${isLocal ? 'local' : 'remote'}`;

  return (
    <article className={entryClass}>
      <header>
        <h2 className="entry-name">{sender}</h2>
      </header>

      <section className="entry-bubble">
        <p>{body}</p>

        <p className="entry-time">
          <TimeStamp time={timeStamp}/>
        </p>

        <button
          className="like"
          onClick={() => onToggleLike(id)}
        >
          {liked ? '❤️' : '🤍'}
        </button>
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
  onToggleLike: PropTypes.func,
  isLocal: PropTypes.bool,
};

export default ChatEntry;