import './ChatEntry.css';
import PropTypes from 'prop-types';
import TimeStamp from './TimeStamp';
import { DateTime } from 'luxon';

const ChatEntry = ({id,sender,body,timeStamp,onLikes, liked}) => {
  const buttonClass = liked ? 'like__item__toggle--liked' : '';
  return (
    // Replace the outer tag name with a semantic element that fits our use case
    <section className="chat-entry local">
      <h2 className="entry-name">{sender}</h2>
      <div className="entry-bubble">
        <p className="entry-body">{body}</p>
        <p className="entry-time"><TimeStamp time={timeStamp}/></p>
        <button className={`like like__item__toggle ${buttonClass}`} onClick= {() => {onLikes(id);
        }}>
          {liked ? '❤️' : '🤍'}
        </button>
      </div>
    </section>
  );
};
ChatEntry.propTypes = {
  id:PropTypes.number.isRequired,
  sender: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  timeStamp: PropTypes.string.isRequired,
  liked: PropTypes.bool.isRequired,
  onLikes:PropTypes.func.isRequired,
};

export default ChatEntry;
