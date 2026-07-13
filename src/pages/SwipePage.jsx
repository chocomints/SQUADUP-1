import CardStack from "../components/CardStack";
import ActionButtons from "../components/ActionButtons";
import MatchPopup from "../components/MatchPopup";
import Navbar from "../components/Navbar";

function SwipePage({
  currentProfile,
  upcomingProfile,
  swipeDirection,
  onSwipe,
  onPass,
  onLike,
  matchOpen,
  onCloseMatch,
  onStartChat,
  onChangePage,
}) {
  return (
    <div className="app">
      <h1 className="logo">SQUADUP</h1>
      <p className="tagline">Find Your Squad.</p>

      <CardStack
        currentProfile={currentProfile}
        nextProfile={upcomingProfile}
        swipeDirection={swipeDirection}
        onSwipe={onSwipe}
      />

      <ActionButtons onPass={onPass} onLike={onLike} />

      <MatchPopup
        open={matchOpen}
        onClose={onCloseMatch}
        onStartChat={onStartChat}
      />
      <Navbar page="swipe" onChangePage={onChangePage} />
    </div>
  );
}

export default SwipePage;