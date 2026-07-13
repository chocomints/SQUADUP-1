import { useState } from "react";
import profiles from "./data/profiles";
import LoginPage from "./pages/LoginPage";
import SwipePage from "./pages/SwipePage";
import ChatPage from "./pages/ChatPage";
import "./styles/style.css";
import ProfilePage from "./pages/ProfilePage";

function App() {
  const [page, setPage] = useState("login");
  const [index, setIndex] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState(null);
  const [matchOpen, setMatchOpen] = useState(false);

  const currentProfile = profiles[index];
  const upcomingProfile = profiles[index + 1];

  const nextProfile = () => {
    setIndex((prev) => prev + 1);
    setSwipeDirection(null);
  };

  const handleLike = () => {
    if (!currentProfile) return;
    setSwipeDirection("like");

    setTimeout(() => {
      setMatchOpen(true);
    }, 350);
  };

  const handlePass = () => {
    if (!currentProfile) return;
    setSwipeDirection("pass");

    setTimeout(() => {
      nextProfile();
    }, 350);
  };

  const handleCloseMatch = () => {
    setMatchOpen(false);
    nextProfile();
  };

  const handleStartChat = () => {
    setMatchOpen(false);
    setPage("chat");
  };

  if (page === "login") {
    return <LoginPage onStart={() => setPage("swipe")} />;
  }

  if (page === "chat") {
    return (
      <ChatPage
        onBack={() => setPage("swipe")}
        onChangePage={setPage}
      />
    );
  }
  if (page === "profile") {
    return <ProfilePage onChangePage={setPage} />;
  }

  return (
    <SwipePage
      currentProfile={currentProfile}
      upcomingProfile={upcomingProfile}
      swipeDirection={swipeDirection}
      onSwipe={nextProfile}
      onPass={handlePass}
      onLike={handleLike}
      matchOpen={matchOpen}
      onCloseMatch={handleCloseMatch}
      onStartChat={handleStartChat}
      onChangePage={setPage}
    />
  );
}

export default App;