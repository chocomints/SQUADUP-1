function ActionButtons({ onPass, onLike }) {
  return (
    <div className="action-buttons">
      <button className="pass-btn" onClick={onPass}>
        ✕
      </button>

      <button className="like-btn" onClick={onLike}>
        ❤
      </button>
    </div>
  );
}

export default ActionButtons;