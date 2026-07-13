function MatchPopup({ open, onClose, onStartChat }) {
  if (!open) return null;

  return (
    <div className="match-overlay">
      <div className="match-popup">
        <h1>🎉 It's a Match!</h1>

        <p>あなたと相手がお互いにLIKEしました！</p>

        <button className="start-btn" onClick={onStartChat}>
          チャットを始める
        </button>

        <button className="match-close-btn" onClick={onClose}>
          スワイプに戻る
        </button>
      </div>
    </div>
  );
}

export default MatchPopup;