import './ChatEntry.css';
import PropTypes from 'prop-types';
import TimeStamp from './TimeStamp';



const ChatEntry = ({ sender, body, timeStamp, onLike}) => {
  return (
    // Replace the outer tag name with a semantic element that fits our use case
    <chatcontainer className="chat-entry local">
      <h2 className="entry-name">{sender}</h2>
      <section className="entry-bubble">
        <p>{body}</p>
        <TimeStamp className="entry-time" time={timeStamp}/>
        <button className="like" onClick={}>🤍</button>
      </section>
    </chatcontainer>

  );
};

ChatEntry.propTypes = {
  sender:PropTypes.string.isRequired,
  body:PropTypes.string.isRequired,
  timeStamp:PropTypes.string.isRequired,
};

export default ChatEntry;
