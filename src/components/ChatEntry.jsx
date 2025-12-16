import PropTypes from "prop-types";
import TimeStamp from "./TimeStamp";
import "./ChatEntry.css";

const ChatEntry = ({ id, sender, body, timeStamp, liked = false, onToggleLike }) => {
  const showLikeButton =
    typeof id === "number" && typeof onToggleLike === "function";

  return (
    <article className="chat-entry local">
      <h2 className="entry-name">{sender}</h2>

      <section className="entry-bubble">
        <p>{body}</p>

        <p className="entry-time">
          <TimeStamp time={timeStamp} />
        </p>

        {showLikeButton && (
          <button className="like" onClick={() => onToggleLike(id)}>
            {liked ? "❤️" : "🤍"}
          </button>
        )}
      </section>
    </article>
  );
};

ChatEntry.propTypes = {
  sender: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  timeStamp: PropTypes.string.isRequired,
  id: PropTypes.number,
  liked: PropTypes.bool,
  onToggleLike: PropTypes.func,
};

export default ChatEntry;